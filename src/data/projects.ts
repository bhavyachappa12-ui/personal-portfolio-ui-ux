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
  figmaUrl?: string;
  figmaLabel?: string;
  description: string;
  role: string;
  tools: string[];
  image: string;
  atAGlance: {
    screens: string;
    timeline: string;
    takeaway: string;
  };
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
    figmaUrl: "https://www.figma.com/proto/6KadhPN5QIhPCdZdJuec9U/E-Commerce-App?node-id=0-1&t=j7Md4PbvDoIeT2Yf-1",
    figmaLabel: "View Figma Prototype",
    description: "An e-commerce cosmetics and beauty shopping application designed in Figma featuring 16 connected mobile screens—from splash, sign-up, and OTP verification through flash sales, shade swatches, cart management, checkout, barcode confirmation, wishlist, and notifications.",
    role: "UI/UX Designer",
    tools: ["Figma", "Wireframing", "UI Design", "Prototyping"],
    image: "/assets/aistudio/Screenshot_2026-12-19_190622_57c21ea4.png",
    atAGlance: {
      screens: "16 Mobile Screens",
      timeline: "Concept Case Study",
      takeaway: "End-to-end cosmetics shopping flow from OTP sign-in to shade swatches, cart updates, and receipt barcodes."
    },
    caseStudy: {
      overview: "NYX is a beauty & cosmetics e-commerce mobile experience designed around the mantra 'Radiate Confidence. Your Beauty, Your way'. It features a complete 16-screen end-to-end interactive Figma flow spanning onboarding, authentication, shopping, checkout, and retention.",
      problem: "Cosmetic shoppers face friction when choosing shades online, tracking order states, and navigating cluttered checkout processes that obscure pricing and shade details.",
      userNeeds: "Users require secure OTP sign-in, quick shade swatching, clear order status tracking (To Pay, To Receive, To Review), instant search chips, wishlist management, and a seamless checkout.",
      research: "Mapped user journeys across top beauty apps, discovering that visual shade selectors and instant order confirmation barcodes increase user purchase confidence while clear discount filters speed up product discovery.",
      designGoals: "Create a warm, calm beauty shopping interface (#EFECE6 canvas with deep teal #0E7490 CTAs) featuring clear typographic hierarchy, interactive shade selectors, and transparent order tracking.",
      wireframes: "Structured 16 mobile screens in Figma covering Splash, Create Account, Sign In, Mobile & Apple OTP Verification, Login Success, Home Feed, Search, Flash Sale Listing, Product Detail, Cart (3-item & updated 2-item states), Checkout, Order Confirmation, Wishlist, and Notifications.",
      highFidelityDesign: "Designed high-fidelity mobile frames incorporating soft cream surfaces, deep teal buttons, product shade swatches for Swiss Beauty Pure Matte Lipstick, multi-payment badges (GPay, Visa, Mastercard, Apple Pay, PayPal), and clean receipt barcodes.",
      prototype: "Constructed an end-to-end interactive Figma prototype connecting onboarding, OTP validation error states, flash sale discount tabs, cart updates, checkout payments, and order confirmation.",
      challenges: "Connecting multi-screen interactive flows and alternate states (such as mobile vs. Apple OTP and updated cart item counts) seamlessly without overwhelming the user.",
      finalSolution: "A complete, warm-editorial cosmetics e-commerce mobile flow that transforms online beauty shopping into an intuitive, confident experience from login to post-order alerts.",
      learnings: "Strengthened expertise in Figma prototype flows, component consistency, form/OTP validation UX, e-commerce checkout ergonomics, and mobile design systems."
    }
  },
  {
    id: "finance-app",
    name: "Finance App",
    category: "Finance App / UI UX",
    status: "First Design",
    figmaUrl: "https://www.figma.com/design/7FtfeKKGu8feW0rmP8U3CO/Finance-App?node-id=0-1&m=dev",
    figmaLabel: "Open in Figma (Dev Mode)",
    description: "My very first UI/UX design project in Figma—a complete mobile banking and money transfer experience showcasing the full evolution from 4 grayscale low-fidelity wireframes to 4 polished electric-blue high-fidelity UI screens.",
    role: "UI/UX Designer",
    tools: ["Figma", "Wireframing", "UI Design", "Prototyping"],
    image: "/assets/aistudio/Screenshot_2026-12-19_193407_1aa39051.png",
    atAGlance: {
      screens: "8 Screens (4 Lo-Fi · 4 Hi-Fi)",
      timeline: "First UI/UX Design",
      takeaway: "Shows full growth from grayscale wireframes to a clear electric-blue money transfer flow."
    },
    caseStudy: {
      overview: "Finance App is my very first UI/UX design project in Figma—a clean money transfer and personal banking flow demonstrating the progression from 4 low-fidelity grayscale wireframes to 4 vibrant electric-blue high-fidelity mobile screens.",
      problem: "Traditional banking apps suffer from cluttered dashboards, confusing transfer procedures, and lack of visual feedback during money transactions.",
      userNeeds: "Users need an instantaneous view of their available balance (₹ 25,000.00), quick 1-tap actions (Scan QR, Transfer, Mobile Recharge), and clear receipt confirmation.",
      research: "Benchmarked digital wallet apps and mapped user money transfer steps. Discovered that 70% of user anxiety during transfers comes from ambiguous confirmation screens.",
      designGoals: "Create a 4-step user journey (Login → Dashboard → Transfer Money → Confirmation) progressing from monochromatic low-fidelity layouts to electric blue high-fidelity UI.",
      wireframes: "Drafted 4 real low-fidelity wireframes in Figma establishing structural layout: placeholder login fields, grayscale balance card (₹ 25,000.00), clean transfer form, and simple confirmation screen.",
      highFidelityDesign: "Crafted 4 high-fidelity screens featuring electric blue primary accents (#2563EB), custom bank icon, bottom tab navigation (Home, Transactions, Card, Profile), send-money visual header, and celebratory payment success confetti.",
      prototype: "Constructed interactive Figma prototype linking Login credentials, Dashboard quick actions, Transfer Money form, and Payment Successful receipt (₹ 1,000).",
      challenges: "Learning Figma fundamentals while transitioning gray wireframe placeholders into high-contrast, accessible UI elements with clear quick-action icons.",
      finalSolution: "An intuitive mobile finance experience that simplifies money transfers into a confident, beginner-friendly 4-screen flow.",
      learnings: "Built my core foundation in UI/UX design: wireframe-to-hi-fi translation, visual hierarchy, color contrast, and mobile payment confirmation feedback."
    }
  },
  {
    id: "email-template",
    name: "Email Template",
    category: "Email Marketing & Newsletter System",
    figmaUrl: "https://www.figma.com/design/qkst8czM4W0qa0sjgabrOT/Email-template?node-id=2-7&m=dev&t=1u2RNTagLeYze4MP-1",
    figmaLabel: "Open in Figma (Dev Mode)",
    description: "A clean, conversion-focused HTML newsletter email template designed in Figma featuring a high-contrast hero header, key highlights card, primary CTA, 3-column feature grid, and compliant footer block.",
    role: "UI/UX Designer",
    tools: ["Figma", "Email Design", "HTML/CSS", "Canva"],
    image: "/assets/aistudio/Screenshot_2026-12-19_194418_a409ab03.png",
    atAGlance: {
      screens: "1 Frame (6 Modular Blocks)",
      timeline: "Figma Auto-Layout Study",
      takeaway: "Scannable newsletter structure pairing a blue brand header, highlight callout, and single primary CTA."
    },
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
    atAGlance: {
      screens: "7 Live Views",
      timeline: "Completed & Deployed",
      takeaway: "Bilingual Telugu & English leasing portal making rural farm equipment access simpler and transparent."
    },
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
