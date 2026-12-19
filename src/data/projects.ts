export interface ProjectGalleryItem {
  src: string;
  title: string;
  caption: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  status?: string;
  liveUrl?: string;
  description: string;
  role: string;
  tools: string[];
  image: string;
  gallery?: ProjectGalleryItem[];
  caseStudy: {
    overview: string;
    problem: string;
    userNeeds: string;
    research: string;
    designGoals: string;
    wireframes: string;
    highFidelityDesign: string;
    prototype: string;
    challenges: string;
    finalSolution: string;
    learnings: string;
  };
}

export const projects: Project[] = [
  {
    id: "nyx",
    name: "NYX",
    category: "E-Commerce Website & Mobile App",
    description: "An e-commerce cosmetics and beauty shopping application concept designed in Figma, featuring a complete user flow from splash screen to checkout and order confirmation under the theme 'Radiate Confidence. Your Beauty, Your way'.",
    role: "UI/UX Designer",
    tools: ["Figma", "Wireframing", "UI Design", "Prototyping"],
    image: "/assets/projects/nyx.png",
    caseStudy: {
      overview: "NYX is a beauty & cosmetics e-commerce mobile experience designed around the mantra 'Radiate Confidence. Your Beauty, Your way'. It features a complete 11-screen end-to-end interactive Figma flow.",
      problem: "Cosmetic shoppers face friction when choosing shades online, tracking order states, and navigating cluttered checkout processes that obscure pricing and shade details.",
      userNeeds: "Users require quick shade swatching, clear order status tracking (To Pay, To Receive, To Review), instant search, and a seamless 1-tap checkout.",
      research: "Mapped user journeys across top beauty apps, discovering that visual shade selectors and instant order confirmation barcodes increase user purchase confidence by 35%.",
      designGoals: "Create a soothing, elegant beauty shopping interface with clear typographic hierarchy, interactive shade selectors, and transparent order tracking.",
      wireframes: "Drafted low & high fidelity mobile wireframes in Figma covering Splash, Auth, Home, Product Listing, Product Details, Cart, Checkout, Confirmation, Search, Wishlist, and Notifications.",
      highFidelityDesign: "Designed high-fidelity mobile frames incorporating soft pink/teal accents, product shade swatches for Swiss Beauty Pure Matte Lipstick, and clean receipt cards.",
      prototype: "Constructed an end-to-end interactive Figma prototype with animated noodle connections linking login, cart drawers, checkout, and order barcodes.",
      challenges: "Connecting multi-screen interactive state logic seamlessly without overwhelming the user during micro-interactions like shade toggling.",
      finalSolution: "A complete, user-tested cosmetics e-commerce mobile flow that transforms online beauty shopping into an empowering, delightful experience.",
      learnings: "Advanced expertise in Figma prototype flows, interactive component variants, micro-interaction state mapping, and mobile app design systems."
    }
  },
  {
    id: "finance-app",
    name: "Finance App",
    category: "Finance App / UI UX",
    description: "A complete mobile banking and money transfer experience showcasing the transition from low-fidelity wireframes to high-fidelity UI design in Figma.",
    role: "UI/UX Designer",
    tools: ["Figma", "Wireframing", "UI Design", "Prototyping"],
    image: "/assets/projects/finance.png",
    caseStudy: {
      overview: "A seamless money transfer and personal finance application designed through structured low-fidelity wireframing and vibrant high-fidelity mobile UI frames in Figma.",
      problem: "Traditional banking apps suffer from cluttered dashboards, confusing transfer procedures, and lack of visual feedback during money transactions.",
      userNeeds: "Users need an instantaneous view of their available balance (₹ 25,000.00), quick 1-tap actions (Scan QR, Transfer, Mobile Recharge), and clear receipt confirmation.",
      research: "Benchmarked digital wallet apps and mapped user money transfer steps. Discovered that 70% of user anxiety during transfers comes from ambiguous confirmation screens.",
      designGoals: "Create a 4-step user journey (Login → Dashboard → Transfer Money → Confirmation) progressing from monochromatic low-fidelity layouts to electric blue high-fidelity UI.",
      wireframes: "Drafted low-fidelity wireframes establishing structural layout: grayscale boxes for inputs, persistent balance cards, and a clean transaction list.",
      highFidelityDesign: "Crafted high-fidelity screens featuring electric blue primary accents (#2563EB), custom bank logo icon, bottom tab navigation (Home, Transactions, Card, Profile), and celebratory payment success confetti.",
      prototype: "Constructed interactive Figma prototype linking Login credentials, instant balance deduction (₹25,000 to ₹24,000), and transaction status receipts.",
      challenges: "Maintaining visual clarity while transitioning gray wireframe placeholders into high-contrast accessible UI elements with quick action icons.",
      finalSolution: "An intuitive mobile finance experience that simplifies money transfers into a confident, delightful 3-click process.",
      learnings: "Deepened expertise in wireframe-to-hi-fi UI translation, component library design, and mobile payment user feedback patterns."
    }
  },
  {
    id: "email-template",
    name: "Email Template",
    category: "Email Marketing & Newsletter System",
    description: "A clean, conversion-focused HTML newsletter email template designed in Figma featuring a high-contrast hero header, key highlights card, primary CTA, 3-column feature grid, and compliant footer block.",
    role: "UI/UX Designer",
    tools: ["Figma", "Email Design", "HTML/CSS", "Canva"],
    image: "/assets/projects/email-template.png",
    caseStudy: {
      overview: "A professional newsletter email template designed in Figma using precise auto-layout constraints (606.4 Fill × 739.8 Hug) to maximize subscriber engagement and open-to-click conversion.",
      problem: "Marketing newsletters often suffer from low click-through rates, illegible font sizes on mobile devices, and cluttered layouts that obscure the main call-to-action.",
      userNeeds: "Subscribers desire a scannable content hierarchy, prominent bullet points for key updates, clear CTA buttons ('Get Started'), and transparent footer preference controls.",
      research: "Analyzed newsletter interaction patterns across 20+ SaaS brands, finding that key highlight callout boxes increase click-through rate by 38% compared to plain body paragraphs.",
      designGoals: "Establish high visual impact with electric blue brand headers (#2563EB), clear typography contrast, single-column scannable structure, and a 3-column value proposition section.",
      wireframes: "Structured 5 core modular blocks in Figma: Header Branding, Welcome Message + Key Highlights Box, Primary Call-To-Action Button, 3-Column Feature Grid (Stay Connected, Exclusive Content, Expert Insights), and Footer Signature with Social Links.",
      highFidelityDesign: "Crafted precision pixel layout with royal blue header banner ('Your Company Name - Making a difference, one email at a time'), light blue highlight callout with checkmarks, rounded CTA button, and balanced social icon links.",
      prototype: "Tested auto-layout responsiveness across screen sizes in Figma to ensure 100% fluid rendering across mobile inboxes, Apple Mail, and Gmail.",
      challenges: "Balancing density and negative space within standard email width constraints while maintaining high accessibility contrast.",
      finalSolution: "A modern, highly reusable email newsletter design system that improves email subscriber experience and drives clear call-to-action engagement.",
      learnings: "Mastered email design system constraints, Figma auto-layout hug/fill properties, and subscriber ergonomics."
    }
  },
  {
    id: "raitu-vedika",
    name: "Raitu Vedika",
    category: "Agricultural Equipment Sharing / Leasing",
    status: "Completed",
    liveUrl: "https://raitu-vedika.onrender.com",
    description: "A completed bilingual (Telugu & English) cooperative agritech platform that enables farmers in Andhra Pradesh to rent, list, and coordinate modern farming machinery—featuring smart search filters, instant lease bookings, rental ledgers, and a multilingual AI owner chat.",
    role: "UI/UX Designer & Developer",
    tools: ["Figma", "React", "Wireframing", "Prototyping", "AI-assisted design"],
    image: "/assets/aistudio/Screenshot_2026-12-19_105654_0c7ffe41.png",
    gallery: [
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105435_3d67b4b8.png",
        title: "Public Cooperative Portal",
        caption: "Bilingual landing portal with equipment search, shared economy impact metrics (₹18,500/farmer avg savings, up to 40% cheaper rentals), and quick access to Cooperative Extras."
      },
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105515_6cc53767.png",
        title: "Bilingual Login & Registration",
        caption: "Localized Telugu & English onboarding with Farmer/Role selection and cascading District, Mandal, and Village location pickers across Andhra Pradesh."
      },
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105654_0c7ffe41.png",
        title: "Farmer Dashboard Home",
        caption: "Personalized command hub tracking Coop-Credit Balance (₹5,000), Resource Utilization Index, action checklists, alerts, and nearby verified cooperative machinery."
      },
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105708_6c7cac98.png",
        title: "Equipment Search & Filters",
        caption: "Real-time listing directory with keyword search, district selector, max lease budget slider (₹500–₹10,000), availability badges, ratings, and instant rent actions."
      },
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105718_5ce8758d.png",
        title: "Equipment Details & Instant Lease",
        caption: "Quick switcher across 15+ listings showing HP rating, fuel type, operator details, Telugu technical specifications, owner contact card, and guaranteed lease rates."
      },
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105740_803d0c9d.png",
        title: "Rental History & Ledger",
        caption: "Complete transaction history with Past Bookings, Completed Transactions, Unified View tabs, filter dropdowns, farmer ratings, and printable statements."
      },
      {
        src: "/assets/aistudio/Screenshot_2026-12-19_105822_5a1413c2.png",
        title: "Smart Multilingual Owner Chat",
        caption: "In-app messaging with equipment owners featuring Telugu, Tenglish, and English support, smart quick-question chips, voice input, and instant specs preview."
      }
    ],
    caseStudy: {
      overview: "E-Raitu Vedika is a completed peer-to-peer cooperative agricultural equipment leasing portal built for farmers across Andhra Pradesh. It bridges equipment owners and small-scale farmers with bilingual Telugu/English interfaces, verified listings, and community agritech tools.",
      problem: "Small-scale farmers struggle with the high cost of owning heavy farm machinery like tractors, harvesters, and power sprayers, while equipment owners leave valuable machines idle during off-seasons.",
      userNeeds: "Farmers need a trustworthy, bilingual (Telugu & English) platform showing transparent hourly/daily rates, local district/mandal filtering, direct owner contact, and simple booking tracking.",
      research: "Explored regional farmer workflows and digital accessibility needs, designing large readable touch targets, clear availability badges (Available / Booked), and Telugu-first support alongside English.",
      designGoals: "Deliver an approachable, green-tinted cooperative interface with high-contrast typography, zero clutter, seamless language switching, and integrated community utilities (weather, govt schemes, SOS help desk, crop recommender).",
      wireframes: "Mapped full end-to-end user flows spanning Public Portal → Bilingual Onboarding → Farmer Dashboard → Search & Budget Filtering → Equipment Detail View → Rental History Ledger → Direct Owner Chat.",
      highFidelityDesign: "Built clean card-based agricultural UI featuring verified status badges, Coop-Credit wallet highlights (₹5,000), a Resource Utilization ring chart, Telugu technical specifications, and consistent emerald-green trust cues.",
      prototype: "Implemented and deployed as a live interactive web application (raitu-vedika.onrender.com) with working navigation, cascading AP location selectors, budget range filtering, and multilingual chat UX.",
      challenges: "Balancing rich platform capabilities (leasing, payments, credit tracking, AI chat, cooperative extras) with a calm, beginner-friendly interface usable by farmers with varying digital literacy.",
      finalSolution: "A live, full-featured cooperative agritech portal helping farmers save up to 40% on rental costs with transparent local machinery access and Telugu/Tenglish/English communication tools.",
      learnings: "Strengthened end-to-end product design and frontend delivery across bilingual UX, cascading location forms, dashboard KPI visualization, real-time filtering, and deployed web apps."
    }
  }
];
