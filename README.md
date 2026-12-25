# 🎓 Learning Management System (LMS)

A full-stack **Learning Management System** built with **Next.js (App Router, Turbopack)**, **TypeScript**, **Redux Toolkit (RTK Query)**, **Node.js**, **Express**, **MongoDB**, and **Redis**. It features secure authentication (JWT + HTTP-only cookies & social OAuth via NextAuth), course management with VdoCipher video streaming, Stripe payments, real-time-style admin notifications, analytics, dynamic layout customization, and a role-protected Admin Dashboard.

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Graphical UI Architecture](#-graphical-ui-architecture)
- [Authentication & Course Purchase Flow](#-authentication--course-purchase-flow)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Environment Variables](#-environment-variables)
- [Getting Started](#-getting-started)
- [License](#-license)

---

## ✨ Features

### Student / User Experience
- **Authentication & Verification:** Email registration with OTP activation mail (`nodemailer` + EJS templates), login, logout, access/refresh token rotation, and social login (Google & GitHub via NextAuth).
- **Course Discovery & Details:** Browse courses, view ratings, reviews, syllabus/content breakdown, and preview videos.
- **Secure Checkout:** Integrated **Stripe** payment intent flow for course enrollment and automated order confirmation emails.
- **Profile Management:** Update account info, upload profile avatar (Cloudinary), change password, and access enrolled courses.
- **Theme Support:** Seamless Light / Dark mode powered by `next-themes` and Tailwind CSS.
- **Q&A & Reviews:** Ask questions on course content, receive replies, and submit course ratings/reviews.

### Admin Dashboard
- **Role-Based Protection:** Guarded by `adminProtected` on the client and `authorizeRoles("admin")` on the server.
- **Course Management:** Multi-step course creation & editing (Course Info → Course Data → Content → Preview), video OTP integration with VdoCipher, and deletion.
- **User & Team Management:** View all registered users, promote/update roles (`user` / `admin`), and manage accounts.
- **Notifications:** View and mark admin notifications as read (order events, questions, reviews).
- **Analytics:** Track 12-month analytics for users, courses, and orders.
- **Site Customization:** Dynamically edit the **Hero Banner**, **FAQs**, and **Course Categories** stored in MongoDB.

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| **State & Data Fetching** | Redux Toolkit, RTK Query, Axios |
| **Styling & UI** | Tailwind CSS, Material UI (MUI v6 + DataGrid), React Icons, Flaticon, React Hot Toast, React Pro Sidebar |
| **Forms & Validation** | Formik, Yup |
| **Auth (Client)** | NextAuth v4 (Google & GitHub OAuth) |
| **Backend** | Node.js, Express, TypeScript |
| **Database & Cache** | MongoDB (Mongoose), Redis (`ioredis`) |
| **Security & Auth (API)** | JWT (Access & Refresh tokens), HTTP-only Cookies, bcryptjs, CORS |
| **Media & Video** | Cloudinary (images/avatars/thumbnails), VdoCipher (DRM video OTP) |
| **Payments** | Stripe (`stripe`, `@stripe/react-stripe-js`, `@stripe/stripe-js`) |
| **Emails & Jobs** | Nodemailer, EJS templates, `node-cron` |

---

## 🏗 System Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend (Next.js 16 + React 19)"]
        UI["UI Pages & Components"]
        RTK["Redux Store & RTK Query"]
        NA["NextAuth (Google / GitHub)"]
    end

    subgraph Server["Backend API (Express + TypeScript)"]
        API["/api/v1 REST Routes"]
        MW["Middleware (Auth, Roles, Error)"]
        CTRL["Controllers & Services"]
        CRON["node-cron Jobs"]
    end

    subgraph Data["Storage & Caching"]
        MONGO[("MongoDB")]
        REDIS[("Redis Cache")]
    end

    subgraph External["Third-Party Services"]
        STRIPE["Stripe Payments"]
        CLOUD["Cloudinary Media"]
        VDO["VdoCipher Video OTP"]
        SMTP["SMTP / Nodemailer (EJS)"]
    end

    UI <--> RTK
    UI <--> NA
    RTK <-->|HTTP-only Cookies + JSON| API
    NA --> API
    API --> MW --> CTRL
    CTRL <--> MONGO
    CTRL <--> REDIS
    CTRL <--> STRIPE
    CTRL <--> CLOUD
    CTRL <--> VDO
    CTRL --> SMTP
    CRON --> MONGO
```

---

## 🎨 Graphical UI Architecture

This diagram illustrates how the Next.js **App Router**, global providers, route guards, UI component groups, and Redux RTK Query slices connect together.

```mermaid
flowchart TB
    ROOT["Root Layout<br/>(app/layout.tsx)<br/>Poppins + Josefin Fonts"]

    subgraph Providers["Global Providers Wrapper"]
        REDUX["Redux Provider<br/>(app/Provider.tsx)"]
        SESS["NextAuth SessionProvider"]
        THEME["ThemeProvider (Light / Dark)"]
        TOAST["Toaster (react-hot-toast)"]
        LOAD["Custom Loader<br/>(useLoadUserQuery)"]
    end

    ROOT --> Providers

    subgraph Public["Public Routes"]
        HOME["Home Page<br/>(/)"]
        COURSE_PAGE["Course Details<br/>(/course/[id])"]
    end

    subgraph Protected["Authenticated Routes (useProtected)"]
        PROFILE["Profile Page<br/>(/profile)"]
    end

    subgraph Admin["Admin Portal (adminProtected)"]
        ADMIN_HOME["Dashboard<br/>(/admin)"]
        ADMIN_USERS["Users & Team<br/>(/admin/users, /admin/team)"]
        ADMIN_COURSES["All Courses<br/>(/admin/courses)"]
        ADMIN_CREATE["Create / Edit Course<br/>(/admin/create-course, /admin/edit-course/[id])"]
        ADMIN_CUSTOM["Customization<br/>(/admin/hero, /admin/faq, /admin/categories)"]
    end

    Providers --> Public
    Providers --> Protected
    Providers --> Admin

    subgraph HomeUI["Home UI Components"]
        HEADER["Header & NavItems + ThemeSwitcher"]
        AUTH_MODAL["CustomModal:<br/>Login / SignUp / Verification"]
        HERO["Hero Section"]
        COURSES_GRID["Courses Grid & CourseCard"]
        REVIEWS["Reviews & ReviewCard"]
        FAQ_SEC["FAQ Accordion"]
        FOOTER["Footer"]
    end

    HOME --> HomeUI
    HEADER --> AUTH_MODAL

    subgraph CourseUI["Course & Payment UI"]
        CDETAILS["CourseDetails & CourseContentList"]
        PLAYER["CoursePlayer (VdoCipher)"]
        CHECKOUT["CheckoutForm (Stripe Elements)"]
    end

    COURSE_PAGE --> CourseUI

    subgraph ProfileUI["Profile UI"]
        PSIDEBAR["SidebarProfile"]
        PINFO["AccountInfo"]
        PPASS["ChangePassword"]
    end

    PROFILE --> ProfileUI

    subgraph AdminUI["Admin UI"]
        ASIDEBAR["AdminSidebar"]
        AHEADER["DashboardHeader (Notifications)"]
        AWIZARD["Course Wizard:<br/>CourseInformation → CourseData →<br/>CourseContent → CoursePreview"]
        ATABLES["MUI DataGrid:<br/>AllCourses & AllUsers"]
        AEDIT["EditHero / EditFaq / EditCategories"]
    end

    ADMIN_HOME --> ASIDEBAR & AHEADER
    ADMIN_COURSES --> ATABLES
    ADMIN_USERS --> ATABLES
    ADMIN_CREATE --> AWIZARD
    ADMIN_CUSTOM --> AEDIT

    subgraph Store["Redux Store (redux/store.ts)"]
        API_SLICE["apiSlice<br/>(loadUser, refreshToken)"]
        AUTH_SLICE["authSlice + authApi"]
        COURSE_API["coursesApi"]
        ORDER_API["ordersApi"]
        USER_API["userApi"]
        LAYOUT_API["layoutApi"]
    end

    HomeUI -.-> Store
    CourseUI -.-> Store
    ProfileUI -.-> Store
    AdminUI -.-> Store
    LOAD -.-> API_SLICE
```

---

## 🔄 Authentication & Course Purchase Flow

```mermaid
sequenceDiagram
    actor User
    participant Client as Next.js Client
    participant API as Express API
    participant Redis as Redis Cache
    participant DB as MongoDB
    participant Stripe as Stripe

    User->>Client: Login / Register
    Client->>API: POST /api/v1/login
    API->>DB: Verify credentials
    API->>Redis: Store user session
    API-->>Client: Set HTTP-only cookies (access & refresh token)

    User->>Client: Enroll in Course
    Client->>API: POST /api/v1/payment/process
    API->>Stripe: Create PaymentIntent
    Stripe-->>API: client_secret
    API-->>Client: Return client_secret
    Client->>Stripe: Confirm Card Payment
    Stripe-->>Client: Payment Succeeded
    Client->>API: POST /api/v1/create-order
    API->>DB: Save Order, update User courses & Notification
    API-->>Client: Order Confirmed + Email Sent
```

---

## 📂 Project Structure

```text
Learning Management System/
├── .gitignore
├── LICENSE
├── README.md
├── client/                         # Next.js 16 Frontend
│   ├── app/
│   │   ├── admin/                  # Admin dashboard pages (courses, users, team, hero, faq, categories)
│   │   ├── components/
│   │   │   ├── Admin/              # Admin sidebar, wizard, tables, customization
│   │   │   ├── Auth/               # Login, SignUp, OTP Verification
│   │   │   ├── Course/             # CourseCard, CourseDetails, ContentList
│   │   │   ├── FAQ/                # FAQ section
│   │   │   ├── Loader/             # Loading spinner
│   │   │   ├── Payments/           # Stripe CheckoutForm
│   │   │   ├── Profile/            # AccountInfo, ChangePassword, SidebarProfile
│   │   │   ├── Review/             # ReviewCard
│   │   │   ├── Route/              # Hero, Courses, Reviews
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   └── NavItems.tsx
│   │   ├── course/[id]/            # Dynamic course detail page
│   │   ├── hooks/                  # userAuth, useProtected, adminProtected
│   │   ├── profile/                # User profile page
│   │   ├── styles/                 # Shared style constants
│   │   ├── utils/                  # CoursePlayer, CustomModal, Heading, Ratings, ThemeSwitcher
│   │   ├── globals.css
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Landing page
│   │   └── Provider.tsx            # Redux Provider
│   ├── pages/
│   │   └── api/auth/[...nextauth].ts  # NextAuth OAuth route
│   ├── public/                     # Static assets & images
│   ├── redux/
│   │   ├── features/
│   │   │   ├── api/                # Base RTK Query apiSlice
│   │   │   ├── auth/               # authSlice & authApi
│   │   │   ├── courses/            # coursesApi
│   │   │   ├── layout/             # layoutApi
│   │   │   ├── orders/             # ordersApi
│   │   │   └── user/               # userApi
│   │   └── store.ts
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   └── package.json
│
└── server/                         # Express + TypeScript Backend
    ├── @types/                     # Custom Express type definitions
    ├── Controllers/                # Business logic (user, course, order, notification, analytics, layout)
    ├── Middleware/                 # auth, CatchAsyncError, error
    ├── Routes/                     # REST route definitions
    ├── mails/                      # EJS email templates (activation, order, question reply)
    ├── models/                     # Mongoose schemas (user, course, order, notification, layout)
    ├── services/                   # DB service helpers
    ├── utils/                      # db, redis, jwt, sendMail, ErrorHandler, analytics generator
    ├── app.ts                      # Express app & middleware setup
    ├── server.ts                   # Entry point & Cloudinary config
    └── package.json
```

---

## 📡 API Reference

Base URL: `/api/v1`

### Users & Auth
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/registration` | Public | Register user & send activation OTP email |
| `POST` | `/activate-user` | Public | Verify OTP and create user account |
| `POST` | `/login` | Public | Authenticate user & set cookies |
| `POST` | `/social-auth` | Public | Handle OAuth social login |
| `GET` | `/refresh` | Public | Refresh access token |
| `GET` | `/logout` | Auth | Logout user & clear Redis session |
| `GET` | `/me` | Auth | Get currently logged-in user |
| `PUT` | `/update-user-info` | Auth | Update name |
| `PUT` | `/update-user-password` | Auth | Change password |
| `PUT` | `/update-user-avatar` | Auth | Upload/update profile avatar |
| `GET` | `/get-users` | Admin | List all users |
| `PUT` | `/update-user` | Admin | Update user role |
| `DELETE` | `/delete-user/:id` | Admin | Delete user |

### Courses
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/get-courses` | Public | Get all courses (excluding paid video links) |
| `GET` | `/get-course/:id` | Public | Get single course details |
| `GET` | `/get-course-content/:id` | Auth | Get full course content for enrolled user |
| `PUT` | `/add-questions` | Auth | Add a Q&A question |
| `PUT` | `/add-answer` | Auth | Reply to a Q&A question |
| `PUT` | `/add-review/:id` | Auth | Add a course review & rating |
| `POST` | `/getVdoCipherOTP` | Public | Generate VdoCipher playback OTP |
| `POST` | `/create-course` | Admin | Create a new course |
| `PUT` | `/edit-course/:id` | Admin | Update an existing course |
| `GET` | `/get-admin-courses` | Admin | Get all courses (admin view) |
| `PUT` | `/add-reply` | Admin | Reply to a review |
| `DELETE` | `/delete-course/:id` | Admin | Delete a course |

### Orders & Payments
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/payment/stripepublishablekey` | Public | Get Stripe publishable key |
| `POST` | `/payment/process` | Auth | Create Stripe PaymentIntent |
| `POST` | `/create-order` | Auth | Create order after successful payment |
| `GET` | `/get-orders` | Admin | List all orders |

### Notifications, Analytics & Layout
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/get-all-notifications` | Admin | Get all notifications |
| `PUT` | `/update-notification/:id` | Admin | Mark notification as read |
| `GET` | `/get-users-analytics` | Admin | 12-month user analytics |
| `GET` | `/get-courses-analytics` | Admin | 12-month course analytics |
| `GET` | `/get-orders-analytics` | Admin | 12-month order analytics |
| `GET` | `/get-layout/:type` | Public | Get layout (`Banner`, `FAQ`, `Categories`) |
| `POST` | `/create-layout` | Admin | Create layout document |
| `PUT` | `/edit-layout` | Admin | Update layout document |

---

## 🔐 Environment Variables

Create `.env` files inside both `server/` and `client/` (both are ignored by `.gitignore`).

### `server/.env`
```env
PORT=8000
ORIGIN=http://localhost:3000
NODE_ENV=development

DB_URL=your_mongodb_connection_string
REDIS_URL=your_redis_connection_string

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_SECRET_KEY=your_cloudinary_secret_key

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

ACCESS_TOKEN=your_access_token_secret
REFRESH_TOKEN=your_refresh_token_secret
ACCESS_TOKEN_EXPIRE=5
REFRESH_TOKEN_EXPIRE=3
ACTIVATION_SECRET_KEY=your_activation_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SERVICE=gmail
SMTP_MAIL=your_email@example.com
SMTP_PASSWORD=your_email_app_password

VDOCIPHER_API_SECRET=your_vdocipher_api_secret
```

### `client/.env`
```env
NEXT_PUBLIC_SERVER_URI=http://localhost:8000/api/v1/

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

SECRET=your_nextauth_secret
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** database (local or Atlas)
- **Redis** instance (local or Upstash)
- Accounts/keys for **Cloudinary**, **Stripe**, **SMTP** (e.g. Gmail App Password), and optionally **VdoCipher** / **OAuth**

### 1. Clone the repository
```bash
git clone https://github.com/samrat-satyam-09/Learning-Management-System.git
cd Learning-Management-System
```

### 2. Run the Backend (`server`)
```bash
cd server
npm install
# Create and configure .env
npm run dev
```

### 3. Run the Frontend (`client`)
```bash
cd client
npm install
# Create and configure .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The backend API runs at [http://localhost:8000](http://localhost:8000) (health check: `GET /test`).

---

## 📄 License

This project is licensed under the terms of the [LICENSE](./LICENSE) file included in this repository.

## 👤 Author

**SATYAM KUMAR** — [@samrat-satyam-09](https://github.com/samrat-satyam-09)
