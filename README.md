# 🎓 ScholarEase

> **A powerful AI-driven full-stack platform that helps students and administrators verify, process, and track scholarship applications in real time using a resilient 3-tier multimodal vision architecture powered by Google's Gemini AI, OpenRouter, and Cloudinary.**

[![Live Demo](https://img.shields.io/badge/Demo-Live%20on%20Render-brightgreen?style=for-the-badge&logo=render)](https://scholarease-frontend-dpr3.onrender.com/)
[![React](https://img.shields.io/badge/Frontend-React%2019%20%7C%20Vite%20%7C%20TailwindCSS-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%205-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20%7C%20Mongoose-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![Gemini](https://img.shields.io/badge/AI%20Engine-Google%20Gemini%202.5%20Flash-4285F4?style=for-the-badge&logo=google)](https://deepmind.google/technologies/gemini/)

🔗 **Live Deployment:** [https://scholarease-frontend-dpr3.onrender.com/](https://scholarease-frontend-dpr3.onrender.com/)

---

## 📖 Table of Contents
1. [🌟 What is ScholarEase? (Non-Technical Explanation)](#-what-is-scholarease-non-technical-explanation)
2. [💡 Why ScholarEase Matters](#-why-scholarease-matters)
3. [✨ Key Capabilities](#-key-capabilities)
4. [📐 UML & Architecture Diagrams](#-uml--architecture-diagrams)
   - [1. High-Level Architecture](#1-high-level-system-architecture)
   - [2. Upload & Verification Sequence](#2-document-upload--ai-verification-sequence)
   - [3. Entity-Relationship (ER) Diagram](#3-database-entity-relationship-er-diagram)
   - [4. Document State Transition Lifecycle](#4-document--application-state-lifecycle)
5. [🛠️ Tech Stack & Architecture](#️-tech-stack--architecture)
6. [🔐 Role-Based Access Control (RBAC)](#-role-based-access-control-rbac)
7. [📡 API Architecture & Endpoints](#-api-architecture--endpoints)
8. [🚀 Local Setup & Installation Guide](#-local-setup--installation-guide)
9. [⚙️ Environment Variables Reference](#️-environment-variables-reference)
10. [🌐 Production Deployment](#-production-deployment)

---

## 🌟 What is ScholarEase? (Non-Technical Explanation)

Imagine applying for an educational scholarship in India today. As a student, you must collect a stack of critical government papers: **Caste Certificates, Income Proof, College Marksheets, Bank Passbooks, and Aadhaar Cards**.

### The Old, Painful Way:
1. Students submit scanned papers and wait **weeks or months** in the dark.
2. A human officer manually sifts through thousands of paper scans.
3. If a photo was accidentally blurry, cropped, or in the wrong slot, the student finds out months later when their scholarship is suddenly rejected, missing college tuition deadlines.

### The ScholarEase Way:
**ScholarEase is an intelligent, automated digital desk that checks documents instantly using Artificial Intelligence.**

* 🎯 **Customized for You:** When a student logs in and chooses their category (General, OBC, SC, or ST), the system immediately displays a clear, tailored checklist of only the documents they actually need.
* 🤖 **Instant AI Eye (under 5 seconds):** As soon as a student uploads a photo or PDF, our multimodal AI (Google Gemini) looks at the document just like an expert clerk would:
  * *Is the image clear enough to read?*
  * *Is this actually the document requested (e.g., did they upload a mark sheet instead of an income certificate)?*
  * *Are critical details like names, signatures, dates, and official stamps visible?*
* ⚡ **Immediate Helpful Guidance:** If an image is blurry or dark, ScholarEase alerts the student right away with an actionable tip (e.g., *"Re-upload a clearer image"*) before an administrator even touches it.
* 📩 **Automatic Email Updates:** Students receive real-time email notifications (powered by Brevo) whenever a document is verified, needs replacement, or reaches final scholarship approval.
* 🛡️ **Zero Frustration for Admins:** Administrators receive clean, pre-screened applications with AI confidence scores, allowing them to verify or reject applications in seconds instead of hours.

---

## 💡 Why ScholarEase Matters

| Challenge in Traditional Portals | How ScholarEase Solves It |
| :--- | :--- |
| **Month-long review backlogs** | Real-time AI pre-screening completes in under 5 seconds. |
| **Accidental document mismatches** | AI validates that the uploaded file matches the claimed type. |
| **Silent rejections without feedback** | Immediate action hints (`reupload_clearer_image`, `reupload_correct_document`). |
| **Rigid requirement lists** | Admins can customize checklist rules per caste/quota category anytime. |
| **Storage clutter & orphan files** | Replaced rejected documents are automatically purged from Cloudinary. |
| **Unreliable single AI services** | **Three-tier resilient fallback**: Gemini $\rightarrow$ OpenRouter $\rightarrow$ Manual Review. |

---

## ✨ Key Capabilities

### 🧑‍🎓 For Students
* **Smart Dynamic Checklist:** Dynamically populates mandatory documents based on the chosen category (ST, SC, OBC, General).
* **Direct File Dropzone:** Upload JPG, PNG, and PDF formats seamlessly with instant feedback.
* **Live Status Radar:** Track every single document’s journey: `Pending` $\rightarrow$ `Valid` $\rightarrow$ `Approved`.
* **One-Click Re-upload:** Replace rejected documents seamlessly with automatic clean-up of outdated assets.

### 👨‍💼 For Administrators & Officers
* **Applicant Queue & Metrics:** Overview of all applicants, submission counts, pending approvals, and approval ratios.
* **Deep Document Inspector:** Review student details, open high-res original documents via secure Cloudinary storage, view AI confidence scores (0–100), and read AI visual remarks.
* **Dynamic Checklist Engine:** Create, update, or remove required documents per scholarship type dynamically from the UI with zero code changes.
* **Final Application Sign-Off:** Issue formal approvals or detailed rejections with mandatory remarks that trigger automated email alerts to the applicant.

---

## 📐 UML & Architecture Diagrams

### 1. High-Level System Architecture

```mermaid
flowchart TB
    subgraph ClientLayer["🖥️ Frontend Client (React 19 + Vite + Tailwind v4)"]
        Landing["Landing Page / Showcase"]
        StudentUI["Student Dashboard & Upload Flow"]
        AdminUI["Admin Review Queue & Checklist Rules"]
        OfficerUI["Officer Processing Portal"]
    end

    subgraph Gateway["🚪 API & Security Gateway"]
        CORS["CORS Protection"]
        JWT["JWT Auth & Role Middleware"]
    end

    subgraph BackendLayer["⚙️ Backend Services (Express 5 + TypeScript)"]
        AuthCtrl["Auth Controller"]
        UploadCtrl["Upload Controller"]
        DocCtrl["Document Controller"]
        ChecklistCtrl["Checklist Controller"]
    end

    subgraph AIEngine["🧠 Multi-Tier Resilient AI Verification Pipeline"]
        direction TB
        Tier1["Tier 1: Google Gemini 2.5 Flash\n(Multimodal Vision & JSON Schema)"]
        Tier2["Tier 2 Fallback: OpenRouter Vision\n(Auto-switches on Gemini downtime)"]
        Tier3["Tier 3 Fallback: Safe Manual Review\n(Prevents system crashes)"]
        Tier1 -->|On Failure| Tier2
        Tier2 -->|On Failure| Tier3
    end

    subgraph StorageServices["☁️ Cloud & Persistence Services"]
        Mongo[("MongoDB Database\n(Users, Documents, Rules)")]
        Cloudinary["Cloudinary CDN\n(Streaming Buffer Storage)"]
        Brevo["Brevo API\n(Transactional Email Alerts)"]
    end

    ClientLayer --> Gateway
    Gateway --> BackendLayer
    UploadCtrl --> Cloudinary
    UploadCtrl --> AIEngine
    DocCtrl --> AIEngine
    DocCtrl --> Brevo
    BackendLayer --> Mongo
```

---

### 2. Document Upload & AI Verification Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Student as 🧑‍🎓 Student
    participant Client as 💻 Client (React)
    participant Server as ⚙️ Express Backend
    participant Cloud as ☁️ Cloudinary
    participant AI as 🧠 AI Engine (Gemini / OpenRouter)
    participant DB as 🗄️ MongoDB
    actor Admin as 👨‍💼 Administrator
    participant Mail as 📧 Brevo Email Service

    Student->>Client: Select document & upload file (JPG/PNG/PDF)
    Client->>Server: POST /api/upload (Multipart Form Data + JWT)
    Server->>Cloud: Stream file buffer via streamifier
    Cloud-->>Server: Return secure_url & publicId
    Server->>DB: Save Document (status: 'pending', aiStatus: 'Pending')
    
    rect rgb(20, 25, 35)
        Note over Server, AI: Automatic Multimodal AI Validation
        Server->>AI: Send fileUrl + documentType + scholarshipType
        alt Gemini 2.5 Flash is healthy
            AI-->>Server: JSON { status: 'Valid', remarks: 'Clear seal & signature', confidence: 94 }
        else Gemini is rate-limited
            Server->>AI: Fallback to OpenRouter Vision
            AI-->>Server: JSON { status: 'Valid', remarks: 'Verified successfully', confidence: 90 }
        else Both AI services unavailable
            AI-->>Server: Fallback { status: 'Manual_review', confidence: 0 }
        end
    end

    Server->>DB: Update Document (aiStatus, aiRemarks, aiConfidence, actionRequired)
    Server-->>Client: 200 OK (Uploaded & Pre-Screened)
    Client-->>Student: Display AI verdict & confidence score

    Note over Admin, DB: Administrative Verification
    Admin->>Client: Open Student Details & Inspect Document
    Admin->>Server: PATCH /api/documents/:id/status (approved / rejected)
    Server->>DB: Persist Document Status
    Server->>Mail: Trigger status notification email
    Mail-->>Student: Deliver real-time status update to student inbox
```

---

### 3. Database Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USER ||--o{ DOCUMENT : "submits"
    CHECKLIST_RULE ||--o{ USER : "determines required documents"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password "Hashed with bcrypt"
        string role "student | admin | officer"
        string scholarshipType "ST | SC | OBC | General"
        string finalApplicationStatus "pending | approved | rejected"
        string applicationRemarks
        Date createdAt
        Date updatedAt
    }

    DOCUMENT {
        ObjectId _id PK
        ObjectId studentId FK "References User"
        string documentType "e.g. Income Certificate, Marksheet"
        string scholarshipType "ST | SC | OBC | General"
        string fileUrl "Cloudinary Secure URL"
        string publicId "Cloudinary Asset ID"
        string resourceType "image | raw | video"
        string status "pending | approved | rejected (Admin)"
        string aiStatus "Pending | Valid | Invalid | Manual_review"
        string aiRemarks "Generated visual findings"
        number aiConfidence "0 to 100"
        string actionRequired "reupload_clearer_image | reupload_correct_document | null"
        Date createdAt
        Date updatedAt
    }

    CHECKLIST_RULE {
        ObjectId _id PK
        string scholarshipType UK "ST | SC | OBC | General"
        string[] requiredDocuments "Array of document titles"
        Date createdAt
        Date updatedAt
    }
```

---

### 4. Document & Application State Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Uploaded: Student uploads document
    
    state AI_Screening {
        [*] --> Analyzing
        Analyzing --> Valid: Confidence >= 85 & Type Matches
        Analyzing --> Manual_Review: Confidence 50-84 or AI Down
        Analyzing --> Invalid: Confidence < 50, Blurry, or Wrong Type
    }

    Uploaded --> AI_Screening

    Invalid --> Reupload_Needed: Flagged actionRequired
    Reupload_Needed --> Uploaded: Student uploads replacement (Old Cloudinary asset purged)

    Valid --> Admin_Queue: Ready for administrative decision
    Manual_Review --> Admin_Queue: Manual human inspection needed

    state Admin_Decision {
        Admin_Queue --> Approved: Admin verifies document
        Admin_Queue --> Rejected: Admin rejects with notes
    }

    Rejected --> Reupload_Needed: Student notified via Email
    
    state Final_Application {
        All_Docs_Approved --> Application_Approved: Admin signs off
        Any_Doc_Unresolved --> Application_Rejected: Admin rejects application
    }

    Approved --> Final_Application: When all checklist documents approved
    Application_Approved --> [*]
    Application_Rejected --> [*]
```

---

## 🛠️ Tech Stack & Architecture

### **Frontend**
* **Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
* **Build Tooling:** [Vite](https://vitejs.dev/) with HMR (Hot Module Replacement)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with modern CSS nesting and custom font typography
* **Routing:** [React Router DOM v7](https://reactrouter.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **HTTP Client:** [Axios](https://axios-http.com/) with centralized auth interceptors

### **Backend**
* **Runtime:** [Node.js](https://nodejs.org/) & [Express 5](https://expressjs.com/)
* **Language:** [TypeScript](https://www.typescriptlang.org/) compiled with `tsc` / `ts-node-dev`
* **Database & ODM:** [MongoDB](https://www.mongodb.com/) with [Mongoose 9](https://mongoosejs.com/)
* **File Uploads & Streaming:** [Multer](https://github.com/expressjs/multer) (Memory Storage) + [streamifier](https://github.com/gabrielf/streamifier)
* **Cloud Storage:** [Cloudinary SDK](https://cloudinary.com/) (automatic asset type detection & automatic cleanup)
* **Authentication:** [JSON Web Tokens (JWT)](https://jwt.io/) & [bcrypt](https://github.com/kelektiv/node.bcrypt.js)
* **Email Service:** [Brevo REST API](https://www.brevo.com/) (formerly Sendinblue) with fallback logging

### **Artificial Intelligence Pipeline**
* **Primary Engine:** Google Gemini (`gemini-2.5-flash`) via `@google/generative-ai`
  * Direct multimodal visual evaluation (clarity, type matching, seal/signature detection)
  * Strict JSON structured schema responses
* **Secondary Engine:** [OpenRouter API](https://openrouter.ai/) (`openrouter/free` multimodal)
* **Tertiary Fail-Safe:** Automatic graceful fallback to manual review to guarantee 100% uptime

---

## 🔐 Role-Based Access Control (RBAC)

The system enforces strict permission boundaries via `authMiddleware` and `roleMiddleware`:

| Role | Accessible Routes | Permitted Operations |
| :--- | :--- | :--- |
| **Student** | `/student`, `/upload`, `/documents` | View required checklist, stream documents to Cloudinary, monitor AI status, replace rejected files. |
| **Admin** | `/admin`, `/admin/student/:id`, `/admin/checklist` | View all applicants, inspect documents, trigger manual AI validations, approve/reject documents, configure category checklists, issue final decisions. |
| **Officer** | `/officer` | Dedicated officer workflow interface. |

---

## 📡 API Architecture & Endpoints

### 🔑 Authentication (`/api/auth`)
* `POST /api/auth/register` — Register a new student/admin account with designated scholarship category.
* `POST /api/auth/login` — Authenticate and receive signed JWT token.
* `GET /api/auth/profile` — Fetch currently logged-in user profile and final application status.
* `GET /api/auth/students` — (Admin only) Retrieve all registered students and their status summaries.

### 📋 Checklist Engine (`/api/checklist`)
* `GET /api/checklist/:scholarshipType` — Retrieve required documents for a given quota category.
* `POST /api/checklist` — (Admin only) Create a new document checklist rule for a category.
* `PUT /api/checklist/:scholarshipType` — (Admin only) Update an existing category checklist rule.

### 📤 File Ingestion (`/api/upload`)
* `POST /api/upload` — Multipart upload with memory buffer stream to Cloudinary; immediately kicks off AI validation.

### 📑 Document Review & Processing (`/api/documents`)
* `GET /api/documents/my-documents` — Retrieve documents submitted by the authenticated student.
* `GET /api/documents/all` — (Admin only) Retrieve all documents across all applicants with populated student metadata.
* `GET /api/documents/stats` — (Admin only) Retrieve total, pending, approved, and rejected statistics.
* `PATCH /api/documents/:id/status` — (Admin only) Approve or reject an individual document.
* `PATCH /api/documents/:id/validate-ai` — (Admin only) Manually re-trigger AI validation on an existing document.
* `PATCH /api/documents/students/:studentId/final-status` — (Admin only) Issue final application approval or rejection with remarks.

---

## 🚀 Local Setup & Installation Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas URI)
* [Cloudinary](https://cloudinary.com/) Account (Cloud Name, API Key, API Secret)
* [Google Gemini API Key](https://aistudio.google.com/)
* [Brevo](https://www.brevo.com/) Account (for transactional email delivery)

---

### Step 1: Clone Repository & Navigate
```bash
git clone https://github.com/mayankacro/ScholarEase.git
cd ScholarEase
```

---

### Step 2: Backend Setup
```bash
# Navigate to auth-service
cd services/auth-service

# Install dependencies
npm install

# Create environment configuration file
cp .env.example .env   # Or create .env manually (see reference below)

# Run in development mode
npm run dev
```
The backend server will launch on `http://localhost:5000`.

---

### Step 3: Frontend Setup
Open a new terminal window:
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start Vite development server
npm run dev
```
The frontend application will launch on `http://localhost:5173`.

---

## ⚙️ Environment Variables Reference

Create a `.env` file in `services/auth-service/`:

```env
# Server Configuration
PORT=5000

# MongoDB Connection String
MONGO_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/scholarease?retryWrites=true&w=majority

# JWT Authentication Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Cloudinary Storage Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# AI Providers
GEMINI_API_KEY=your_google_gemini_api_key
OPENROUTER_API_KEY=your_openrouter_api_key

# Brevo Transactional Email Service
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=noreply@yourdomain.com
BREVO_SENDER_NAME=ScholarEase
```

---

## 🌐 Production Deployment

* **Live Frontend:** [https://scholarease-frontend-dpr3.onrender.com/](https://scholarease-frontend-dpr3.onrender.com/)
* **Platform:** Deployed on [Render](https://render.com/)
* **CORS Configured Origins:** 
  * `http://localhost:5173`
  * `http://localhost:5174`
  * `https://scholarease-frontend-dpr3.onrender.com`

---

## 🛡️ Author & Acknowledgements

* **Creator / Maintainer:** [@mayankacro](https://github.com/mayankacro)
* Built for seamless, transparent, and equitable student scholarship processing.
* Powered by Google Gemini multimodal models, Cloudinary storage, and Brevo email infrastructure.
