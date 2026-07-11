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
      font-family: 'Inter', sans-serif;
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
      font-family: 'Inter', sans-serif;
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
  }
];
