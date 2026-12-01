import type { Route } from "next";
import {
  RiBatteryChargeLine,
  RiLeafLine,
  RiSunLine,
  RiFlashlightLine,
  RiHomeGearLine,
  RiGlobalLine,
  RiShieldCheckLine,
  RiSpeedUpLine,
  RiPlantLine,
  RiUserLine,
  RiBuildingLine,
  RiVideoLine,
  // RiFileTextLine,
  // RiDownloadLine,
  // RiBookOpenLine,
} from "react-icons/ri";

// Carousel Slides
export const carouselSlides = [
  {
    id: 1,
    title: "Build Your Charging Station.",
    titleEmphasis: "Manage It with VoltHub.",
    subtitle: "EV Charging & Station Management, Philippines",
    description:
      "From charger installation to everyday operations, VoltHub brings your station together in one app: payments, monitoring, support and monthly settlement.",
    image: "/HomeBanner/89.png",
    backgroundImage: "/HomeBanner/volthub-solar-carport-hero.jpg",
    mobileBackgroundImage: "/HomeBanner/volthub-solar-carport-hero.jpg",
    mobileBackgroundPosition: "center 65%",
    backgroundPosition: "center 65%",
    showimg: false,
    descriptionClassName: "w-full md:w-1/2 md:ml-auto md:max-w-2xl",
    buttonText: "Start Your Charging Project",
    buttonLink: "/contact",
    secondaryButtonText: "Explore the VoltHub App",
    secondaryButtonLink: "/app",
    gradient: "bg-gradient-to-br from-black/70 via-black/40 to-transparent",
    layout: "side-by-side" as const,
  },
  {
    id: 2,
    title: "Residential Energy Storage",
    subtitle: "Energy Independence Starts at Home",
    description:
      "Smart home battery systems help you store solar energy for round-the-clock power, protect against outages, and take a meaningful step toward energy independence.",
    image: "/HomeBanner/LVXC.png",
    backgroundImage: "/HomeBanner/install-showcase-ev-charger-20260726.jpg",
    mobileBackgroundImage: "/HomeBanner/install-showcase-ev-charger-20260726.jpg",
    showimg: false,
    imageClassName: "absolute bottom-0 right-0 h-full w-1/2 mb-[-170px]",
    descriptionClassName: "space-y-6 text-white z-[100]",
    buttonText: "Get Free Consultation",
    buttonLink: "/contact",
    gradient: "bg-gradient-to-br from-emerald-700/90 via-primary/70 to-transparent",
    layout: "side-by-side" as const,
  },
  {
    id: 3,
    title: "Manage Peak Demand with Confidence",
    subtitle: "Commercial Energy Storage for Resilient Operations",
    description:
      "VoltHub's commercial energy storage systems help you manage peak demand, protect critical operations from outages, and build a more resilient energy footprint. Talk to our team about a solution sized for your site.",
    image: "/HomeBanner/banner3product.png",
    backgroundImage: "/HomeBanner/banner3.png",
    mobileBackgroundImage: "/HomeBanner/banner3m.png",
    showimg: false,
    imageClassName: "absolute bottom-0 right-0 h-full w-1/2 mb-[-170px]",
    descriptionClassName: "space-y-6 text-white z-[100]",
    buttonText: "See Commercial Solutions",
    buttonLink: "/sectors/commercial",
    gradient: "bg-gradient-to-br from-accent/90 via-primary/70 to-transparent",
    layout: "side-by-side" as const,
  },
  {
    id: 4,
    title: "EV Charging Infrastructure",
    subtitle: "Future-Ready Mobility Solutions",
    description:
      "Build comprehensive EV charging networks with ultra-fast 50-150kW DC chargers. Future-proof your business with smart grid integration and reliable, enterprise-grade infrastructure.",
    image:
      "https://readdy.ai/api/search-image?query=electric%20vehicle%20charging%20station%20network%2C%20modern%20EV%20charging%20infrastructure%2C%20smart%20grid%20technology%2C%20sustainable%20transportation%2C%20clean%20mobility%20future&width=1920&height=1080&seq=hero004&orientation=landscape",
    backgroundImage: "/HomeBanner/solar-installation-rooftop-20260414.jpg",
    mobileBackgroundImage: "/HomeBanner/solar-installation-rooftop-20260414.jpg",
    showimg: false,
    imageClassName: "absolute bottom-0 right-0 h-full w-1/2 mb-[-170px]",
    descriptionClassName: "space-y-6 text-white z-[100]",
    buttonText: "Explore EV Solutions",
    buttonLink: "/services/ev-charging",
    gradient: "bg-gradient-to-br from-secondary/80 via-primary/70 to-transparent",
    layout: "side-by-side" as const,
  },
  // {
  //   id: 5,
  //   title: "Container Energy Solutions",
  //   subtitle: "Modular Power Systems",
  //   description:
  //     "Portable and scalable containerized energy storage systems. Perfect for remote locations, emergency backup, and temporary power needs with rapid deployment capabilities.",
  //   image: "/HomeBanner/container.png",
  //   backgroundImage: "/HomeBanner/container.png",
  //   showimg: false,
  //   imageClassName: "absolute bottom-0 right-0 h-full w-1/2",
  //   descriptionClassName: "space-y-6 text-white z-[100]",
  //   buttonText: "Learn More",
  //   buttonLink: "/products?category=container",
  //   gradient: "bg-gradient-to-br from-blue-800/90 via-primary/70 to-transparent",
  //   layout: "side-by-side" as const,
  // },
];

// Features
export const features = [
  {
    icon: RiShieldCheckLine,
    title: "Enterprise-Grade Reliability",
    description: "Built with industrial standards for maximum uptime and durability",
  },
  {
    icon: RiGlobalLine,
    title: "National Deployment",
    description: "Proven solutions deployed across the Philippines",
  },
  {
    icon: RiPlantLine,
    title: "Sustainable Impact",
    description: "Measurable reduction in carbon footprint from day one",
  },
];

// Stats
export const stats = [
  { label: "MW Installed", value: "500+", icon: RiSunLine },
  { label: "CO₂ Tons Reduced", value: "15K", icon: RiLeafLine },
  { label: "Lives Impacted", value: "100K+", icon: RiGlobalLine },
];

// Product Showcases
export const productShowcases = [
  {
    badge: "High-Turnover Commercial Hubs",
    badgeColor: "text-amber-300",
    title: "60kW - 120kW Dual-Gun Revenue Generation",
    titleParts: [
      { text: "60kW - 120kW", color: "text-green-600" },
      { text: "Dual-Gun Revenue Generation", color: "text-lime-600" },
    ],
    description:
      "Premium dual-gun DC fast charger for fleets and public sites. Charge two vehicles simultaneously or deliver full power to one. Increase revenue and customer satisfaction with flexible power sharing modes.",
    image: "/home/card1.png",
    imageAlt: "DC EV Charger Dual Gun 60kW/120kW at commercial charging site",
    imageHasCopy: false,
    features: [
      { icon: RiBatteryChargeLine, text: "Dual-Gun Design", color: "text-emerald-700" },
      { icon: RiHomeGearLine, text: "Flexible Power Sharing", color: "text-primary" },
      { icon: RiFlashlightLine, text: "Smart Grid Integration", color: "text-accent" },
    ],
    ctas: [
      { text: "View Dual-Gun EV Charger Products", href: "/products/ev-dc-dd" as Route, variant: "primary" as const },
      { text: "Get Free Quote", href: "/contact" as Route, variant: "secondary" as const },
    ],
    trustIndicators: [
      { icon: RiBatteryChargeLine, text: "Dual Charging", color: "text-emerald-700" },
      { icon: RiShieldCheckLine, text: "Certified Quality", color: "text-primary" },
      { icon: RiSpeedUpLine, text: "Fast Setup", color: "text-accent" },
    ],
    imagePosition: "left" as const,
    gradientColors: { from: "from-emerald-600/20", to: "to-primary/20" },
    bgGradient: "bg-gradient-to-br from-white via-gray-50 to-white",
  },
  {
    badge: "Expressway & Fleet Infrastructure",
    badgeColor: "text-amber-300",
    title: "Ultra-Fast Flagship Network Solutions",
    titleParts: [
      { text: "Ultra-Fast Flagship", color: "text-green-600" },
      { text: "Network Solutions", color: "text-lime-600" },
    ],
    description:
      "Ultra-high power DC fast charging solution for commercial sites and fleet depots. Charge heavy-duty vehicles in minutes, not hours. Future-proof your infrastructure with industry-leading power output.",
    image: "/home/card2.png",
    imageAlt: "DC EV Charger 480kW at solar canopy charging hub",
    imageHasCopy: false,
    features: [
      { icon: RiFlashlightLine, text: "480kW Ultra-High Power", color: "text-accent" },
      { icon: RiSpeedUpLine, text: "Rapid Charging", color: "text-primary" },
      { icon: RiHomeGearLine, text: "Smart Management", color: "text-green-600" },
    ],
    ctas: [
      { text: "Explore DC EV Charger Products", href: "/products/ev-dc-fd" as Route, variant: "primary" as const },
      { text: "Request Demo", href: "/contact" as Route, variant: "secondary" as const },
    ],
    trustIndicators: [
      { icon: RiFlashlightLine, text: "High Power Output", color: "text-accent" },
      { icon: RiBatteryChargeLine, text: "Fast Charging", color: "text-primary" },
      { icon: RiPlantLine, text: "Carbon Neutral", color: "text-green-600" },
    ],
    imagePosition: "left" as const,
    gradientColors: { from: "from-accent/20", to: "to-primary/20" },
    bgGradient: "bg-gradient-to-br from-gray-50 via-white to-gray-50",
  },
  {
    badge: "Scalable Workplace & Amenity Sites",
    badgeColor: "text-amber-300",
    title: "Smart OCPP Integrated Micro-Grids",
    titleParts: [
      { text: "Smart OCPP Integrated", color: "text-green-600" },
      { text: "Micro-Grids", color: "text-lime-600" },
    ],
    description:
      "High-performance AC EV charging system perfect for home use. Charge your EV overnight while you sleep. Smart scheduling optimizes charging during off-peak hours to maximize savings.",
    image: "/home/card3.png",
    imageAlt: "AC EV Charger 7kW wall-mounted units in parking garage",
    imageHasCopy: false,
    features: [
      { icon: RiBatteryChargeLine, text: "7kW Charging Power", color: "text-primary" },
      { icon: RiSunLine, text: "Smart Monitoring", color: "text-accent" },
      { icon: RiShieldCheckLine, text: "Safe & Certified", color: "text-green-600" },
    ],
    ctas: [
      { text: "View AC Home Charger", href: "/products/ev-ac-ws-cdz-21kw" as Route, variant: "primary" as const },
      { text: "Get Free Quote", href: "/contact" as Route, variant: "secondary" as const },
    ],
    trustIndicators: [
      { icon: RiShieldCheckLine, text: "Certified & Safe", color: "text-green-600" },
      { icon: RiGlobalLine, text: "Global Support", color: "text-primary" },
      { icon: RiLeafLine, text: "Eco-Friendly", color: "text-accent" },
    ],
    imagePosition: "left" as const,
    gradientColors: { from: "from-primary/20", to: "to-accent/20" },
    bgGradient: "bg-gradient-to-br from-white via-gray-50 to-white",
  },
  {
    badge: "Retail & Destination Ecosystems",
    badgeColor: "text-amber-300",
    title: "160kW Smart Grid Retail Deployment",
    titleParts: [
      { text: "160kW Smart Grid", color: "text-green-600" },
      { text: "Retail Deployment", color: "text-lime-600" },
    ],
    description:
      "High-power dual-gun DC fast charger for premium charging hubs and expressway service areas. Maximize revenue with dual charging capability. Future-proof design supports next-generation EVs.",
    image: "/home/card4.png",
    imageAlt: "DC EV Charger 160kW commercial grade dual gun",
    coverPosition: "center 40%",
    imageHasCopy: false,
    features: [
      { icon: RiFlashlightLine, text: "160kW/240kW Power", color: "text-secondary" },
      { icon: RiGlobalLine, text: "Commercial Grade", color: "text-primary" },
      { icon: RiSpeedUpLine, text: "Future-Proof Design", color: "text-accent" },
    ],
    ctas: [
      { text: "View Commercial EV Charger Products", href: "/products/ev-ac-ws-cdz-21kw" as Route, variant: "primary" as const },
      { text: "Get Free Consultation", href: "/contact" as Route, variant: "secondary" as const },
    ],
    trustIndicators: [
      { icon: RiFlashlightLine, text: "High Capacity", color: "text-secondary" },
      { icon: RiShieldCheckLine, text: "Reliable & Safe", color: "text-primary" },
      { icon: RiGlobalLine, text: "24/7 Support", color: "text-accent" },
    ],
    imagePosition: "left" as const,
    gradientColors: { from: "from-secondary/20", to: "to-primary/20" },
    bgGradient: "bg-transparent",
  },
];

// How It Works Steps
export const howItWorksSteps = [
  {
    step: "01",
    title: "Consultation",
    description: "Free assessment of your energy needs and site evaluation",
    icon: RiUserLine,
    color: "from-primary to-accent",
  },
  {
    step: "02",
    title: "Design & Planning",
    description: "Custom solution design tailored to your specific requirements",
    icon: RiHomeGearLine,
    color: "from-accent to-primary",
  },
  {
    step: "03",
    title: "Installation",
    description: "Professional installation by certified technicians",
    icon: RiFlashlightLine,
    color: "from-primary to-emerald-600",
  },
  {
    step: "04",
    title: "Support & Monitoring",
    description: "Ongoing support and smart monitoring for optimal performance",
    icon: RiShieldCheckLine,
    color: "from-emerald-600 to-primary",
  },
];

// User Segments
export const userSegments = [
  {
    title: "For Homeowners",
    description:
      "Take charge of your home's energy. Store solar power for round-the-clock use, protect your household from outages, and move toward energy independence.",
    icon: RiUserLine,
    features: ["Energy Independence", "Outage Protection", "Solar Self-Consumption", "24/7 Support"],
    cta: "Schedule a Consultation",
    link: "/contact" as Route,
    color: "from-primary to-accent",
  },
  {
    title: "For Businesses",
    description: "Strengthen your operations with commercial energy storage and EV charging. Protect critical operations from outages while advancing your sustainability goals.",
    icon: RiBuildingLine,
    features: ["Peak Demand Management", "Operational Resilience", "24/7 Support", "Scalable Solutions"],
    cta: "Request a Quote",
    link: "/contact" as Route,
    color: "from-accent to-primary",
  },
  {
    title: "For Developers",
    description: "Large-scale energy infrastructure for residential and commercial developments. Bulk pricing available with custom solutions and fast deployment.",
    icon: RiGlobalLine,
    features: ["Bulk Pricing", "Custom Solutions", "Project Management", "Fast Deployment"],
    cta: "Contact Sales Team",
    link: "/contact" as Route,
    color: "from-primary to-emerald-600",
  },
];

// Testimonials
export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    location: "Metro Manila, Philippines",
    rating: 5,
    text: "VoltHub's residential battery system has made a meaningful difference in our energy use. The installation was seamless and the support team is excellent.",
    image: "👩",
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    location: "Taguig City, Philippines",
    rating: 5,
    text: "Our commercial solar installation exceeded expectations. The VoltHub team delivered on time and the system has been running smoothly.",
    image: "👨",
  },
  {
    name: "Emma Rodriguez",
    role: "Property Developer",
    location: "Pasig, Philippines",
    rating: 5,
    text: "VoltHub provided a complete energy solution for our new development. Professional service from start to finish. Highly recommended!",
    image: "👩",
  },
];

// Trust Badges
export const trustBadges = [
  { name: "Quality-Assured Workmanship", icon: RiShieldCheckLine },
  { name: "Philippine-Based Support", icon: RiLeafLine },
  { name: "Certified Equipment", icon: RiShieldCheckLine },
  { name: "Philippines Nationwide", icon: RiGlobalLine },
];

// Video Items
export const videoItems = [
  { title: "Customer Success Stories", icon: RiUserLine },
  { title: "Product Demonstrations", icon: RiVideoLine },
  { title: "Installation Process", icon: RiHomeGearLine },
];

// Resources
export const resources = [
  {
    slug: "the-billion-peso-ev-charging-opportunity-in-the-philippines",
    seoTitle: "EV Charging: The Philippines' Next Billion-Peso Industry",
    title: "The Next Billion-Peso Industry in the Philippines Is Not Coming — It Has Already Started",
    description:
      "And early investors are positioning themselves now. Discover why the EV charging industry in the Philippines is the next major infrastructure opportunity — and how VoltHub helps you build recurring-income assets ahead of mass-market adoption.",
    type: "Industry Insights",
    image: "/Blog/blogtitle.png",
    imageAlt: "VoltHub investment opportunity — EV charging and renewable energy infrastructure in the Philippines",
  },
  {
    slug: "ev-charging-trends-philippines-2025",
    seoTitle: "EV Charging Trends 2025: What Philippine Businesses Should Know",
    title: "The 2025 EV Charging Landscape: Why Smart Infrastructure is the Next Big Business Opportunity",
    description:
      "Discover the top EV charging trends defining 2025 and why smart infrastructure is essential for forward-thinking businesses.",
    type: "Industry Insights",
    image: "/Blog/blog1.png",
    imageAlt: "The 2025 EV Charging Landscape - Smart Infrastructure Business Opportunity",
  },
  {
    slug: "ev-charging-infrastructure-future-of-transportation",
    title: "EV Charging Infrastructure: Future of Transportation",
    description: "Explore how EV charging networks are shaping the future of sustainable mobility.",
    type: "Article",
    image: "/Blog/blogT1.png",
    imageAlt: "EV Charging Infrastructure: Future of Transportation",
  },
  {
    slug: "smart-grid-integration-powering-the-future",
    seoTitle: "How Smart Grid Technology Powers Your Home",
    title: "Upgrade Your Energy: How Smart Grid Technology Powers the Future",
    description: "Discover how smart grid technology transforms your home into an intelligent energy ecosystem. Learn about two-way energy flow, automated savings, and future-proof solutions.",
    type: "Article",
    image: "/Blog/blog4T.png",
    imageAlt: "Smart Grid Technology - Energy Storage and Solar Integration",
  },
  {
    slug: "commercial-energy-solutions-business-guide",
    seoTitle: "Managing Peak Demand with Commercial Energy Storage",
    title: "Managing Peak Demand: How VoltHub Energy Storage Strengthens Your Business",
    description: "Learn how commercial energy storage systems help businesses manage peak demand, improve operational resilience, and protect critical operations from costly outages.",
    type: "Guide",
    image: "/Blog/blog5T.png",
    imageAlt: "Commercial energy solutions - Peak demand management and cost savings",
  },
  {
    slug: "ev-charger-cost-installation-philippines",
    seoTitle: "EV Charger Installation Cost Philippines (2026 Guide)",
    title: "How Much Does EV Charger Installation Cost in the Philippines?",
    description:
      "A source-backed guide to home EV charger installation costs in the Philippines, including VoltHub equipment prices, installation estimates, monthly charging costs, and quote requirements.",
    type: "Guide",
    image: "/Blog/ev-charger-install-guide.webp",
    imageAlt: "VoltHub electrician installing a home EV charger on a garage wall",
    faqs: [
      {
        question: "How much does a 7kW home EV charger cost in the Philippines, installed?",
        answer:
          "Based on VoltHub's official price schedule dated July 9, 2026, a Sparks 7kW residential charger starts at ₱21,375 VAT-inclusive, with an estimated ₱25,000 standard 15-meter installation, for an indicative total of ₱46,375. Other listed 7kW configurations reach about ₱65,375 before panel upgrades, civil work, longer cable runs, logistics, or other site-specific extras.",
      },
      {
        question: "Should I buy a 7kW, 11kW, or 21/22kW home charger?",
        answer:
          "Match the charger to your EV's AC charging limit and the supply available at the property. A 7kW charger is the usual starting point for a single-phase home supply. The 21kW and 22kW labels describe the same general three-phase high-power class, but the exact rated output depends on the product; confirm the charger's nameplate, your vehicle's limit, and the site's capacity before buying.",
      },
      {
        question: "How much will home EV charging add to my electric bill?",
        answer:
          "As a rough estimate, driving 1,000 km a month at 15 kWh/100km with 90% charging efficiency draws about 167 kWh from the grid. At ₱12–₱18 per kWh that's roughly ₱2,000–₱3,000 a month, or about ₱2–₱3 per kilometer. Use your own electricity rate and vehicle's actual consumption for a precise number.",
      },
      {
        question: "What should a home charger installation quote include?",
        answer:
          "Ask your supplier to break the quote into equipment, installation labor and materials, any extra cabling, electrical panel upgrades if needed, and other on-site costs — each as a separate line. Also confirm how many meters of cable the 'standard installation' covers and the per-meter rate beyond that.",
      },
    ],
  },
  {
    slug: "ev-charging-cost-philippines-home-vs-public",
    seoTitle: "EV Charging Cost Philippines: Home vs Public (2026)",
    title: "How Much Does It Cost to Charge an EV in the Philippines?",
    description:
      "A source-backed comparison of home, public AC, and public DC EV charging costs in the Philippines using September 2026 Meralco rates and DOE national averages.",
    type: "Guide",
    image: "/Blog/ev-charger-charging-in-progress.webp",
    imageAlt: "Electric vehicle charging in progress at a VoltHub charger in the Philippines",
    faqs: [
      {
        question: "How much does it cost to charge an EV at home in the Philippines?",
        answer:
          "Using Meralco's September 2026 overall rate of ₱14.7424 per kWh for a typical household and assuming 90% charging efficiency, adding 60 kWh to an EV battery costs about ₱983. Your actual cost depends on your electricity provider, bill tier, vehicle consumption, and charging losses.",
      },
      {
        question: "How much does public EV charging cost in the Philippines?",
        answer:
          "The Department of Energy reported national average charging rates of ₱24.03 per kWh for public AC charging and ₱30.15 per kWh for DC fast charging as of March 31, 2026. At those averages and 90% efficiency, adding 60 kWh costs about ₱1,602 on public AC or ₱2,010 on public DC.",
      },
      {
        question: "How much will charging an EV add to my monthly Meralco bill?",
        answer:
          "For 1,000 km per month, an EV using 15 kWh per 100 km draws about 167 kWh from the wall at 90% efficiency. At the September 2026 Meralco reference rate, that is approximately ₱2,457 per month, before any effect from your household's consumption tier.",
      },
      {
        question: "Is home EV charging cheaper than public charging in the Philippines?",
        answer:
          "Usually yes. In this guide's September 2026 comparison, the reference cost is about ₱2.46 per km at home, ₱4.01 per km on public AC, and ₱5.03 per km on public DC for an EV consuming 15 kWh per 100 km at 90% charging efficiency.",
      },
    ],
  },
  {
    slug: "home-ev-charger-meralco-upgrade-permit-philippines",
    seoTitle: "Home EV Charger Permit & Meralco Upgrade Philippines",
    title: "Do You Need a Meralco Upgrade or Permit for a Home EV Charger?",
    description:
      "A Philippine guide to electrical capacity, Meralco service upgrades, LGU permits, condo approvals, and documents to prepare before installing a home EV charger.",
    type: "Guide",
    image: "/Blog/ev-charger-install-guide.webp",
    imageAlt: "Electrician assessing a home electrical panel before installing an EV charger in the Philippines",
    faqs: [
      {
        question: "Do I need to tell Meralco before installing a home EV charger?",
        answer:
          "Not in every case. If the charger can be installed safely within the property's existing service capacity, a Meralco service modification may not be needed. If the project increases the service load or changes the meter or service entrance, follow Meralco's Modify Service process. A qualified installer should assess the site first.",
      },
      {
        question: "Does a 7kW home EV charger require a service upgrade?",
        answer:
          "It depends on the property. A 7kW charger at 230 volts draws roughly 30 to 32 amperes, but that figure alone does not determine whether an upgrade is needed. An electrician must check the main service rating, panel capacity, existing household loads, cable route, grounding, and required protection.",
      },
      {
        question: "Do I need an LGU electrical permit for a home EV charger?",
        answer:
          "Requirements depend on the work performed and the local government unit. New or altered wiring, panel work, or service changes may require an electrical permit, inspection, or Certificate of Inspection. Confirm the exact requirements with the local building official before work begins.",
      },
      {
        question: "Can I install an EV charger in a condominium parking space?",
        answer:
          "Usually only after written approval from the condominium or building administration. Expect the property to review the charger location, cable route through common areas, electrical capacity, metering and billing method, fire-safety provisions, contractor credentials, and work schedule.",
      },
    ],
  },
  {
    slug: "ev-charger-suppliers-philippines",
    seoTitle: "EV Charging Companies Philippines: Verified 2026 List",
    title: "EV Charging Companies and Charger Suppliers in the Philippines",
    description:
      "A source-backed 2026 directory of EV charger suppliers, installers, and charging-network operators in the Philippines, with services, equipment, and DOE verification guidance.",
    type: "Guide",
    image: "/Blog/ev-charger-charging-in-progress.webp",
    imageAlt: "EV charger supplied, installed, and operated in the Philippines",
    faqs: [
      {
        question: "What are the EV charging companies in the Philippines?",
        answer:
          "EV charging companies in the Philippines include VoltHub, ACMobility, CITA EV Charger, EVOxCharge, InterCharge, Solarius EV Charging, and Supernova. Their roles differ: some sell charger hardware, some install and maintain chargers, and some operate public charging networks or apps. VoltHub is DOE-accredited as a Supplier, Service provider, and Operator, and also builds solar carports with EV chargers.",
      },
      {
        question: "Who supplies EV chargers in the Philippines?",
        answer:
          "Philippine EV charger suppliers and providers include VoltHub, ACMobility, CITA EV Charger, EVOxCharge, InterCharge, Solarius EV Charging, and Supernova. They do not all provide the same service: some primarily sell hardware, while others install chargers, operate public networks, or provide charging apps. Verify the current scope and DOE accreditation before choosing a provider.",
      },
      {
        question: "Is VoltHub a DOE-accredited EV charger supplier?",
        answer:
          "Yes. The DOE EV Industry Portal lists VoltHub Electronic Power Generation Services Corporation under Accreditation No. DOE-EUMB-ANA-20260210003 at National Accreditation Level for EVCS Provider - Supplier, Service, and Operator. The accreditation is valid through June 7, 2029.",
      },
      {
        question: "What is the difference between an EVCS supplier, service provider, and operator?",
        answer:
          "DOE defines a Supplier as an entity that sells EV charging stations or components, a Service provider as an entity paid to construct, install, manage data or payments, or maintain EVCS, and an Operator as an entity that collects fees from EV users for use of charging facilities.",
      },
      {
        question: "How do I verify an EV charger provider in the Philippines?",
        answer:
          "Search the provider's complete legal company name or accreditation number on the official DOE EV Industry Portal. Confirm the accreditation category, level, validity date, office details, and whether the provider's actual quotation matches the work it is accredited and qualified to perform.",
      },
      {
        question: "What should I compare before choosing an EV charger supplier?",
        answer:
          "Compare vehicle and connector compatibility, AC or DC power, site assessment, electrical design, permits and utility coordination, installation scope, OCPP or app support, warranty, preventive maintenance, response times, itemized pricing, and the supplier's DOE accreditation category.",
      },
    ],
  },
  {
    slug: "best-ev-charging-apps-philippines",
    seoTitle: "Best EV Charging Apps Philippines: 2026 Comparison",
    title: "Best EV Charging Apps in the Philippines",
    description:
      "Compare VoltHub, Evro, Solarius, EVOxCharge, Supernova, PlugShare, and the DOE map for finding stations, checking connectors, starting sessions, and paying in the Philippines.",
    type: "Guide",
    image: "/Blog/ev-charger-charging-in-progress.webp",
    imageAlt: "EV driver using a charging station app in the Philippines",
    faqs: [
      {
        question: "What are the main EV charging apps in the Philippines?",
        answer:
          "Common EV charging apps and maps used in the Philippines include VoltHub, Evro, Solarius EV Charging, xCharge+ by EVOxCharge, Supernova EV Charger, PlugShare, and the DOE EVCS location portal. Each covers a different network or purpose, so drivers may need more than one app.",
      },
      {
        question: "What can the VoltHub EV charging app do?",
        answer:
          "The VoltHub app displays Philippine EV charging stations recorded by the DOE. At VoltHub-connected stations, drivers can check live information, start by QR code or RFID, monitor charging, pay, and review charging history.",
      },
      {
        question: "Does one app show every EV charging station in the Philippines?",
        answer:
          "The VoltHub app displays charging stations recorded in the DOE EV Industry Portal, including third-party locations. However, no app can control every network: live status, session start, and payment in VoltHub are limited to stations connected to the VoltHub platform.",
      },
      {
        question: "Can I charge with VoltHub without downloading the app?",
        answer:
          "Yes. At supported VoltHub-connected stations, drivers can use VoltHub's H5 browser-based charging flow without installing the iOS or Android app. Available functions and payment methods depend on the station configuration.",
      },
      {
        question: "Can VoltHub connect an EV charger from another supplier?",
        answer:
          "Yes. If an existing charger supports OCPP, VoltHub can assess it for connection to the VoltHub app and operator platform. Final onboarding requires compatibility testing of the OCPP version, endpoint, security settings, meter values, remote commands, and firmware behavior.",
      },
      {
        question: "Which EV charging app should a station owner use?",
        answer:
          "Choose a platform based on charger compatibility, OCPP integration, payments, pricing controls, live monitoring, fault alerts, reporting, driver support, settlement terms, and contract fees. VoltHub offers app-only onboarding for compatible existing OCPP chargers as well as charger-plus-app operation plans.",
      },
    ],
  },
  {
    slug: "best-home-ev-charger-brand-philippines",
    seoTitle: "Best Home EV Charger Brand in the Philippines (2026)",
    title: "Which Home EV Charger Brand Is Best in the Philippines?",
    description:
      "Comparing VoltHub Sparks, Tesla Wall Connector, Schneider EVlink Home and OEM-bundled chargers on equipment price, installation, and what to confirm before you buy.",
    type: "Guide",
    image: "/Blog/ev-charger-charging-in-progress.webp",
    imageAlt: "VoltHub home EV charger actively charging an electric vehicle",
    faqs: [
      {
        question: "How much is VoltHub's cheapest 7kW home EV charger?",
        answer:
          "Per VoltHub's official price list dated July 9, 2026, the Sparks 7kW residential no-screen unit (model WS-CDZ-7kW RSL) has an equipment retail price of ₱21,375, VAT-inclusive.",
      },
      {
        question: "How much does a VoltHub 7kW home charger cost installed?",
        answer:
          "The no-screen residential unit is ₱21,375 in equipment plus an estimated ₱25,000 for the standard 15-meter installation listed in the price sheet, for about ₱46,375 total. The screen version comes to about ₱48,625. Your final price depends on a site assessment and written quote.",
      },
      {
        question: "Does VoltHub's charger price include installation?",
        answer:
          "No. The equipment retail price is listed separately from installation. When you request a quote, ask for the equipment price, the standard installation estimate, and the combined total as separate line items.",
      },
      {
        question: "How do I get an accurate quote for my home?",
        answer:
          "Contact VoltHub's EV charging service with your city, your vehicle's brand, model and year, and the approximate distance from your parking spot to your electrical panel. Ask for the exact compatible model, the tax-inclusive equipment price, an itemized installation quote, and the local warranty terms.",
      },
    ],
  },
  {
    slug: "how-to-start-ev-charging-station-business-philippines",
    seoTitle: "How to Start an EV Charging Station Business in the Philippines",
    title: "How to Start an EV Charging Station Business in the Philippines (2026 Guide)",
    description:
      "Step-by-step guide to starting an EV charging station business in the Philippines: site and power requirements, AC vs DC, DOE and EVIDA rules, real margins, 3–6 month payback and solar carports.",
    type: "Guide",
    image: "/HomeBanner/volthub-solar-carport-hero.jpg",
    imageAlt: "VoltHub solar carport with EV chargers in the Philippines",
    faqs: [
      {
        question: "How do I start an EV charging station business in the Philippines?",
        answer:
          "Start with a site that already has a reliable electricity supply and enough parking or traffic, choose AC or DC chargers based on how long drivers stay, have a DOE-accredited EVCS provider design and install the station, secure the LGU electrical permit or Certificate of Inspection, and connect the chargers to an app and payment platform. With VoltHub, the site owner's minimum requirement is the basic electrical supply; VoltHub supplies the chargers and the platform and helps you run the station.",
      },
      {
        question: "How much can an EV charging station earn in the Philippines?",
        answer:
          "Earnings depend on the margin per kWh and how much energy is sold. At VoltHub partner sites, electricity typically costs about ₱15–20 per kWh and charging is priced at about ₱28–35 per kWh, a gross margin of roughly ₱8–20 per kWh before platform and transaction fees.",
      },
      {
        question: "How long is the payback period for an EV charging station in the Philippines?",
        answer:
          "At VoltHub partner sites with good utilization, AC charging stations have typically paid back in about 4–6 months and DC fast-charging stations in about 3–5 months. Payback at your site depends on charger cost, installation and electrical work, daily usage, electricity rate and your charging price, so ask for a site-specific estimate.",
      },
      {
        question: "Do I need DOE accreditation to run an EV charging station?",
        answer:
          "Under the EVIDA (RA 11697) and DOE Department Circular DC2023-05-0011, entities that supply, install, maintain or operate charging stations for a fee are accredited as EVCS Providers, and commercial charging stations are registered with the DOE. Partnering with an accredited provider such as VoltHub (Accreditation No. DOE-EUMB-ANA-20260210003, Supplier, Service and Operator) covers the accredited scope of the work it performs.",
      },
      {
        question: "Is a solar carport worth adding to an EV charging station?",
        answer:
          "A solar carport adds covered parking and generates electricity on site. VoltHub estimates that one solar carport system can cut a charging station's electricity cost by around 30%, which raises the margin on every kWh sold.",
      },
      {
        question: "How much does VoltHub charge to help run a charging station?",
        answer:
          "VoltHub's platform fee is ₱2,500 per station per month. It covers listing the station in the VoltHub driver app, driver payments, charger monitoring, the revenue dashboard and monthly settlement.",
      },
    ],
  },
];

// Helper function to get resource by slug
export function getResourceBySlug(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}

// FAQs
export const faqs = [
  {
    question: "Can VoltHub run my charging station for me?",
    answer:
      "Yes. Our charging operation service lists your station in the VoltHub app, handles payments, monitoring and driver support, and settles revenue to you monthly. Plans start at ₱1,500 per station per month, or connect an OCPP charger you already own.",
  },
  {
    question: "How long does installation take?",
    answer:
      "A 7 kW home EV charger is installed in one visit, usually 3 to 5 hours. Residential solar takes 1 to 3 days on site plus Meralco net metering processing. Commercial charging or solar projects take 1 to 4 weeks depending on scale.",
  },
  {
    question: "Do you offer financing or payment plans?",
    answer:
      "Yes. Residential solar and chargers can be paid in installments through partner banks and credit cards. Commercial sites can choose the Charger + App plan with no upfront charger cost, where VoltHub earns from charging revenue instead.",
  },
  {
    question: "Is there a government incentive for solar or EV charging in the Philippines?",
    answer:
      "Solar owners can export excess power to Meralco under the Net Metering program (RA 9513) and receive bill credits. EV chargers and EVs enjoy import duty and tax incentives under the EVIDA law (RA 11697). VoltHub handles the net metering paperwork.",
  },
  {
    question: "What maintenance is required?",
    answer:
      "Solar panels need cleaning two to four times a year; inverters and batteries are monitored remotely. Chargers on the VoltHub platform are monitored 24/7 and we dispatch a technician when a fault is detected.",
  },
  {
    question: "Can I expand my system later?",
    answer:
      "Yes. Solar arrays, batteries and charger counts are designed to scale. Operation plans are per station, so adding chargers is a matter of adding stations.",
  },
];

// Project Cases
export const projectCases = [
  {
    id: "1",
    title: "Solar Street Light Installation",
    location: "Philippines",
    image: "/aboutimages/solarstreetlight.jpg",
    imageAlt: "Solar street light installation project in Philippines",
    size: "medium" as const,
  },
  {
    id: "2",
    title: "Solar Panel Workshop",
    location: "Philippines",
    image: "/aboutimages/solarpanelsworkshop.jpg",
    imageAlt: "Solar panels workshop installation",
    size: "small" as const,
  },
  {
    id: "3",
    title: "Solar Street Light with CCTV",
    location: "Philippines",
    image: "/aboutimages/solarstreetlightwithcctv.jpg",
    imageAlt: "Solar street light with CCTV integration",
    size: "small" as const,
  },
  {
    id: "4",
    title: "Commercial Solar Installation",
    location: "Philippines",
    image: "/aboutimages/solarpanels.jpg",
    imageAlt: "Commercial solar panel installation",
    size: "large" as const,
  },
  {
    id: "5",
    title: "EV Charging Station",
    location: "Philippines",
    image: "/aboutimages/ev-charging.jpg",
    imageAlt: "EV charging station installation",
    size: "small" as const,
  },
  {
    id: "6",
    title: "Solar Traffic Light System",
    location: "Philippines",
    image: "/aboutimages/solartrafficlight.jpg",
    imageAlt: "Solar-powered traffic light system",
    size: "small" as const,
  },
  {
    id: "7",
    title: "Energy Storage System",
    location: "Philippines",
    image: "/aboutimages/storagesystem.jpg",
    imageAlt: "Energy storage system installation",
    size: "medium" as const,
  },
  {
    id: "8",
    title: "Industrial Solar Installation",
    location: "Philippines",
    image: "/aboutimages/factory.jpg",
    imageAlt: "Industrial solar installation at factory",
    size: "small" as const,
  },
  {
    id: "9",
    title: "Residential Solar Panels",
    location: "Philippines",
    image: "/aboutimages/solarpanels2.jpg",
    imageAlt: "Residential solar panel installation",
    size: "small" as const,
  },
  {
    id: "10",
    title: "Street Lighting Project",
    location: "Philippines",
    image: "/aboutimages/streetlight.jpg",
    imageAlt: "Street lighting project installation",
    size: "small" as const,
  },
  {
    id: "11",
    title: "Large Scale Storage Systems",
    location: "Philippines",
    image: "/aboutimages/storagesystems.jpg",
    imageAlt: "Large scale energy storage systems",
    size: "medium" as const,
  },
  {
    id: "12",
    title: "Street View Installation",
    location: "Philippines",
    image: "/aboutimages/streetview.jpg",
    imageAlt: "Street view solar installation",
    size: "small" as const,
  },
  {
    id: "13",
    title: "Workshop Solar Setup",
    location: "Philippines",
    image: "/aboutimages/workshop.jpg",
    imageAlt: "Workshop solar panel setup",
    size: "small" as const,
  },
  {
    id: "14",
    title: "Unbuilt Solar Panels",
    location: "Philippines",
    image: "/aboutimages/unbuildedsolarpanels.jpg",
    imageAlt: "Solar panels ready for installation",
    size: "small" as const,
  },
  {
    id: "15",
    title: "EV Charging Infrastructure",
    location: "Philippines",
    image: "/Sector/evcharging.jpeg",
    imageAlt: "EV charging infrastructure project",
    size: "medium" as const,
  },
  {
    id: "16",
    title: "Solar Background Project",
    location: "Philippines",
    image: "/Sector/solarbg1.jpg",
    imageAlt: "Large scale solar project",
    size: "large" as const,
  },
];

// Article Showcases — simple article layout with real installation photos & implementation details
export interface ArticleShowcase {
  badge: string;
  title: string;
  titleHighlight: { text: string; color: string };
  description: string;
  /** Real installation / project photo */
  image: string;
  imageAlt: string;
  /** Override object-fit — defaults to "cover" */
  imageFit?: "cover" | "contain";
  /** Override image container classes — defaults to "md:w-150" */
  imageClassName?: string;
  /** How we implement / what the service includes */
  implementationSteps: { step: string; detail: string }[];
  ctaText: string;
  ctaLink: Route;
}

export const articleShowcases: ArticleShowcase[] = [
  {
    badge: "Commercial EV Infrastructure",
    title: "How We Build Reliable, Revenue-Grade EV Infrastructure for Your Business",
    titleHighlight: { text: "", color: "text-green-600" },
    description:
      "We design, install, and commission high-throughput dual-gun DC fast chargers for commercial hubs, fleet depots, and public charging networks. Each deployment is backed by real-time monitoring and on-site acceptance testing to ensure revenue-grade uptime from day one. Our dual-gun units let you charge two vehicles simultaneously or deliver full power to a single bay, maximising both throughput and flexibility. From the initial walkthrough to the final handover, every step is executed by certified local engineers who understand Philippine grid conditions and site constraints.",
    image: "/Article/article_1.jpg",
    imageAlt: "VoltHub EV DC fast charger installed at a commercial charging site in the Philippines",
    implementationSteps: [
      {
        step: "Site Survey & Load Study",
        detail: "Our engineers conduct a full electrical load assessment and spatial survey to size the charger and plan cable routing before any equipment ships. We also check your existing transformer capacity and recommend upgrades if needed, so you never face surprises at commissioning.",
      },
      {
        step: "Civil Works & Trenching",
        detail: "We handle concrete pads, cable trenches, and mounting pedestals — all coordinated with your facilities team to minimise disruption to daily operations. Every civil package is pre-approved with engineering drawings before a single shovel hits the ground.",
      },
      {
        step: "Installation & Commissioning",
        detail: "Certified technicians install the unit, terminate power and data cabling, then run a full acceptance test protocol including OCPP backend registration and load-bank verification. We do not leave site until both guns deliver rated power under real-world test conditions.",
      },
      {
        step: "Handover & Training",
        detail: "Your operations team receives a comprehensive half-day training session covering daily health checks, the remote monitoring dashboard, common fault diagnosis, and our escalation paths. A laminated quick-reference card stays on site for your shift staff.",
      },
    ],
    ctaText: "Get a Quote for DC Fast Charging",
    ctaLink: "/contact" as Route,
  },
  {
    badge: "Smart App Integration",
    title: "Smart App Integration: Your Complete EV Franchise ",
    titleHighlight: { text: "Control Center", color: "text-green-600" },
    description:
      "We don't just deliver premium hardware — we hand you the keys to a fully integrated digital ecosystem. Every smart charging unit links seamlessly with our local mobile application and powerful backend cloud architecture. Whether you are running a single private station at home, offering charging as an amenity for your retail business, or launching a massive multi-location commercial franchise, you retain absolute control over how your infrastructure operates and earns.",
    image: "/Article/article_2.png",
    imageAlt: "VoltHub smart app integration — complete EV franchise control center dashboard",
    imageFit: "contain",
    imageClassName: "md:w-200",
    implementationSteps: [
      {
        step: "The Driver Experience: Smooth App Control",
        detail: "",
      },
      {
        step: "The Admin Dashboard: Remote 24/7 Monitoring",
        detail: "",
      },
      {
        step: "Smart Franchise Tools: Dynamic Revenue Creation",
        detail: "",
      },
      {
        step: "Future-Proof Efficiency: Load Management & Compliance",
        detail: "",
      },
    ],
    ctaText: "Explore the Smart App Platform",
    ctaLink: "/contact" as Route,
  },
  {
    badge: "Solar & Energy Storage",
    title: "Eliminate Soaring Power Bills with Hybrid and Off-Grid ",
    titleHighlight: { text: "Solar Infrastructure", color: "text-green-600" },
    description:
      "Relying entirely on the traditional electrical grid leaves your property or business vulnerable to rising power rates and unexpected blackouts. Our custom-engineered Solar PV and Smart Battery Storage setups are built to give you absolute energy autonomy. From residential roofs and commercial office hubs to entirely self-sustaining, off-grid agricultural farms, we design robust power systems tailored to your unique energy demands and spatial layout.",
    image: "/aboutimages/solarpanels.jpg",
    imageAlt: "VoltHub hybrid and off-grid solar infrastructure installation in the Philippines",
    implementationSteps: [
      {
        step: "Residential Homes: Smart Hybrid Savings",
        detail: "Protect your household budget from fluctuating electricity tariffs. Our residential hybrid solar configurations power your daily appliances directly from the sun while seamlessly shifting to high-capacity battery storage during peak evening hours or sudden grid outages. Save up to 80% on your monthly power bills while ensuring continuous peace of mind for your family.",
      },
      {
        step: "Commercial Hubs: Peak-Demand Management",
        detail: "For commercial buildings and retail spaces, energy overhead is a massive operating expense. Our large-scale commercial solar setups are engineered to drastically shave down peak-demand charges. By integrating smart energy management software, your facility automatically coordinates when to draw power from the panels, your stored batteries, or the municipal grid to lock in the lowest possible rates.",
      },
      {
        step: "Off-Grid Farms & Rural Projects: Uninterrupted Productivity",
        detail: "Agriculture and remote rural facilities cannot afford downtime from weak or non-existent grid infrastructure. Our rugged off-grid and hybrid agricultural solar setups reliably pump water, power irrigation systems, run processing equipment, and maintain cold storage without relying on costly diesel generators. Achieve true energy self-sufficiency right where your operations need it most.",
      },
      {
        step: "Advanced Battery Storage: Power When You Need It",
        detail: "Solar panels are only half the equation. Every installation is backed by scalable lithium battery banks and intelligent smart-grid controllers. Instead of letting excess daytime energy go to waste, our systems efficiently capture and store every single kilowatt, allowing you to use your clean, free solar power 24 hours a day, rain or shine.",
      },
    ],
    ctaText: "Calculate Your Solar Energy ROI →",
    ctaLink: "/tools/roi-calculator" as Route,
  },
];
