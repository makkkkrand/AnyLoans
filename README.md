# Financial Support Platform (PWA & Node.js)

A high-performance, responsive financial services website designed for loan providers. Features a built-in AI Chat Assistant, a production-ready Express backend, and PWA (Progressive Web App) support for installation on Android and Windows.

## 🚀 Key Features
- **Centralized Config**: Edit `config.ts` for all branding and interest rates.
- **Loan Applications**: Users can submit detailed applications (Name, Age, Salary, PAN, Aadhar).
- **Admin Dashboard**: View all loan requests and customer enquiries in one centralized view.
- **AI Assistant**: Personalized help desk powered by Google Gemini.

## 🚀 Quick Start & Customization

### 1. Customize Branding & Rates
Open `config.ts` to update:
- **`brandName`**: Your business name.
- **`loans`**: Update **Interest Rates** and descriptions.

### 2. Database Integration
This app uses MongoDB. Set your `MONGODB_URI` environment variable.

## 🌐 Hostinger Deployment Guide
1. **Node.js Dashboard**: Set Environment Variables:
   - `MONGODB_URI`: Your Cluster string.
   - `API_KEY`: Your Google Gemini API Key.
2. **Accessing Admin**: Click the 'Admin' tab in the navigation bar to see the dashboard.

## 🛠️ Tech Stack
- **Frontend**: React 19, Tailwind CSS.
- **Backend**: Node.js, Express, Mongoose.
- **AI**: Google Gemini API.
