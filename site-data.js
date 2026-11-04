/* =========================================================================
   5H13 SITE DATA
   -------------------------------------------------------------------------
   This is the ONLY file you need to edit to add, remove, or change
   products, prices, partner stores, sponsors and contact links.

   HOW TO ADD A NEW PRODUCT
   1. Copy one whole product block below — from its opening {  to its  },
   2. Paste it inside the products list, where you want it to appear.
   3. Change the text. Keep the quotes "" and the comma at the end.
   4. Put its pictures in the assets folder (see PREVIEW below).
   5. Change the ?v= number in index.html (see the note there) and upload.

   GROUP (which heading the card appears under):
     "documents"  → Documents & career
     "business"   → Sell & run your business
     "apps"       → Mobile & learning apps
   (The headings themselves are in the GROUPS list just below.)

   PREVIEW (the picture on the card):
     poster: a still image — a screenshot works. JPG, PNG or WebP,
             about 600–800 px wide.
     video:  a short MP4 that plays when someone taps ▶ — a phone screen
             recording is perfect. Keep it about 10–20 seconds.
     gif:    still works if you only have a GIF (heavier for visitors).
     Leave any of them "" if you don't have it. With nothing at all, the
     card shows a plain branded placeholder.

   SIZE (optional):
     size: "wide"  → card is twice as wide (desktop only)
     size: "full"  → card spans the whole row (desktop only)

   STATUS (the coloured badge):
     "free"     → green  "Free"
     "promo"    → green  "Free (Promo)"
     "premium"  → gold   "Premium"
     "new"      → blue   "New"
     "soon"     → grey   "Coming soon"   (card shows no button)

   TIPS
   - Text must stay inside "double quotes".
   - Every block ends with a comma },  — a missing comma breaks the page.
   - To hide something without deleting it, put // at the start of each line.
   ========================================================================= */

window.SITE_DATA = {

  /* ---------------------------------------------------------------------
     GROUPS — the headings products are sorted under, in this order.
     navLabel is the short name shown in the top menu.
     --------------------------------------------------------------------- */
  groups: [
    { id: "documents", navLabel: "Documents", title: "Documents & career",       description: "Quotations, resumes and more — ready to print or send." },
    { id: "business",  navLabel: "Business",  title: "Sell & run your business", description: "Your online shop, product photos and full business management." },
    { id: "apps",      navLabel: "Apps",      title: "Mobile & learning apps",   description: "Handy apps for your phone and for building money skills." }
  ],

  /* ---------------------------------------------------------------------
     PRODUCTS
     cardPrice   → short price shown on the card ("" to hide)
     price/priceNote → shown in the Pricing list
     showInHero  → adds a button at the top of the page (keep it to 2)
     --------------------------------------------------------------------- */
  products: [
    {
      name: "5H13 Quotation Maker",
      group: "documents",
      description: "Create clean, professional quotations in minutes. 100% free for everyone.",
      url: "https://5h13.github.io/QMaker/",
      poster: "assets/quotation.webp",
      video: "assets/quotation.mp4",
      gif: "",
      status: "free",
      category: "Business tools",
      cardPrice: "Free",
      price: "Free",
      priceNote: "",
      showInHero: true,                 // first hero product becomes the main blue button
      showInPricing: true,
      buttonText: "Open Quotation Maker"
    },
    {
      name: "5H13 CV Maker",
      group: "documents",
      description: "Build a professional resume with free and Pro layouts. Pro is unlocked for free during the promo (regular price ₱60 / $1, one-time).",
      url: "https://5h13.github.io/CVmaker/",
      poster: "assets/cvmaker.webp",
      video: "assets/cvmaker.mp4",
      gif: "",
      status: "promo",
      category: "Career tools",
      cardPrice: "Free (promo)",
      price: "Free",
      priceNote: "Promo — regularly ₱60 / $1 one-time",
      showInHero: false,
      showInPricing: true,
      buttonText: "Open CV Maker"
    },
    {
      name: "More business documents",
      group: "documents",
      description: "Job sheets, service reports, and portfolios are on the way.",
      url: "",
      poster: "",
      video: "",
      gif: "",
      status: "soon",
      category: "Business tools",
      cardPrice: "",
      price: "",
      priceNote: "",
      showInHero: false,
      showInPricing: false,
      buttonText: ""
    },
    {
      name: "5H13 Shops",
      group: "business",
      size: "wide",
      description: "Your own online shop, under your own name. One link to share on Facebook, Messenger and Viber — buyers message you to order. No commission.",
      url: "https://5h13shops.vercel.app/",
      poster: "assets/shops.webp",
      video: "assets/shops.mp4",
      gif: "",
      status: "new",
      category: "Online store builder",
      cardPrice: "Free · paid plans from ₱149/mo",
      price: "Free · ₱149 · ₱299 · ₱499+ /mo",
      priceNote: "Monthly plans · free for up to 30 products/listings",
      showInHero: true,
      showInPricing: true,
      buttonText: "Open Your Shop"
    },
    {
      name: "5H13 Studio",
      group: "business",
      description: "Create square (1080×1080) product photos for online stores with background removal, plain-background colour removal, per-store logo overlays, box-label OCR, 5H13 brand stamps and backdrops, plus PNG export and sharing.",
      url: "https://5h13.github.io/studio/",
      poster: "assets/studio.webp",
      video: "assets/studio.mp4",
      gif: "",
      status: "new",
      category: "Product photo tools",
      cardPrice: "Free",
      price: "Free",
      priceNote: "Installable web app",
      showInHero: false,
      showInPricing: true,
      buttonText: "Open 5H13 Studio"
    },
    {
      name: "5H13 Business Suite (ERP)",
      group: "business",
      size: "full",
      description: "Complete enterprise management system: Purchase Orders (P.O.), Delivery Receipts (DR), Inventory & Stock Management, Multi-branch operations, and Custom Modules.",
      url: "https://m.me/5h13Biz",      // opens a Messenger chat with the 5H13 page
      poster: "assets/suite.webp",
      video: "assets/suite.mp4",
      gif: "",
      status: "premium",
      category: "Enterprise ERP",
      cardPrice: "By quotation",
      price: "By Quotation",
      priceNote: "Custom setup tailored to your business scale",
      showInHero: false,
      showInPricing: true,
      featured: true,                   // highlighted in the Pricing list
      buttonText: "Request a Quote",
      pricingButtonText: "Request a Quote"
    },
    {
      name: "Pera by 5H13",
      group: "apps",
      description: "Financial health, simplified. A money-learning app for kids, teens and adults. Works offline, with no accounts, pop-ups, tracking or ad networks. Your data stays on your phone.",
      url: "https://5h13-pera.vercel.app/",
      poster: "assets/pera.webp",
      video: "assets/pera.mp4",
      gif: "",
      status: "new",
      category: "Money learning",
      cardPrice: "",
      price: "",
      priceNote: "",
      showInHero: false,
      showInPricing: false,             // set to true once you decide Pera's price
      buttonText: "Open Pera"
    },
    {
      name: "5H13 QR Scanner App",
      group: "apps",
      description: "Scan QR codes fast with your phone camera. Android app: after downloading, open the file and allow \"Install unknown apps\" when your phone asks. Not available for iPhone.",
      url: "https://github.com/5h13/home/releases/download/QR-v1.0/5h13-qr-scanner.apk",
      poster: "assets/qr.webp",
      video: "assets/qr.mp4",
      gif: "",
      status: "free",
      category: "Mobile app · Android",
      cardPrice: "Free",
      price: "Free",
      priceNote: "Android app download",
      showInHero: false,
      showInPricing: true,
      buttonText: "Download for Android"
    },
  ],

  /* ---------------------------------------------------------------------
     PARTNER STORES — the "Our partner stores" section near the bottom.
     logo: file inside the assets folder (leave "" for no logo).
     --------------------------------------------------------------------- */
  partners: [
    {
      name: "Ishabella HVACR Supplies",
      description: "HVACR parts, tools and supplies for technicians and businesses.",
      url: "https://www.facebook.com/ishabella2021",
      logo: "assets/ishabella-logo.png",
      buttonText: "Visit on Facebook"
    },
    {
      name: "Aton Aire Trading Corporation",
      description: "Air-conditioning and refrigeration trading for homes and businesses.",
      url: "https://www.facebook.com/aton.aire",
      logo: "assets/atonaire-logo.png",
      buttonText: "Visit on Facebook"
    },
    {
      name: "Pili-Aire Aircon & Refrigeration Parts Trading",
      description: "Car aircon parts, air-conditioning and refrigeration parts trading.",
      url: "https://www.facebook.com/Pili.Aire",
      logo: "assets/piliaire-logo.png",
      buttonText: "Visit on Facebook"
    },
  ],

  /* ---------------------------------------------------------------------
     LAZADA STORE — shown inside "Our partner stores". show: false hides it.
     --------------------------------------------------------------------- */
  store: {
    show: true,
    title: "PiliAire HVACR Trading on Lazada",
    description: "Browse HVACR parts, tools, and vehicle air-conditioning components.",
    logo: "assets/piliaire-logo.png",
    storeUrl: "https://www.lazada.com.ph/shop/piliaire-hvacr-trading/",
    buttonText: "Visit PiliAire on Lazada",
    items: [
      { name: "Mitsubishi Xpander Evaporator", price: "₱2,200.00", url: "https://www.lazada.com.ph/products/pdp-i4339237918-s24342801694.html" },
      { name: "Motor Assembly",                price: "₱3,999.00", url: "https://www.lazada.com.ph/products/pdp-i4718438991-s27291936746.html" },
      { name: "Infrared Thermometer",          price: "₱1,700.00", url: "https://www.lazada.com.ph/products/pdp-i4307418388-s24182888257.html" },
      { name: "Front Evaporator",              price: "₱2,100.00", url: "https://www.lazada.com.ph/products/pdp-i2523770957-s11642871034.html" },
    ]
  },

  /* ---------------------------------------------------------------------
     SPONSORED — for paid sponsors from outside 5H13. The section stays
     hidden while this list is empty. Copy the example block to add one.
     image: optional picture in the assets folder.
     --------------------------------------------------------------------- */
  showSponsored: true,
  sponsored: [
    /* --- EXAMPLE: remove the  /*  and  *\/  around this block to publish ---
    {
      name: "Sponsor name",
      description: "One or two sentences about the sponsor.",
      url: "https://sponsor-link-here/",
      image: "",
      buttonText: "Learn more"
    },
    ----------------------------------------------------------------------- */
  ],

  /* ---------------------------------------------------------------------
     CONTACT & PAYMENT — shown in the "Contact & payment" section.
     Add GCash, email, PayPal, etc. Use a full link (https://..., mailto:...),
     or leave url "" to show text only (e.g. a GCash number).
     --------------------------------------------------------------------- */
  contact: [
    { label: "Facebook",  value: "5H13 Business Solutions", url: "https://www.facebook.com/profile.php?id=61593555743966" },
    { label: "Messenger", value: "Message 5H13",            url: "https://m.me/5h13Biz" },
  ]
};
