
# Any Loans - Financial Support Platform

A high-performance, responsive financial services website designed for loan providers. Features a built-in AI Chat Assistant, a production-ready Express backend, and PWA (Progressive Web App) support.

## 🚀 Key Features
- **Centralized Config**: Edit `config.ts` for all branding, interest rates, and development toggles.
- **Loan Applications**: Secure submission with built-in validation for quick verification.
- **Enterprise Admin Dashboard**: Full control over staff, applications, and customer enquiries.
- **AI Assistant**: Personalized help desk powered by Google Gemini (Gemini 3 Flash).

---

## 💻 Database Management (MongoDB)

We provide a specialized script to initialize your database with sample data for testing.

### 1. Seeding Local MongoDB
Ensure your local MongoDB service is running, then execute:
```bash
# In your terminal
npm run db:seed
```
This will clear existing data and insert 1 sample record per collection using `mongodb://localhost:27017/any_loans`.

### 2. Seeding MongoDB Atlas (Server Cluster)
To load data into your remote production/staging cluster:
1. Update your `.env` file with your Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/any_loans?retryWrites=true&w=majority
   ```
2. Run the same command:
   ```bash
   npm run db:seed
   ```
The script automatically detects the Atlas URI and populates the remote cluster.

---

## 💻 Local Development Setup

### 1. Prerequisites
- **Node.js**: Latest LTS version.
- **MongoDB**: Local installation or Atlas account.
- **Gemini API Key**: From [Google AI Studio](https://aistudio.google.com/).

### 2. Environment Configuration
Create a `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/any_loans
API_KEY=your_gemini_api_key_here
PORT=5000
```

### 3. Quick Start
- **Windows**: Double-click `start.bat`.
- **macOS/Linux**: Run `sh start.sh`.

Once started, navigate to the **Admin** tab. 
- *Default Login*: `admin` / `admin123`

---

## 🛠️ Tech Stack
- **Frontend**: React 19, Tailwind CSS, Lucide React, Vite.
- **Backend**: Node.js, Express, Mongoose.
- **AI**: @google/genai (Gemini 3 Flash).
- **PWA**: Service Workers & Manifest for Android/Windows installation.
