# Any Loans - Financial Support Platform

A high-performance, responsive financial services website designed for loan providers. Features a built-in AI Chat Assistant, a production-ready Express backend, and PWA (Progressive Web App) support.

## 🚀 Key Features
- **Centralized Config**: Edit `config.ts` to update branding, loan types, interest rates, and development toggles instantly across the app.
- **EMI Calculator**: A visual, interactive tool for applicants to plan their repayments with real-time breakdowns of interest vs principal.
- **Dynamic Testimonials**: Fetches customer success stories from MongoDB with built-in resilient fallbacks.
- **Loan Applications**: Secure multi-step submission with document attachment support.
- **Enterprise Admin Dashboard**: Full-featured control center for staff management, application processing, and customer enquiries.
- **AI Assistant**: Personalized help desk powered by Google Gemini (Gemini 3 Flash).

---

## 💻 Database Management (MongoDB)

We provide a specialized script to initialize your database with sample records (Loans, Staff, Testimonials, and Enquiries) for testing.

### 1. Seeding Local MongoDB
Ensure your local MongoDB service is running, then execute:
```bash
npm run db:seed
```
This will clear existing data and insert fresh sample records using `mongodb://localhost:27017/any_loans`.

### 2. Seeding MongoDB Atlas (Server Cluster)
Update your `.env` file with your Atlas connection string, then run the same command. The script automatically detects the URI and populates the remote cluster.

---

## 💻 Local Development Setup

### 1. Prerequisites
- **Node.js**: Latest LTS version.
- **MongoDB**: Local installation or Atlas account.
- **Gemini API Key**: Obtain from [Google AI Studio](https://aistudio.google.com/).

### 2. Environment Configuration
Create a `.env` file in the root directory:
```env
# Core Configuration
PORT=5000
MONGODB_URI=mongodb://localhost:27017/any_loans
API_KEY=your_gemini_api_key_here

# Push Notifications (WebPush)
# Generate keys: npx web-push generate-vapid-keys
VAPID_PUBLIC_KEY=your_public_key
VAPID_PRIVATE_KEY=your_private_key

# Optional Integrations
GOOGLE_DRIVE_FOLDER_ID=your_folder_id
```

### 3. Quick Start
- **Windows**: Double-click `start.bat`.
- **macOS/Linux**: Run `sh start.sh`.

Once started, navigate to the **Admin** tab. 
- *Default Credentials*: `admin` / `admin123`
- *Note*: If `bypassAdminLogin` is enabled in `config.ts`, you will enter the dashboard automatically.

---

## 🛠️ Tech Stack
- **Frontend**: React 19, Tailwind CSS, Lucide React, Vite.
- **Backend**: Node.js, Express, Mongoose.
- **AI**: Google Gemini API (@google/genai).
- **PWA**: Service Workers & Manifest for cross-platform installation on Android, Windows, and iOS.

---

## 📖 Component Guide
- **EMICalculator.tsx**: Uses standard Indian formatting (Lakh/Crore) and provides a visual ratio bar for total interest.
- **ChatAssistant.tsx**: Uses Gemini 3 Flash with system instructions tuned for financial empathy and accuracy.
- **AdminDashboard.tsx**: Implements status lifecycles for both staff (Active/Suspended) and loans (Approved/Rejected).
- **Process.tsx**: Visualizes the 3-step funnel for users.

---

## 🔒 Security & Regulation
- **SSL Ready**: Designed to run over HTTPS for secure document handling.
- **RBI Compliance**: Visual tags and messaging built-in to reflect regulatory standards.
- **Data Privacy**: Document vaulting logic simulates secure Google Drive uploads with 256-bit encryption in mind.