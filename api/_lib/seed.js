// Default data. Inserted into MongoDB automatically the first time the site runs,
// and also used as a fallback if the database is temporarily unreachable.
const packages = [
  { id: 1, name: "Starter Social Plan", category: "Social Media", price: 150, featured: false,
    desc: "Ideal for local businesses getting started with AI content.",
    features: ["12 Custom AI Posts", "AI Page Optimization", "Basic Monthly Report"] },
  { id: 2, name: "Growth Meta Ads", category: "Paid Ads", price: 350, featured: true,
    desc: "Perfect for scaling e-commerce brands with targeted ads.",
    features: ["20 Posts + Reels", "AI Meta Ads Management", "Weekly Analytics"] },
  { id: 3, name: "TikTok Viral Engine", category: "Paid Ads", price: 280, featured: false,
    desc: "Short-form video scripts and AI audience targeting on TikTok.",
    features: ["15 Short Video Edits", "Trend Hook AI Analysis", "Conversion Tracking"] },
  { id: 4, name: "Content Pro Suite", category: "Social Media", price: 220, featured: false,
    desc: "Automated copywriting and multi-platform scheduling.",
    features: ["25 AI Captions & Graphics", "Hashtag Optimization", "Auto-Scheduling"] },
  { id: 5, name: "Enterprise Full Takeover", category: "Full Suite", price: 650, featured: true,
    desc: "Complete AI marketing automation for large brands.",
    features: ["Daily Content Creation", "Meta & TikTok AI Campaigns", "Dedicated Manager"] },
  { id: 6, name: "Local Lead Booster", category: "Full Suite", price: 190, featured: false,
    desc: "Drive local store footfall and verified booking leads.",
    features: ["Geo-Targeted AI Ads", "Google Business Sync", "Lead Form Automation"] }
];

const portfolio = [
  { id: 1, title: "Fashion Hub Store", category: "E-Commerce", result: "340% ROI on Meta Ads",
    img: "assets/images/case1.jpeg",
    desc: "Scaled an online clothing store sales using AI targeted Instagram video ads and audience targeting." },
  { id: 2, title: "Spice Grill Restaurant", category: "Local Business", result: "1,200+ Local Footfalls",
    img: "assets/images/case2.jpeg",
    desc: "Executed localized Facebook ad campaign driving weekend foot traffic and online table reservations." },
  { id: 3, title: "Urban Real Estate", category: "Lead Generation", result: "85 High-Quality Property Leads",
    img: "assets/images/case3.jpeg",
    desc: "Generated verified buyer leads for luxury apartments through interactive lead form ads." }
];

module.exports = { packages, portfolio };
