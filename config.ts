
export const SITE_CONFIG = {
  brandName: "Sahara Loans",
  tagline: "Your Support System",
  location: "Serving Across India",
  regulation: "Regulated by RBI",
  customerCount: "6.5M+",
  
  // HOSTING DETAILS: 
  // If your server is on the same domain, keep this as is.
  // If your server is on a different subdomain, use: "https://api.yourdomain.com"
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
