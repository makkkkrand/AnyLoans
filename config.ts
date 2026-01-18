
export const SITE_CONFIG = {
  brandName: "Any Loans",
  tagline: "Your Support System",
  location: "Serving Across India",
  regulation: "Regulated by RBI",
  customerCount: "6.5M+",
  
  // DEVELOPMENT SETTINGS
  devMode: true, // Enables fallback hardcoded checks if API/DB is down
  bypassAdminLogin: true, // Skips the login screen entirely in development

  // GOOGLE DRIVE INTEGRATION
  // Folder ID where applicant documents will be stored
  googleDrive: {
    folderId: 'YOUR_GOOGLE_DRIVE_FOLDER_ID_HERE',
    enabled: true // Toggle this to true once credentials are set in .env
  },

  // HOSTING DETAILS
  apiBaseUrl: window.location.hostname === 'localhost' ? 'http://localhost:5000' : '',

  // Customize your interest rates and descriptions here
  loans: [
    { 
      id: "personal",
      title: "Personal Loan", 
      rate: "Starting 10.5%", 
      desc: "Unsecured loans for your personal milestones.",
      category: "Personal"
    },
    { 
      id: "home",
      title: "Home Loan", 
      rate: "Starting 8.5%", 
      desc: "Turning your dream home into reality.",
      category: "Home"
    },
    { 
      id: "business",
      title: "Business Loan", 
      rate: "Starting 12.0%", 
      desc: "Fueling your entrepreneurial growth.",
      category: "Business"
    },
    { 
      id: "education",
      title: "Education Loan", 
      rate: "Starting 9.0%", 
      desc: "Investing in your bright future.",
      category: "Education"
    },
    { 
      id: "auto",
      title: "Auto Loan", 
      rate: "Starting 7.5%", 
      desc: "Drive home your favorite vehicle today.",
      category: "Auto"
    },
    { 
      id: "medical",
      title: "Medical Loan", 
      rate: "Starting 10.0%", 
      desc: "Support when health takes priority.",
      category: "Medical"
    }
  ]
};
