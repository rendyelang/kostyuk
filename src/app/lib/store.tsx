import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Payment, PaymentMethod, PaymentStatus, Plan, Room, RoomStatus, SubscriptionStatus, User } from "./types";
import { FREE_ROOM_LIMIT, PREMIUM_PRICE } from "./constants";
import * as authService from "@/services/appwrite/auth";
import * as dbService from "@/services/appwrite/database";
import * as storageService from "@/services/appwrite/storage";

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Map an Appwrite account + user document into our local User type. */
function buildUser(acct: { $id: string; name: string; email: string; $createdAt: string }, doc: authService.UserDocument | null): User {
  return {
    id: acct.$id,
    name: acct.name,
    email: acct.email,
    isAdmin: doc?.isAdmin ?? false,
    plan: (doc?.plan as User["plan"]) ?? "free",
    subscriptionStatus: (doc?.subscriptionStatus as User["subscriptionStatus"]) ?? "active",
    createdAt: acct.$createdAt,
  };
}

/** Map an Appwrite room document into our local Room type. */
function docToRoom(doc: Record<string, unknown>): Room {
  return {
    id: doc.$id as string,
    userId: doc.userId as string,
    roomName: doc.roomName as string,
    price: doc.price as number,
    status: doc.status as RoomStatus,
    description: (doc.description as string) ?? "",
    images: (doc.images as string[]) ?? [],
    createdAt: doc.$createdAt as string,
  };
}

/** Map an Appwrite payment document into our local Payment type. */
function docToPayment(doc: Record<string, unknown>): Payment {
  return {
    id: doc.$id as string,
    userId: doc.userId as string,
    userName: doc.userName as string,
    userEmail: doc.userEmail as string,
    amount: doc.amount as number,
    paymentMethod: doc.paymentMethod as PaymentMethod,
    proofImage: storageService.getPaymentProofUrl(doc.proofImage as string),
    status: doc.status as PaymentStatus,
    createdAt: doc.$createdAt as string,
    verifiedAt: (doc.verifiedAt as string) ?? null,
  };
}

/** Map an Appwrite user document into our local User type (for Admin billing list). */
function docToUser(doc: Record<string, unknown>, currentUser: User | null): User {
  const isMe = currentUser && currentUser.id === doc.userId;
  return {
    id: doc.userId as string,
    name: isMe ? currentUser.name : `Subscriber (${(doc.userId as string).slice(0, 6)})`,
    email: isMe ? currentUser.email : `ID: ${doc.userId as string}`,
    isAdmin: doc.isAdmin as boolean,
    plan: (doc.plan as Plan) ?? "free",
    subscriptionStatus: (doc.subscriptionStatus as SubscriptionStatus) ?? "active",
    createdAt: doc.$createdAt as string,
  };
}

// ─── Auth Result ────────────────────────────────────────────────────────────

interface AuthResult {
  ok: boolean;
  error?: string;
}

// ─── Store Context ──────────────────────────────────────────────────────────

interface StoreContextValue {
  currentUser: User | null;
  loading: boolean;
  users: User[];
  rooms: Room[];
  payments: Payment[];
  // auth
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  // rooms (scoped to current user)
  myRooms: Room[];
  canAddRoom: boolean;
  addRoom: (data: { roomName: string; price: number; status: RoomStatus; description: string; imageFiles: File[] }) => Promise<AuthResult>;
  updateRoom: (
    id: string,
    data: {
      roomName?: string;
      price?: number;
      status?: RoomStatus;
      description?: string;
      existingImageIds?: string[];
      newImageFiles?: File[];
    },
  ) => Promise<void>;
  deleteRoom: (id: string) => Promise<void>;
  refreshRooms: () => Promise<void>;
  // payments (stubs — out of scope for Phase 2)
  myLatestPayment: Payment | null;
  submitPayment: (proofImage: string, method: PaymentMethod) => Promise<void>;
  approvePayment: (id: string) => Promise<void>;
  rejectPayment: (id: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

// ─── Provider ───────────────────────────────────────────────────────────────

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [myRooms, setMyRooms] = useState<Room[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // ── Bootstrap: check existing session on mount ────────────────────────

  useEffect(() => {
    (async () => {
      try {
        const acct = await authService.getCurrentUser();
        if (acct) {
          const doc = await authService.getUserDocument(acct.$id);
          setCurrentUser(buildUser(acct, doc));
        }
      } catch {
        // No active session
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ── Fetch rooms, payments, and users whenever the current user changes ─

  const fetchRooms = useCallback(async () => {
    if (!currentUser) {
      setMyRooms([]);
      return;
    }
    try {
      const docs = await dbService.listUserRooms(currentUser.id);
      setMyRooms(docs.map(docToRoom));
    } catch {
      setMyRooms([]);
    }
  }, [currentUser]);

  const fetchPayments = useCallback(async () => {
    if (!currentUser) {
      setPayments([]);
      return;
    }
    try {
      const docs = currentUser.isAdmin ? await dbService.listAllPayments() : await dbService.listUserPayments(currentUser.id);
      setPayments(docs.map((doc) => docToPayment(doc)));
    } catch {
      setPayments([]);
    }
  }, [currentUser]);

  const fetchUsers = useCallback(async () => {
    if (!currentUser || !currentUser.isAdmin) {
      setUsers([]);
      return;
    }
    try {
      const docs = await dbService.listAllUsers();
      setUsers(docs.map((doc) => docToUser(doc, currentUser)));
    } catch {
      setUsers([]);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchRooms();
    fetchPayments();
    fetchUsers();
  }, [fetchRooms, fetchPayments, fetchUsers]);

  // ── Auth ──────────────────────────────────────────────────────────────

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      const acct = await authService.login({ email: email.trim(), password });
      const doc = await authService.getUserDocument(acct.$id);
      setCurrentUser(buildUser(acct, doc));
      return { ok: true };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unable to sign in.";
      return { ok: false, error: msg };
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string): Promise<AuthResult> => {
    try {
      const acct = await authService.register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      const doc = await authService.getUserDocument(acct.$id);
      setCurrentUser(buildUser(acct, doc));
      return { ok: true };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unable to create account.";
      return { ok: false, error: msg };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Session may already be invalid
    }
    setCurrentUser(null);
    setMyRooms([]);
    setPayments([]);
    setUsers([]);
  }, []);

  // ── Room limit ────────────────────────────────────────────────────────

  const canAddRoom = useMemo(() => {
    if (!currentUser) return false;
    if (currentUser.plan === "premium") return true;
    return myRooms.length < FREE_ROOM_LIMIT;
  }, [currentUser, myRooms.length]);

  // ── Room CRUD ─────────────────────────────────────────────────────────

  const addRoom = useCallback(
    async (data: { roomName: string; price: number; status: RoomStatus; description: string; imageFiles: File[] }): Promise<AuthResult> => {
      if (!currentUser) return { ok: false, error: "Not signed in." };
      if (currentUser.plan !== "premium" && myRooms.length >= FREE_ROOM_LIMIT) {
        return { ok: false, error: "limit" };
      }
      try {
        // Upload images
        const imageIds = await storageService.uploadRoomImages(data.imageFiles);
        // Create room document
        await dbService.createRoom({
          userId: currentUser.id,
          roomName: data.roomName,
          price: data.price,
          status: data.status,
          description: data.description,
          images: imageIds,
        });
        await fetchRooms();
        return { ok: true };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to create room.";
        return { ok: false, error: msg };
      }
    },
    [currentUser, myRooms.length, fetchRooms],
  );

  const updateRoom = useCallback(
    async (
      id: string,
      data: {
        roomName?: string;
        price?: number;
        status?: RoomStatus;
        description?: string;
        existingImageIds?: string[];
        newImageFiles?: File[];
      },
    ) => {
      try {
        // Find current room to determine which images were removed
        const currentRoom = myRooms.find((r) => r.id === id);
        const keptIds = data.existingImageIds ?? [];
        const removedIds = currentRoom ? currentRoom.images.filter((imgId) => !keptIds.includes(imgId)) : [];

        // Upload new images
        const newIds = data.newImageFiles?.length ? await storageService.uploadRoomImages(data.newImageFiles) : [];

        // Delete removed images from storage
        if (removedIds.length > 0) {
          await storageService.deleteRoomImages(removedIds);
        }

        // Build update payload (only include defined fields)
        const payload: Record<string, unknown> = {};
        if (data.roomName !== undefined) payload.roomName = data.roomName;
        if (data.price !== undefined) payload.price = data.price;
        if (data.status !== undefined) payload.status = data.status;
        if (data.description !== undefined) payload.description = data.description;
        payload.images = [...keptIds, ...newIds];

        await dbService.updateRoom(id, payload);
        await fetchRooms();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to update room.";
        throw new Error(msg);
      }
    },
    [myRooms, fetchRooms],
  );

  const deleteRoom = useCallback(
    async (id: string) => {
      try {
        const room = myRooms.find((r) => r.id === id);
        // Delete associated images from storage
        if (room && room.images.length > 0) {
          await storageService.deleteRoomImages(room.images);
        }
        await dbService.deleteRoom(id);
        await fetchRooms();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to delete room.";
        throw new Error(msg);
      }
    },
    [myRooms, fetchRooms],
  );

  // ── Payments (Phase 3 Implementation) ─────────────────────────────────

  const myLatestPayment = useMemo(() => {
    if (!currentUser || payments.length === 0) return null;
    return payments[0] || null;
  }, [currentUser, payments]);

  const submitPayment = useCallback(
    async (proofImage: string, method: PaymentMethod) => {
      if (!currentUser) throw new Error("Not authenticated");
      try {
        await dbService.createPayment({
          userId: currentUser.id,
          userName: currentUser.name,
          userEmail: currentUser.email,
          amount: PREMIUM_PRICE,
          paymentMethod: method,
          proofImage,
          status: "pending",
        });
        await fetchPayments();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to submit payment.";
        throw new Error(msg);
      }
    },
    [currentUser, fetchPayments],
  );

  const approvePayment = useCallback(
    async (id: string) => {
      try {
        const targetPayment = payments.find((p) => p.id === id);
        if (!targetPayment) throw new Error("Payment not found");

        const verifiedAt = new Date().toISOString();
        await dbService.updatePaymentStatus(id, "approved", verifiedAt);
        await dbService.updateUserPlanByUserId(targetPayment.userId, "premium", "active");

        await fetchPayments();
        await fetchUsers();

        if (currentUser && currentUser.id === targetPayment.userId) {
          const acct = await authService.getCurrentUser();
          if (acct) {
            const doc = await authService.getUserDocument(acct.$id);
            setCurrentUser(buildUser(acct, doc));
          }
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to approve payment.";
        throw new Error(msg);
      }
    },
    [payments, currentUser, fetchPayments, fetchUsers],
  );

  const rejectPayment = useCallback(
    async (id: string) => {
      try {
        const verifiedAt = new Date().toISOString();
        await dbService.updatePaymentStatus(id, "rejected", verifiedAt);
        await fetchPayments();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to reject payment.";
        throw new Error(msg);
      }
    },
    [fetchPayments],
  );

  // ── Context value ─────────────────────────────────────────────────────

  const value: StoreContextValue = {
    currentUser,
    loading,
    users,
    rooms: myRooms,
    payments,
    login,
    register,
    logout,
    myRooms,
    canAddRoom,
    addRoom,
    updateRoom,
    deleteRoom,
    refreshRooms: fetchRooms,
    myLatestPayment,
    submitPayment,
    approvePayment,
    rejectPayment,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
