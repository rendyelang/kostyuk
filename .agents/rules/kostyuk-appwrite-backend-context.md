---
trigger: always_on
---

# Kostyuk Appwrite Backend Context

Version: 1.0

Status: Final

This document defines the backend architecture of the Kostyuk MVP.

It must be treated as the single source of truth for every Appwrite implementation.

---

# 1. Project Information

Backend Provider

Appwrite Cloud

Authentication

Email + Password

Frontend

React + Vite

Storage

Appwrite Storage

Database

Appwrite Database

---

# 2. Environment Variables

The application uses the following environment variables.

```env
VITE_APPWRITE_ENDPOINT=<your-endpoint>

VITE_APPWRITE_PROJECT_ID=<your-project-id>
```

Never hardcode credentials.

---

# 3. Authentication

Authentication is handled entirely by Appwrite Authentication.

Supported Provider

- Email
- Password

Not Used

- Google OAuth
- GitHub OAuth
- Magic Link
- Anonymous Login

Appwrite Authentication is the only source of truth for user identity.

The authenticated user ID (`account.$id`) must always be used as the application user identifier.

---

# 4. Database

Database ID

```text
kostyuk
```

---

# 5. Collection: users

Collection ID

```text
users
```

Purpose

Stores user metadata only.

Authentication data is managed by Appwrite Authentication.

Custom Attributes

| Name               | Type    | Required |
| ------------------ | ------- | -------- |
| userId             | Text    | Yes      |
| isAdmin            | Boolean | Yes      |
| plan               | Text    | Yes      |
| subscriptionStatus | Text    | Yes      |

System Attributes

- $id
- $createdAt
- $updatedAt

Business Rules

plan

- free
- premium

subscriptionStatus

- active
- expired

---

# 6. Collection: rooms

Collection ID

```text
rooms
```

Purpose

Stores boarding house room information.

Custom Attributes

| Name        | Type                                         | Required |
| ----------- | -------------------------------------------- | -------- |
| userId      | Text                                         | Yes      |
| roomName    | Text                                         | Yes      |
| price       | Integer                                      | Yes      |
| status      | Text                                         | Yes      |
| description | Text                                         | No       |
| images      | Text Array (or Text if Array is unavailable) | Yes      |

System Attributes

- $id
- $createdAt
- $updatedAt

Business Rules

status

- available
- occupied

---

# 7. Collection: payments

Collection ID

```text
payments
```

Purpose

Stores manual premium payment submissions.

Custom Attributes

| Name          | Type     | Required |
| ------------- | -------- | -------- |
| userId        | Text     | Yes      |
| amount        | Integer  | Yes      |
| paymentMethod | Text     | Yes      |
| proofImage    | Text     | Yes      |
| status        | Text     | Yes      |
| verifiedAt    | Datetime | No       |

System Attributes

- $id
- $createdAt
- $updatedAt

paymentMethod

- DANA
- QRIS

status

- pending
- approved
- rejected

---

# 8. Storage

Bucket

room-images

Purpose

Store room images.

Public

Yes

Maximum File Size

10 MB

Allowed Types

- jpg
- jpeg
- png
- webp

---

Bucket

payment-proofs

Purpose

Store payment proof uploads.

Public

No

Maximum File Size

10 MB

Allowed Types

- jpg
- jpeg
- png
- pdf

---

# 9. Business Rules

Regular User

plan = free

Maximum Rooms = 3

Premium User

plan = premium

Unlimited Rooms

Administrator

isAdmin = true

Can access Billing.

Can approve payments.

Can reject payments.

Regular users cannot access Billing.

Only approved payments activate Premium.

---

# 10. Data Relationships

This MVP intentionally does NOT use Appwrite Relationship attributes.

All collections reference users using:

```text
userId = account.$id
```

This is an intentional architectural decision to keep the MVP simple.

---

# 11. Implementation Rules

Always use the existing Appwrite service layer.

Never access Appwrite SDK directly from React components.

Use:

```
services/appwrite/client.ts
services/appwrite/auth.ts
services/appwrite/database.ts
services/appwrite/storage.ts
```

---

# 12. Development Constraints

Do not create additional collections.

Do not rename collections.

Do not rename attributes.

Do not introduce Relationship attributes.

Do not change the database schema.

Do not modify authentication providers.

Treat this document as immutable unless explicitly instructed otherwise.
