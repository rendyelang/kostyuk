# Kostyuk MVP Project Knowledge

**Version:** MVP Validation v1.1\
**Language:** English

------------------------------------------------------------------------

# 1. Vision

Kostyuk is a simple SaaS platform that helps Indonesian boarding house
owners manage their rooms.

The objective of this MVP is **not** to build a complete property
management system.

The objective is to validate that boarding house owners are willing to
pay for a premium subscription.

------------------------------------------------------------------------

# 2. Project Objective

This MVP is developed for the Entrepreneurship Project.

The project must demonstrate:

-   A real digital business
-   A working web application
-   A real customer payment
-   A real premium subscription
-   Real business documentation

The application should prioritize **business validation over feature
completeness**.

------------------------------------------------------------------------

# 3. Product Philosophy

> Less Features. More Validation.

Build only what is required to validate the business.

Every feature must directly contribute to proving that customers are
willing to pay.

------------------------------------------------------------------------

# 4. Core Principles

-   MVP First
-   Ship Fast
-   Keep Everything Minimal
-   Validate Before Scaling
-   Payment is the Highest Priority
-   Landing Page Sells. Dashboard Delivers.

------------------------------------------------------------------------

# 5. Target Users

Primary users are small and medium boarding house owners.

Typical characteristics:

-   Own between 3 and 30 rooms
-   Still use notebooks or spreadsheets
-   Need a simple room overview
-   Do not need an ERP-level system

------------------------------------------------------------------------

# 6. Value Proposition

Before Kostyuk

-   Manual notes
-   Spreadsheet tracking
-   Difficult room monitoring

After Kostyuk

-   Simple dashboard
-   Clear room availability
-   Faster room management

------------------------------------------------------------------------

# 7. Business Model

## Free Plan

-   Maximum 3 rooms

## Premium Plan

-   Unlimited rooms
-   Monthly subscription
-   Manual payment verification

------------------------------------------------------------------------

# 8. MVP Scope

## Landing Page

-   Home
-   Features
-   Pricing
-   FAQ
-   Call To Action

## Authentication

-   Register
-   Login
-   Logout

## Dashboard

-   Overview
-   Room Management
-   Subscription

## Room Management

-   Create Room
-   Edit Room
-   Delete Room
-   Search Room

Room Status:

-   Available
-   Occupied

## Subscription

-   Current Plan
-   Upgrade Plan
-   Payment Status

------------------------------------------------------------------------

# 9. Payment System

The MVP intentionally uses **manual payment verification** instead of an
automated payment gateway.

Reason:

-   Faster development
-   No onboarding delay
-   Real payment transaction
-   Suitable for MVP validation

Payment Flow

Upgrade Premium

↓

Display DANA transfer information (and/or QRIS)

↓

Customer transfers payment

↓

Customer uploads payment proof

↓

Payment status becomes **Pending Verification**

↓

Administrator reviews payment

↓

Approve or Reject

↓

Premium activated automatically after approval

------------------------------------------------------------------------

# 10. Administration

The MVP does **not** include a complex role management system.

Instead, a single administrator account is defined.

Authentication determines the dashboard based on the logged-in user's
email.

If the email matches the configured administrator email:

-   Show Billing
-   Show Pending Payments
-   Allow payment approval
-   Allow payment rejection

Regular users only see:

-   Dashboard
-   Room Management
-   Subscription

This approach keeps the architecture simple while remaining expandable
in future versions.

------------------------------------------------------------------------

# 11. User Flow

Landing Page

↓

Register

↓

Login

↓

Create Rooms

↓

Reach Free Limit (3 Rooms)

↓

Upgrade Plan

↓

Transfer Payment

↓

Upload Payment Proof

↓

Waiting Verification

↓

Administrator Approval

↓

Premium Activated

↓

Unlimited Rooms

------------------------------------------------------------------------

# 12. Appwrite Collections

## users

-   name
-   email
-   isAdmin
-   plan
-   subscriptionStatus
-   createdAt

## rooms

-   userId
-   roomName
-   price
-   status
-   description
-   createdAt

## payments

-   userId
-   amount
-   paymentMethod
-   proofImage
-   status
-   createdAt
-   verifiedAt

Status:

-   pending
-   approved
-   rejected

## subscriptions

-   userId
-   plan
-   status
-   startedAt
-   expiredAt

## settings

-   userId
-   roomLimit

------------------------------------------------------------------------

# 13. Billing Dashboard

Administrator Dashboard

-   Active Subscribers
-   Pending Payments
-   Payment Details
-   Approve
-   Reject

Regular users never have access to this page.

------------------------------------------------------------------------

# 14. Premium Rules

Free Plan

-   Maximum 3 rooms

Attempting to create a fourth room opens the Upgrade dialog.

Premium Plan

-   Unlimited rooms

------------------------------------------------------------------------

# 15. Success Metrics

The MVP is considered successful when:

-   Landing page is deployed
-   Authentication works
-   Room management works
-   Free plan limitation works
-   Customer completes a real payment
-   Customer uploads payment proof
-   Administrator approves payment
-   Premium plan becomes active
-   At least one real subscription transaction exists

------------------------------------------------------------------------

# 16. Technology Stack

Design

-   Figma Make

Frontend

-   React
-   Tailwind CSS

Backend

-   Appwrite

Payment

-   Manual DANA Transfer
-   Optional Static QRIS

Deployment

-   Vercel
-   Appwrite Cloud

------------------------------------------------------------------------

# 17. Development Roadmap

Day 1

-   Project Knowledge
-   UI Design
-   React Export

Day 2

-   Appwrite
-   Authentication
-   Room Management

Day 3

-   Subscription
-   Payment Proof Upload
-   Billing Dashboard
-   Manual Approval

Day 4

-   Deployment
-   Testing
-   Documentation
-   Presentation Preparation

------------------------------------------------------------------------

# 18. Future Scope

Future versions may include:

-   Tenant Management
-   Lease Management
-   Due Date Monitoring
-   Financial Reports
-   Automated Payment Gateway
-   WhatsApp Notifications
-   Analytics
-   AI Features

These features are intentionally excluded from the MVP.
