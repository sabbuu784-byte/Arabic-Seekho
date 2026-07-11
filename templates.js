const TEMPLATE_CATEGORIES = [
  { id: 'all', label: '✨ All Assets' },
  { id: 'html', label: '🌐 HTML & Web' },
  { id: 'design', label: '🎨 Design & UI Kits' },
  { id: 'social', label: '📱 Social Media Packs' },
  { id: 'print', label: '🖨️ Print & Stationery' },
  { id: 'business', label: '💼 Pitch Decks & Notion' },
  { id: 'arabic', label: '🕌 Islamic & Arabic Live' }
];

const MOCK_TEMPLATES = [
  {
    id: 'portfolio-pro',
    name: 'Aether — Ultra Luxury Developer Portfolio',
    description: 'A premium, fully interactive HTML portfolio featuring deep-parallax headers, glassmorphic cards, and customizable terminal console block.',
    category: 'html',
    type: 'HTML Template',
    price: 0, // Free
    rating: 4.9,
    reviews: 124,
    downloads: 3840,
    isBestseller: true,
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    license: 'Personal & Commercial (Attribution)',
    updateDate: 'July 10, 2026',
    features: ['Dark Mode support', 'Animated background elements', '1-click download', 'Clean semantic code'],
    editableData: {
      theme: { bg: '#07060F', surface: '#0F0D1E', primary: '#7C4DFF', accent: '#E8A020', text: '#D4CCEE' },
      texts: {
        heroTitle: 'Aether Portfolio',
        heroSub: 'Next-Gen Full-Stack Engineer and UX Architect crafting high-end cloud experiences.',
        aboutTitle: 'About Me',
        aboutText: 'I specialize in Cloud-Native architectures, Serverless functions, and micro-animations that feel completely organic.',
        btnText: 'Hire Me Today'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '16px',
        padding: '24px',
        borderRadius: '16px'
      }
    },
    srcCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>__texts_heroTitle__</title>
  <style>
    body {
      background: __theme_bg__;
      color: __theme_text__;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 0;
      padding: __styles_padding__;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
    }
    .card {
      background: __theme_surface__;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: __styles_borderRadius__;
      padding: 40px;
      max-width: 500px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.5);
      backdrop-filter: blur(10px);
    }
    .logo {
      width: 64px;
      height: 64px;
      margin-bottom: 20px;
    }
    h1 {
      color: #fff;
      font-size: 2.5em;
      margin-bottom: 10px;
    }
    p {
      font-size: __styles_fontSize__;
      opacity: 0.8;
      line-height: 1.6;
    }
    .btn {
      background: linear-gradient(135deg, __theme_primary__, #5528CC);
      color: #fff;
      border: none;
      padding: 12px 28px;
      border-radius: 100px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 20px;
      transition: transform 0.2s;
    }
    .btn:hover {
      transform: scale(1.05);
    }
  </style>
</head>
<body>
  <div class="card">
    <img class="logo" src="__images_logoImg__" alt="Logo">
    <h1>__texts_heroTitle__</h1>
    <h3>__texts_heroSub__</h3>
    <p>__texts_aboutText__</p>
    <button class="btn">__texts_btnText__</button>
  </div>
</body>
</html>`
  },
  {
    id: 'invoice-elite',
    name: 'Metis — Automated Premium Business Invoice',
    description: 'An elegant, luxury invoice template for agencies and consultancies. Supports auto-calculating totals, editable tax/discounts, and native PDF download.',
    category: 'print',
    type: 'Invoices & PDF',
    price: 19, // Premium
    rating: 5.0,
    reviews: 42,
    downloads: 1205,
    isBestseller: false,
    thumbnail: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
    license: 'Extended Commercial (Lifetime Updates)',
    updateDate: 'June 28, 2026',
    features: ['Auto-calculating VAT & discount', 'A4 PDF printable optimized', 'Luxury layout for enterprise agencies', 'Signed client receipt receipt block'],
    editableData: {
      theme: { bg: '#ffffff', surface: '#f9fafb', primary: '#0F0D1E', accent: '#E8A020', text: '#374151' },
      texts: {
        companyName: 'Apex Digital Agency',
        invoiceTitle: 'TAX INVOICE',
        invoiceNum: 'INV-2026-0042',
        clientName: 'Acme Corp Inc.',
        clientEmail: 'billing@acme.com',
        item1Desc: 'Enterprise Cloud Architecture Consulting',
        item1Qty: '10',
        item1Rate: '150',
        item2Desc: 'UI/UX Glassmorphic Design System',
        item2Qty: '1',
        item2Rate: '2500'
      },
      images: {
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '14px',
        padding: '30px',
        borderRadius: '4px'
      }
    },
    srcCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Invoice - __texts_invoiceNum__</title>
  <style>
    body {
      background: __theme_bg__;
      color: __theme_text__;
      font-family: Arial, sans-serif;
      padding: __styles_padding__;
    }
    .invoice-box {
      max-width: 800px;
      margin: auto;
      background: __theme_surface__;
      border: 1px solid #eee;
      border-radius: __styles_borderRadius__;
      padding: 30px;
      font-size: __styles_fontSize__;
    }
    .header {
      display: flex;
      justify-content: space-between;
      border-bottom: 2px solid __theme_primary__;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .company-logo {
      width: 50px;
      height: 50px;
    }
    .table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }
    .table th {
      background: __theme_primary__;
      color: #fff;
      text-align: left;
      padding: 10px;
    }
    .table td {
      border-bottom: 1px solid #ddd;
      padding: 10px;
    }
    .totals {
      float: right;
      width: 250px;
      margin-top: 30px;
    }
    .totals div {
      display: flex;
      justify-content: space-between;
      padding: 5px 0;
    }
    .grand-total {
      font-weight: bold;
      color: __theme_accent__;
      border-top: 2px solid __theme_primary__;
      padding-top: 5px;
    }
  </style>
</head>
<body>
  <div class="invoice-box">
    <div class="header">
      <div>
        <img class="company-logo" src="__images_logoImg__" alt="logo">
        <h2>__texts_companyName__</h2>
      </div>
      <div>
        <h1>__texts_invoiceTitle__</h1>
        <p><strong>Invoice #:</strong> __texts_invoiceNum__</p>
      </div>
    </div>

    <div>
      <h3>Billed To:</h3>
      <p>__texts_clientName__</p>
      <p>__texts_clientEmail__</p>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Description</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>__texts_item1Desc__</td>
          <td>__texts_item1Qty__</td>
          <td>$__texts_item1Rate__</td>
          <td>$<span id="tot1">1500</span></td>
        </tr>
        <tr>
          <td>__texts_item2Desc__</td>
          <td>__texts_item2Qty__</td>
          <td>$__texts_item2Rate__</td>
          <td>$<span id="tot2">2500</span></td>
        </tr>
      </tbody>
    </table>

    <div class="totals">
      <div>
        <span>Subtotal:</span>
        <span>$<span id="subtot">4000</span></span>
      </div>
      <div class="grand-total">
        <span>Grand Total (USD):</span>
        <span>$<span id="grand">4000</span></span>
      </div>
    </div>
    <div style="clear: both;"></div>
  </div>
  <script>
    const qty1 = parseInt("__texts_item1Qty__") || 0;
    const rate1 = parseFloat("__texts_item1Rate__") || 0;
    const qty2 = parseInt("__texts_item2Qty__") || 0;
    const rate2 = parseFloat("__texts_item2Rate__") || 0;

    const total1 = qty1 * rate1;
    const total2 = qty2 * rate2;
    const subtotal = total1 + total2;

    document.getElementById('tot1').textContent = total1;
    document.getElementById('tot2').textContent = total2;
    document.getElementById('subtot').textContent = subtotal;
    document.getElementById('grand').textContent = subtotal;
  </script>
</body>
</html>`
  },
  {
    id: 'figma-aurora',
    name: 'Aurora — SaaS Landing Page UI Kit (Figma)',
    description: 'An premium Figma file including 15+ completely customizable web blocks, responsive sections, and advanced auto-layout 4.0 system.',
    category: 'design',
    type: 'Figma Template',
    price: 29, // Premium
    rating: 4.8,
    reviews: 86,
    downloads: 940,
    isBestseller: true,
    thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80',
    license: 'Commercial License',
    updateDate: 'July 5, 2026',
    features: ['15+ ready component modules', '100% vector scalable responsive design', 'Stripe checkout flow UI Included', 'Aurora light effects embedded'],
    editableData: {
      theme: { bg: '#03001e', surface: '#7303c0', primary: '#ec38bc', accent: '#fdeff9', text: '#ffffff' },
      texts: {
        heroTitle: 'Aurora UI Kit',
        heroSub: 'Elevate your SaaS designs in minutes with our luxury vector components.',
        aboutTitle: 'Included in Kit',
        aboutText: '15 High fidelity responsive design mockups featuring rich gradients and dark mode.',
        btnText: 'Open Figma file'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '15px',
        padding: '20px',
        borderRadius: '12px'
      }
    },
    srcCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>__texts_heroTitle__ Preview</title>
  <style>
    body {
      background: __theme_bg__;
      color: __theme_text__;
      font-family: Arial, Helvetica, sans-serif;
      margin: 0;
      padding: __styles_padding__;
      text-align: center;
    }
    .hero {
      background: linear-gradient(135deg, __theme_surface__, __theme_primary__);
      border-radius: __styles_borderRadius__;
      padding: 60px 20px;
      max-width: 700px;
      margin: 40px auto;
      box-shadow: 0 15px 35px rgba(0,0,0,0.5);
    }
    h1 { font-size: 2.8em; margin-bottom: 15px; color: __theme_accent__; }
    p { font-size: __styles_fontSize__; opacity: 0.9; max-width: 500px; margin: auto; line-height: 1.6; }
    .btn {
      background: #fff;
      color: __theme_surface__;
      font-weight: bold;
      border: none;
      padding: 12px 28px;
      border-radius: 50px;
      margin-top: 25px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="hero">
    <img src="__images_logoImg__" width="60" alt="Logo">
    <h1>__texts_heroTitle__</h1>
    <p>__texts_heroSub__</p>
    <button class="btn">__texts_btnText__</button>
  </div>
</body>
</html>`
  },
  {
    id: 'arabic-ai',
    name: 'عربي Live — Flagship Arabic AI Tutors Engine',
    description: 'Our award-winning native Arabic conversational learning system. Practice speaking Arabic with live intelligent AI tutors, native dialects, auto-corrections, and D-ID avatars.',
    category: 'arabic',
    type: 'Interactive HTML System',
    price: 0, // Free
    rating: 4.9,
    reviews: 219,
    downloads: 7200,
    isBestseller: true,
    thumbnail: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    license: 'Personal & Classroom Commercial License',
    updateDate: 'July 11, 2026',
    features: ['Live voice recognition translation', 'Gently-phrased Arabic grammatical corrections', 'Hinglish meaning and Transliteration subtitles', 'Fully integrates D-ID API integration'],
    editableData: {
      theme: { bg: '#07060F', surface: '#0F0D1E', primary: '#7C4DFF', accent: '#E8A020', text: '#D4CCEE' },
      texts: {
        appName: 'عربي Live',
        appTag: 'Arabic AI Tutors',
        appSub: 'Native conversational tutors, bolke seekho — koi sharam nahi 😊',
        startBtn: '📹 Video Call Shuru Karein'
      },
      images: {
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '14px',
        padding: '0px',
        borderRadius: '20px'
      }
    },
    srcCode: `<!-- Embedded directly within the flagship category of the marketplace -->`
  },
  {
    id: 'landing-saas',
    name: 'Horizon — AI SaaS Intelligent Landing Page',
    description: 'An exceptional single-page HTML layout for futuristic SaaS applications. Embedded with glowing dark buttons, organic gradients, features grid, and full pricing model structures.',
    category: 'html',
    type: 'HTML Template',
    price: 15,
    rating: 4.7,
    reviews: 58,
    downloads: 810,
    isBestseller: false,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    license: 'Commercial License',
    updateDate: 'July 1, 2026',
    features: ['Fully responsive CSS layouts', 'Beautiful grid pricing structures', 'Integrated contact form code'],
    editableData: {
      theme: { bg: '#05050C', surface: '#101026', primary: '#00C9B8', accent: '#FF4D6A', text: '#D4CCEE' },
      texts: {
        heroTitle: 'Horizon Intelligent SaaS',
        heroSub: 'The complete command center for AI and serverless metrics optimization.',
        aboutTitle: 'Powerful Modules',
        aboutText: 'Analyze code and auto-scale functions across 50+ locations around the globe.',
        btnText: 'Start Free Trial'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '15px',
        padding: '24px',
        borderRadius: '12px'
      }
    },
    srcCode: `<!DOCTYPE html><html><body style="background:__theme_bg__;color:__theme_text__;padding:__styles_padding__;text-align:center;font-family:sans-serif;"><div style="background:__theme_surface__;padding:40px;border-radius:__styles_borderRadius__;max-width:600px;margin:50px auto;"><h1 style="color:__theme_primary__">__texts_heroTitle__</h1><p style="font-size:__styles_fontSize__">__texts_heroSub__</p><p style="color:__theme_accent__">__texts_aboutText__</p><button style="background:__theme_primary__;color:#fff;border:none;padding:12px 30px;border-radius:100px;cursor:pointer;">__texts_btnText__</button></div></body></html>`
  },
  {
    id: 'agency-nexus',
    name: 'Nexus — Creative Studio & Digital Agency Portfolio',
    description: 'Bold layout with luxury playfair typography, infinite-scroll grid, interactive web team blocks, and dynamic custom service accordions.',
    category: 'html',
    type: 'HTML Template',
    price: 0,
    rating: 4.9,
    reviews: 64,
    downloads: 1420,
    isBestseller: false,
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    license: 'Personal Use',
    updateDate: 'June 18, 2026',
    features: ['Luxury Playfair display fonts', 'Interactive team cards', 'Fully clean SEO-indexed markup'],
    editableData: {
      theme: { bg: '#0A0A0A', surface: '#121212', primary: '#E8A020', accent: '#7C4DFF', text: '#F5F5F5' },
      texts: {
        heroTitle: 'NEXUS Studio',
        heroSub: 'Crafting premium interactive digital masterpieces that convert viewers into loyal fans.',
        aboutTitle: 'Our Philosophy',
        aboutText: 'Zero margins, zero placeholders — just raw architectural beauty and state-of-the-art WebGL.',
        btnText: 'Let\'s Collaborate'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '16px',
        padding: '30px',
        borderRadius: '8px'
      }
    },
    srcCode: `<!DOCTYPE html><html><body style="background:__theme_bg__;color:__theme_text__;padding:__styles_padding__;font-family:Georgia,serif;text-align:center;"><div style="background:__theme_surface__;padding:50px;border-radius:__styles_borderRadius__;border:1px solid #333;"><h1 style="color:__theme_primary__;font-size:3em">__texts_heroTitle__</h1><p style="font-size:__styles_fontSize__">__texts_heroSub__</p><hr style="border-color:__theme_accent__;width:100px;margin:20px auto;"><p>__texts_aboutText__</p><button style="background:__theme_accent__;color:#fff;padding:12px 30px;border-radius:4px;border:none;cursor:pointer;">__texts_btnText__</button></div></body></html>`
  },
  {
    id: 'restaurant-taste',
    name: 'Gusto — Luxury Restaurant Landing & Menu Page',
    description: 'A beautiful luxury website optimized for restaurants and cafes. Showcases stunning interactive menus, automated reservation system block, and organic animations.',
    category: 'html',
    type: 'HTML Template',
    price: 12,
    rating: 4.8,
    reviews: 32,
    downloads: 540,
    isBestseller: false,
    thumbnail: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80',
    license: 'Commercial License',
    updateDate: 'May 20, 2026',
    features: ['Interactive reservation picker', 'Fully responsive mobile menu', 'High-end imagery galleries'],
    editableData: {
      theme: { bg: '#0A0503', surface: '#1C120C', primary: '#E8A020', accent: '#00C9B8', text: '#F2ECE4' },
      texts: {
        heroTitle: 'GUSTO RISTORANTE',
        heroSub: 'Experiencing the finest luxury gastronomic menu in the metropolitan center.',
        aboutTitle: 'Signature Specialties',
        aboutText: 'Fresh, locally-sourced high culinary masterpieces cooked directly by Italian Michelin-starred executive chefs.',
        btnText: 'Book Private Table'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '15px',
        padding: '24px',
        borderRadius: '30px'
      }
    },
    srcCode: `<!DOCTYPE html><html><body style="background:__theme_bg__;color:__theme_text__;padding:__styles_padding__;text-align:center;font-family:sans-serif;"><div style="background:__theme_surface__;padding:40px;border-radius:__styles_borderRadius__;max-width:500px;margin:50px auto;border:1px solid __theme_primary__;"><h1 style="color:__theme_primary__;letter-spacing:2px;">__texts_heroTitle__</h1><p style="font-size:__styles_fontSize__">__texts_heroSub__</p><p style="color:__theme_accent__">__texts_aboutText__</p><button style="background:__theme_primary__;color:#000;font-weight:bold;padding:12px 30px;border:none;border-radius:4px;cursor:pointer;">__texts_btnText__</button></div></body></html>`
  },
  {
    id: 'resume-modern',
    name: 'Zenith — Premium Interactive CV & Resume',
    description: 'A professional and clean resume template perfect for developers, designers, and managers. Supports print-friendly formats, interactive skills indicators, and PDF export.',
    category: 'print',
    type: 'CV & Resume',
    price: 0,
    rating: 4.9,
    reviews: 145,
    downloads: 4120,
    isBestseller: true,
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
    license: 'Personal & Professional Use',
    updateDate: 'July 8, 2026',
    features: ['Fully responsive A4 print styles', 'Editable timeline block', 'Clean skill level sliders'],
    editableData: {
      theme: { bg: '#FFFFFF', surface: '#F3F4F6', primary: '#2563EB', accent: '#4B5563', text: '#1F2937' },
      texts: {
        heroTitle: 'Alex Zenith Mercer',
        heroSub: 'Principal Solutions Architect & UI Dev Lead',
        aboutTitle: 'Technical Core',
        aboutText: '10+ years experience building highly performant Node, React, and Cloudflare serverless solutions.',
        btnText: 'Download CV PDF'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '14px',
        padding: '40px',
        borderRadius: '8px'
      }
    },
    srcCode: `<!DOCTYPE html><html><body style="background:__theme_bg__;color:__theme_text__;padding:__styles_padding__;font-family:sans-serif;max-width:800px;margin:auto;"><div style="background:__theme_surface__;padding:40px;border-radius:__styles_borderRadius__;"><h1 style="color:__theme_primary__;margin-bottom:5px;">__texts_heroTitle__</h1><h3 style="color:__theme_accent__;margin-top:0;">__texts_heroSub__</h3><p style="font-size:__styles_fontSize__;line-height:1.6;">__texts_aboutText__</p><hr style="border-color:#ccc;margin:20px 0;"><button style="background:__theme_primary__;color:#fff;border:none;padding:10px 25px;border-radius:4px;font-weight:bold;cursor:pointer;">__texts_btnText__</button></div></body></html>`
  },
  {
    id: 'notion-planner',
    name: 'Chronos — Luxury Productive Planner & Notion System',
    description: 'A beautiful and productivity-engineered HTML hub built to replicate premium Notion setups. Fully customized sidebar nodes, calendar modules, and kanban cards.',
    category: 'business',
    type: 'Notion Template',
    price: 9,
    rating: 4.8,
    reviews: 49,
    downloads: 710,
    isBestseller: false,
    thumbnail: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
    license: 'Personal License',
    updateDate: 'July 3, 2026',
    features: ['Dynamic task managers', 'Pre-configured workspace dashboards', 'Complete monthly habits planners'],
    editableData: {
      theme: { bg: '#1E1E1E', surface: '#2D2D2D', primary: '#A855F7', accent: '#00C9B8', text: '#E5E7EB' },
      texts: {
        heroTitle: 'CHRONOS Life Hub',
        heroSub: 'Manage tasks, track physical health habits, and map engineering workflows in luxury glass dashboards.',
        aboutTitle: 'Habits Block',
        aboutText: 'Read 30 mins, drink 3L water, and execute daily serverless code validations.',
        btnText: 'Add to Workspace'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '13px',
        padding: '20px',
        borderRadius: '10px'
      }
    },
    srcCode: `<!DOCTYPE html><html><body style="background:__theme_bg__;color:__theme_text__;padding:__styles_padding__;font-family:monospace;"><div style="background:__theme_surface__;padding:30px;border-radius:__styles_borderRadius__;max-width:550px;margin:40px auto;border-left:5px solid __theme_primary__;"><h2>__texts_heroTitle__</h2><p style="font-size:__styles_fontSize__">__texts_heroSub__</p><div style="background:#444;padding:15px;border-radius:4px;color:__theme_accent__">__texts_aboutText__</div><button style="background:__theme_primary__;color:#fff;border:none;padding:8px 20px;border-radius:4px;margin-top:15px;cursor:pointer;">__texts_btnText__</button></div></body></html>`
  },
  {
    id: 'dashboard-admin',
    name: 'Helios — Glassmorphic Enterprise Admin & Dashboard',
    description: 'An premium, ultra-modern HTML/Tailwind admin dashboard template. Featuring clean glass controls, interactive canvas charts, settings panel, and complete user table listings.',
    category: 'html',
    type: 'Dashboard Panels',
    price: 35,
    rating: 4.9,
    reviews: 92,
    downloads: 1350,
    isBestseller: true,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    license: 'Commercial License (Unlimited Domains)',
    updateDate: 'July 9, 2026',
    features: ['Chart.js analytical chart hooks', '10+ responsive sub-tables', 'Fully custom dark theme switcher'],
    editableData: {
      theme: { bg: '#080517', surface: '#110D2C', primary: '#7C4DFF', accent: '#00C9B8', text: '#E2DBF7' },
      texts: {
        heroTitle: 'HELIOS Admin Portal',
        heroSub: 'Real-time sales, user metrics, and serverless compute node monitoring.',
        aboutTitle: 'Active Nodes',
        aboutText: '99.99% system availability with active CDN routing nodes in US, EU, and Asia.',
        btnText: 'Manage Cluster Node'
      },
      images: {
        heroImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
        logoImg: 'https://img.icons8.com/color/96/diamond.png'
      },
      styles: {
        fontSize: '14px',
        padding: '24px',
        borderRadius: '20px'
      }
    },
    srcCode: `<!DOCTYPE html><html><body style="background:__theme_bg__;color:__theme_text__;padding:__styles_padding__;font-family:sans-serif;"><div style="background:__theme_surface__;padding:40px;border-radius:__styles_borderRadius__;max-width:650px;margin:50px auto;border:1px solid #2e1d75;"><h2 style="color:#fff">__texts_heroTitle__</h2><h4 style="color:__theme_accent__">__texts_heroSub__</h4><p style="font-size:__styles_fontSize__">__texts_aboutText__</p><button style="background:__theme_primary__;color:#fff;border:none;padding:12px 28px;border-radius:10px;font-weight:bold;cursor:pointer;">__texts_btnText__</button></div></body></html>`
  }
];
