import { Link } from "react-router";
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  CircleDollarSign,
  LayoutDashboard,
  Menu,
  Sparkles,
  UploadCloud,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "../common/Logo";
import { GlassCard } from "../common/GlassCard";
import { Button } from "../ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { FREE_ROOM_LIMIT, PREMIUM_PRICE, formatIDR } from "../../lib/constants";
import { AnimatedSection } from "../common/AnimatedSection";

const HERO_IMG =
  "https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const navLinks = [
  { label: "Features", href: "features" },
  { label: "How It Works", href: "how-it-works" },
  { label: "Pricing", href: "pricing" },
  { label: "FAQ", href: "faq" },
];

/** Smooth-scroll to a section by its id */
function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNav = (id: string) => {
    setOpen(false);
    // Small delay so mobile menu closes before scrolling
    setTimeout(() => scrollTo(id), 50);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3">
        <Link to="/">
          <Logo />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-slate-600 transition-colors hover:text-kostyuk-primary cursor-pointer bg-transparent border-0 p-0"
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" asChild className="rounded-xl">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild className="rounded-xl">
            <Link to="/register">Get Started</Link>
          </Button>
        </div>
        <button
          className="flex size-10 items-center justify-center rounded-xl text-slate-700 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-white/60 text-left w-full bg-transparent border-0 cursor-pointer"
              >
                {l.label}
              </button>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button variant="outline" asChild className="rounded-xl">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild className="rounded-xl">
                <Link to="/register">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative px-4 pt-16 pb-12 md:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left text — fade from left */}
        <AnimatedSection variant="fade-right" delay={0}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/50 px-4 py-1.5 text-xs text-kostyuk-primary backdrop-blur">
            <Sparkles className="size-3.5" />
            Manajemen kos jadi mudah
          </span>
          <h1
            className="mt-5 text-slate-900"
            style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "clamp(2.25rem, 5vw, 3.5rem)", lineHeight: 1.1 }}
          >
            Kelola kos Anda dengan{" "}
            <span className="bg-gradient-to-r from-kostyuk-primary to-kostyuk-secondary bg-clip-text text-transparent">
              tenang dan rapi
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base text-slate-600">
            Tinggalkan buku catatan dan spreadsheet. Kostyuk memberi Anda
            dashboard sederhana untuk memantau ketersediaan kamar secara
            real-time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-xl">
              <Link to="/register">
                Get Started <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-xl bg-white/50"
              onClick={() => scrollTo("pricing")}
            >
              View Pricing
            </Button>
          </div>
        </AnimatedSection>

        {/* Right image — fade from right */}
        <AnimatedSection variant="fade-left" delay={150} className="relative">
          <GlassCard strong className="overflow-hidden p-3">
            <ImageWithFallback
              src={HERO_IMG}
              alt="Kamar kos modern yang nyaman"
              className="h-[340px] w-full rounded-2xl object-cover md:h-[420px]"
            />
          </GlassCard>
          <GlassCard strong className="absolute -bottom-5 -left-3 hidden items-center gap-3 p-4 sm:flex">
            <div className="flex size-10 items-center justify-center rounded-xl bg-success/15 text-success">
              <CheckCircle2 className="size-5" />
            </div>
            <div>
              <p className="text-sm text-slate-900" style={{ fontWeight: 600 }}>
                8 Kamar Tersedia
              </p>
              <p className="text-xs text-slate-500">Diperbarui otomatis</p>
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Trusted() {
  const stats = [
    { value: "500+", label: "Pemilik kos" },
    { value: "12k+", label: "Kamar dikelola" },
    { value: "98%", label: "Kepuasan" },
    { value: "24/7", label: "Akses dashboard" },
  ];
  return (
    <section className="px-4 py-10">
      <AnimatedSection variant="fade-up">
        <p className="text-center text-sm text-slate-500">
          Dipercaya oleh pemilik kos di seluruh Indonesia
        </p>
        <GlassCard className="mx-auto mt-5 grid max-w-4xl grid-cols-2 gap-6 p-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <AnimatedSection key={s.label} variant="zoom" delay={i * 80}>
              <div className="text-center">
                <p
                  className="text-slate-900"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.75rem" }}
                >
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{s.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </GlassCard>
      </AnimatedSection>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: LayoutDashboard,
      title: "Room Management",
      desc: "Tambah, ubah, dan hapus kamar dengan cepat. Lengkap dengan foto, harga, dan deskripsi.",
    },
    {
      icon: BedDouble,
      title: "Room Availability",
      desc: "Lihat status kamar tersedia atau terisi dalam sekali pandang dari satu dashboard.",
    },
    {
      icon: CircleDollarSign,
      title: "Premium Subscription",
      desc: "Mulai gratis hingga 3 kamar, lalu upgrade ke premium untuk kamar tanpa batas.",
    },
  ];
  return (
    <section id="features" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection variant="fade-up" className="mx-auto max-w-xl text-center">
          <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem" }}>
            Semua yang Anda butuhkan
          </h2>
          <p className="mt-3 text-slate-600">
            Fitur inti yang dirancang sederhana untuk pemilik kos kecil dan
            menengah.
          </p>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((f, i) => (
            <AnimatedSection key={f.title} variant="fade-up" delay={i * 100}>
              <GlassCard hover className="p-7 h-full">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-kostyuk-primary to-kostyuk-secondary text-white shadow-lg shadow-kostyuk-primary/25">
                  <f.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}>
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: UserPlus, title: "Daftar Akun", desc: "Buat akun gratis dalam hitungan detik." },
    { icon: LayoutDashboard, title: "Tambah Kamar", desc: "Masukkan kamar lengkap dengan foto dan harga." },
    { icon: UploadCloud, title: "Upgrade Premium", desc: "Transfer & unggah bukti untuk kamar tanpa batas." },
  ];
  return (
    <section id="how-it-works" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection variant="fade-up" className="mx-auto max-w-xl text-center">
          <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem" }}>
            Cara kerjanya
          </h2>
          <p className="mt-3 text-slate-600">Tiga langkah sederhana untuk mulai.</p>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <AnimatedSection key={s.title} variant="fade-up" delay={i * 120}>
              <GlassCard className="relative p-7 h-full">
                <span
                  className="absolute right-6 top-6 text-kostyuk-accent"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "2.5rem" }}
                >
                  {i + 1}
                </span>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-kostyuk-accent/40 text-kostyuk-primary">
                  <s.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const freeFeatures = [`Maksimal ${FREE_ROOM_LIMIT} kamar`, "Dashboard ketersediaan", "Manajemen kamar dasar"];
  const premiumFeatures = [
    "Kamar tanpa batas",
    "Dashboard ketersediaan",
    "Upload banyak foto kamar",
    "Dukungan prioritas",
  ];
  return (
    <section id="pricing" className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection variant="fade-up" className="mx-auto max-w-xl text-center">
          <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem" }}>
            Harga sederhana
          </h2>
          <p className="mt-3 text-slate-600">Mulai gratis, upgrade saat siap.</p>
        </AnimatedSection>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
          <AnimatedSection variant="fade-right" delay={0}>
            <GlassCard className="flex flex-col p-8 h-full">
              <p className="text-sm text-slate-500">Free</p>
              <p className="mt-3 text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem" }}>
                Rp0<span className="text-base text-slate-400"> /bulan</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {freeFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="size-4 text-kostyuk-primary" /> {f}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-8 rounded-xl bg-white/50">
                <Link to="/register">Mulai Gratis</Link>
              </Button>
            </GlassCard>
          </AnimatedSection>
          <AnimatedSection variant="fade-left" delay={100}>
            <GlassCard strong className="relative flex flex-col overflow-hidden p-8 ring-2 ring-kostyuk-primary/40 h-full">
              <span className="absolute right-6 top-6 rounded-full bg-kostyuk-primary px-3 py-1 text-xs text-white">
                Populer
              </span>
              <p className="text-sm text-kostyuk-primary">Premium</p>
              <p className="mt-3 text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem" }}>
                {formatIDR(PREMIUM_PRICE)}
                <span className="text-base text-slate-400"> /bulan</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {premiumFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="size-4 text-success" /> {f}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 rounded-xl">
                <Link to="/register">
                  Get Started <ArrowRight className="size-4" />
                </Link>
              </Button>
            </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Apakah Kostyuk benar-benar gratis?",
      a: "Ya. Paket gratis memungkinkan Anda mengelola hingga 3 kamar tanpa biaya. Upgrade ke premium hanya jika butuh lebih banyak kamar.",
    },
    {
      q: "Bagaimana cara upgrade ke premium?",
      a: "Klik upgrade, transfer pembayaran melalui DANA atau QRIS, lalu unggah bukti pembayaran. Admin akan memverifikasi dan premium aktif otomatis.",
    },
    {
      q: "Berapa lama verifikasi pembayaran?",
      a: "Verifikasi dilakukan manual oleh admin. Setelah bukti pembayaran disetujui, kamar tanpa batas langsung aktif di akun Anda.",
    },
    {
      q: "Apakah saya bisa mengunggah foto kamar?",
      a: "Tentu. Setiap kamar mendukung unggahan banyak foto agar tampilan kos Anda lebih lengkap dan jelas.",
    },
  ];
  return (
    <section id="faq" className="px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <AnimatedSection variant="fade-up" className="text-center">
          <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem" }}>
            Pertanyaan umum
          </h2>
        </AnimatedSection>
        <AnimatedSection variant="fade-up" delay={100}>
          <GlassCard className="mt-10 px-6 py-2">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border-white/40">
                  <AccordionTrigger className="text-left text-slate-800 hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="px-4 py-16">
      <AnimatedSection variant="zoom">
        <GlassCard
          strong
          className="mx-auto max-w-5xl overflow-hidden p-10 text-center md:p-16"
        >
          <div className="mx-auto max-w-xl">
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2.25rem" }}>
              Siap merapikan manajemen kos Anda?
            </h2>
            <p className="mt-4 text-slate-600">
              Bergabung gratis hari ini dan rasakan kemudahan mengelola kamar.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-xl">
              <Link to="/register">
                Get Started <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </GlassCard>
      </AnimatedSection>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 pt-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-6 sm:flex-row">
          <Logo />
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Kostyuk. Semua hak dilindungi.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <button onClick={() => scrollTo("features")} className="hover:text-kostyuk-primary bg-transparent border-0 cursor-pointer">Features</button>
            <button onClick={() => scrollTo("pricing")} className="hover:text-kostyuk-primary bg-transparent border-0 cursor-pointer">Pricing</button>
            <button onClick={() => scrollTo("faq")} className="hover:text-kostyuk-primary bg-transparent border-0 cursor-pointer">FAQ</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Trusted />
        <Features />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
