# Financial Support Platform (PWA & Node.js)

A high-performance, responsive financial services website designed for loan providers. Features a built-in AI Chat Assistant, a production-ready Express backend, and PWA (Progressive Web App) support for installation on Android and Windows.

## 🚀 Quick Start & Customization

All branding and financial data are centralized in `config.ts`. You do not need to touch the UI code to change your business details.

### 1. Customize Branding & Rates
Open `config.ts` to update:
- **`brandName`**: Your business name (e.g., "Sahara Loans").
- **`tagline`**: Your slogan shown under the logo.
- **`loans`**: An array where you can update **Interest Rates** and descriptions for Personal, Home, Business loans, etc.
- **`apiBaseUrl`**: Set this to your production API URL (e.g., `https://api.yourdomain.com`) or leave it empty if the backend is on the same domain.

### 2. Database Integration
This app uses MongoDB. For production, it is recommended to use a **MongoDB Atlas Cluster**.
- Create a cluster at [mongodb.com](https://www.mongodb.com/).
- Obtain your connection string: `mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname`.

## 🌐 Hostinger Deployment Guide

To host this application on Hostinger's Node.js hosting:

### Backend Setup (Server)
1. **Upload Files**: Upload the project files to your Hostinger domain directory.
2. **Node.js Dashboard**: Go to the Node.js section in your Hostinger Panel.
3. **Environment Variables**:
   - Add `MONGODB_URI`: Paste your MongoDB Cluster string here.
   - Add `PORT`: Usually handled by Hostinger, but can be set manually if required (default is 5000).
   - Add `API_KEY`: Your Google Gemini API Key for the AI Chat Assistant.
4. **Install & Run**: Run `npm install` and start the application (Hostinger typically uses `npm start` or points to `server.ts`/`index.js`).

### Frontend Setup (Web)
- Ensure the `apiBaseUrl` in `config.ts` points to your active server.
- The site is PWA-ready. Users visiting on mobile will see an "Add to Home Screen" prompt to install the app.

## 🛠️ Tech Stack
- **Frontend**: React 19, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: MongoDB (via Mongoose).
- **AI**: Google Gemini API (@google/genai).
- **PWA**: Service Workers & Manifest.json.

## 📝 Important Notes
- **Security**: Never hardcode your API keys or Database strings in the files. Always use the Hostinger Environment Variables dashboard.
- **SSL**: Hostinger provides SSL. The server code is already configured with `app.set('trust proxy', 1)` to handle secure requests correctly.
