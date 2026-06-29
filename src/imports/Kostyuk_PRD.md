# Kostyuk Product Requirements Document

**Version:** 1.0.0 (MVP)\
**Status:** Final\
**Product:** Kostyuk\
**Owner:** Rendy Elang Lesmana\
**Frontend:** React + Tailwind CSS\
**Backend:** Appwrite\
**Design:** Figma Make\
**Design Style:** Modern SaaS + Glassmorphism\
**Primary Color:** Soft Blue (#5FA8FF)

------------------------------------------------------------------------

# Table of Contents

1.  Product Overview
2.  Product Philosophy
3.  Visual Identity
4.  AI Design Instructions
5.  Information Architecture
6.  User Roles
7.  Navigation
8.  Landing Page
9.  Authentication
10. Dashboard Overview
11. Dashboard UX Rules
12. Responsive Rules
13. Room Management
14. Subscription
15. Payment Modal
16. Billing (Administrator)
17. Manual Payment Workflow
18. Business Rules
19. Global Components
20. Accessibility
21. Responsive Standards
22. Global Empty States
23. Global Error States
24. Performance Guidelines
25. Security Guidelines
26. Future Scope
27. AI Implementation Instructions
28. MVP Development Checklist
29. Definition of Done

------------------------------------------------------------------------

# 1. Product Overview

## Vision

Kostyuk is a modern SaaS platform for Indonesian boarding house owners.

The MVP focuses on validating a subscription business model instead of
building a complete property management system.

## Product Goals

-   Landing Page
-   Authentication
-   Dashboard
-   Room Management
-   Subscription
-   Manual Payment Verification
-   Premium Activation
-   Real Customer Payment

## Success Metrics

-   Working Landing Page
-   Authentication
-   Maximum 3 rooms for Free users
-   Unlimited rooms for Premium users
-   Upload payment proof
-   Administrator approval
-   Premium activation
-   At least one real subscription transaction

------------------------------------------------------------------------

# 2. Product Philosophy

-   Build Less
-   Validate Before Scaling
-   Simplicity First
-   Beautiful Software
-   Future Ready

------------------------------------------------------------------------

# 3. Visual Identity

## Design Style

-   Modern SaaS
-   Glassmorphism
-   Premium
-   Minimal
-   Friendly
-   Professional

## Colors

Primary: #5FA8FF

Secondary: #8EC5FF

Accent: #B8E1FF

Background: #F7FAFC

Glass Surface: rgba(255,255,255,0.55)

Glass Border: rgba(255,255,255,0.25)

Success: #22C55E

Warning: #F59E0B

Danger: #EF4444

## Typography

Heading: Sora

Body: Inter

## Icons

Lucide Icons

## Glass Rules

-   Rounded 24px
-   20px blur
-   Soft floating shadows
-   Transparent white surfaces
-   Generous whitespace

------------------------------------------------------------------------

# 4. AI Design Instructions

Always:

-   Use Glassmorphism
-   Use Soft Blue
-   Use floating cards
-   Maintain consistency
-   Prefer minimal layouts

Never create:

-   Tenant Management
-   Analytics
-   Chat
-   Calendar
-   Financial Reports
-   AI Features
-   Additional pages outside this PRD

------------------------------------------------------------------------

# 5. Information Architecture

Landing

-   Home
-   Features
-   Pricing
-   FAQ
-   Login
-   Register

Dashboard

-   Overview
-   Room Management
-   Subscription
-   Billing (Admin)

------------------------------------------------------------------------

# 6. User Roles

## Regular User

-   Register
-   Login
-   Logout
-   Create Room
-   Edit Room
-   Delete Room
-   Upload Room Images
-   Upgrade Plan
-   Upload Payment Proof

## Administrator

Determined using `isAdmin` or configured admin email.

Can:

-   Access Billing
-   Approve Payments
-   Reject Payments
-   Activate Premium

# 7. Navigation

## Landing

-   Logo
-   Features
-   Pricing
-   FAQ
-   Login
-   Get Started

## Sidebar (Regular User)

-   Dashboard
-   Room Management
-   Subscription

### Subscription Card

Free

-   FREE PLAN
-   X / 3 Rooms Used
-   Upgrade to Premium

Premium

-   PREMIUM
-   Unlimited Rooms

## Sidebar (Administrator)

-   Dashboard
-   Room Management
-   Billing
-   Settings
-   Logout

------------------------------------------------------------------------

# 8. Landing Page

Sections

-   Navbar
-   Hero
-   Trusted Section
-   Features
-   How It Works
-   Pricing
-   FAQ
-   Final CTA
-   Footer

Hero CTA

-   Get Started
-   View Pricing

Features

-   Room Management
-   Room Availability
-   Premium Subscription

Pricing

Free

-   3 Rooms

Premium

-   Unlimited Rooms

------------------------------------------------------------------------

# 9. Authentication

Login

-   Email
-   Password

Register

-   Name
-   Email
-   Password
-   Confirm Password

Default Account

-   Free Plan
-   Room Limit = 3

------------------------------------------------------------------------

# 10. Dashboard Overview

Cards

-   Total Rooms
-   Available Rooms
-   Occupied Rooms

Sections

-   Recent Rooms
-   Quick Actions

Empty State

"No Rooms Yet"

------------------------------------------------------------------------

# 11. Dashboard UX Rules

-   Spacious Layout
-   No Charts
-   Glass Cards
-   Simple Navigation
-   Skeleton Loading

------------------------------------------------------------------------

# 12. Responsive Rules

Desktop

Tablet

Mobile

Sidebar becomes drawer on mobile.

# 13. Room Management

Purpose

Manage boarding house rooms.

Features

-   Create Room
-   Edit Room
-   Delete Room
-   Search Room
-   Upload Multiple Images

Room Fields

-   Room Name
-   Monthly Price
-   Status
-   Description
-   images\[\] (array)

Status

-   Available
-   Occupied

Validation

-   Name required
-   Price required
-   Minimum one image
-   Status required

Business Rules

Free

Maximum 3 rooms

Premium

Unlimited rooms

Fourth room triggers Upgrade Modal.

------------------------------------------------------------------------

# 14. Subscription

Current Plan

Feature Comparison

Upgrade Button

------------------------------------------------------------------------

# 15. Payment Modal

Manual Payment

Display

-   DANA Number
-   Recipient Name
-   Amount
-   Optional QRIS

Upload Payment Proof

Status

Pending Verification

------------------------------------------------------------------------

# 16. Billing

Administrator Only

Cards

-   Pending
-   Approved
-   Rejected

Actions

-   View Proof
-   Approve
-   Reject

Approve changes:

Payment → Approved

Plan → Premium

Room Limit → Unlimited

Subscription → Active

------------------------------------------------------------------------

# 17. Manual Payment Workflow

User

Upgrade

↓

Transfer

↓

Upload Proof

↓

Pending

↓

Administrator

↓

Approve

↓

Premium Activated

------------------------------------------------------------------------

# 18. Business Rules

-   Free = 3 rooms
-   Premium = Unlimited
-   Only approved payments activate Premium
-   Billing accessible only by Administrator
-   Room images stored as images\[\]

# 19. Global Components

-   Glass Buttons
-   Inputs
-   Search
-   Dropdown
-   Modal
-   Cards
-   Status Badges
-   Toast
-   Image Upload
-   Skeleton
-   Empty State

------------------------------------------------------------------------

# 20. Accessibility

-   Keyboard Support
-   Focus States
-   Readable Contrast
-   44px Touch Targets

------------------------------------------------------------------------

# 21. Responsive Standards

Desktop

Laptop

Tablet

Mobile

------------------------------------------------------------------------

# 22. Global Empty States

Rooms

Subscription

Billing

Search

------------------------------------------------------------------------

# 23. Global Error States

Friendly messages

Retry button

------------------------------------------------------------------------

# 24. Performance

-   Lazy load images
-   Lightweight UI
-   Minimal dependencies

------------------------------------------------------------------------

# 25. Security

-   Protect admin routes
-   Validate uploads
-   Server-side validation

------------------------------------------------------------------------

# 26. Future Scope

-   Tenant Management
-   Lease Management
-   Reports
-   Notifications
-   AI
-   Payment Gateway Integration

------------------------------------------------------------------------

# 27. AI Implementation Instructions

-   Follow this PRD exactly.
-   Do not invent pages.
-   Do not invent features.
-   Maintain Glassmorphism.
-   Use Soft Blue consistently.

------------------------------------------------------------------------

# 28. MVP Development Checklist

-   Landing Page
-   Authentication
-   Dashboard
-   Room Management
-   Upload Multiple Images
-   Subscription
-   Manual Payment
-   Billing
-   Premium Activation
-   Deployment

------------------------------------------------------------------------

# 29. Definition of Done

The MVP is complete when:

-   Landing page works.
-   Authentication works.
-   Free plan limits to 3 rooms.
-   Premium supports unlimited rooms.
-   Multiple room image upload works.
-   Manual payment proof upload works.
-   Administrator approval works.
-   Premium activation works.
-   At least one real subscription payment exists.

------------------------------------------------------------------------

**End of Document**
