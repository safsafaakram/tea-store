Build a front-end ecommerce website for a tea brand called "TEAAAA" with three pages: 
Home, All Products (collection page), and Product Detail page. 
Match the exact visual style described below — this is a cozy, organic, editorial tea brand 
aesthetic, not a generic SaaS look.

=== BRAND STYLE ===
- Color palette:
  - Dark forest green: #2F3F37 (used for header bands, footer, "tea of the month" panel)
  - Muted teal/sage green: #5B8C7C (used for testimonials section and divider waves)
  - Off-white background: #FFFFFF / #FAFAF8
  - Cream/stone neutral for image placeholders: #E5E2DC
  - White text on dark sections, dark text on light sections
- Typography:
  - Headlines use a friendly, rounded, slightly bold sans-serif (like "Quicksand" or "Comfortaa") 
    for big display text (e.g. "your favorite cup of tea")
  - Secondary headings ("tea of the month", "Featured tea Collections") use an elegant italic 
    serif (like "Playfair Display Italic" or "Lora Italic")
  - Body text and nav use a clean simple sans-serif (like "Inter" or "Helvetica Neue"), 
    small caps tracking for nav links and labels (e.g. "SHOP TEA", "OUR BEST", "ABOUT", "YUMMY")
- Decorative wave dividers (organic blob/wave shapes, not straight lines) separate major 
  sections — use an SVG wavy edge between the hero image and the next section, and again 
  between the products grid and footer
- Rounded pill-shaped buttons (fully rounded corners) with white fill and dark text for 
  primary CTAs like "BUY NOW"
- Generous whitespace, soft and natural, photography-led (nature textures, stone, ceramic, 
  tea bags) rather than flat illustration

=== PAGE 1: HOME ===
1. Sticky/floating nav bar centered over a full-bleed hero photo: a close-up of a vintage 
   kettle outdoors on stone. Pill-shaped white nav container with links "SHOP TEA", "OUR BEST", 
   "ABOUT" centered inside it.
2. Hero section: large rounded display headline "your favorite cup of tea" in white, overlaid 
   on the kettle photo, with a white pill "BUY NOW" button centered below it. Bottom edge of 
   the hero image has a wavy white cutout transitioning to the next section.
3. "Tea of the Month" split section: left half is a square product/lifestyle photo (tea bag 
   on a plate), right half is a solid dark green panel with italic serif heading "tea of the 
   month" and below it the tea name (e.g. "Tieguanyin") in a lighter serif.
4. Testimonial carousel section on solid sage-green background: three testimonial cards side 
   by side, each with a bold title (e.g. "Love this tea!"), 2–3 line quote, and reviewer 
   initials below. Left/right chevron arrow controls at the outer edges for carousel navigation.
5. "Featured Tea Collections" section on white background: small uppercase label ("YUMMY") 
   above an italic serif heading "Featured tea Collections", a one-line subtext, and a 
   "SHOP ALL" underlined link aligned right. Below it, a horizontal scrollable row of product 
   cards (tea bag product photography, placeholder tag/label shape on each), each card with a 
   small diagonal arrow icon in the bottom corner indicating "view product". Thin green vertical 
   dividers between cards.
6. Wavy sage-green divider band, then full footer on dark green background: logo placeholder 
   (rounded pill shape) + social icons (Facebook, Instagram, YouTube, TikTok, Pinterest) on the 
   left; three columns — "Info" (about us, collections, contact us, manage orders/FAQs, shipping 
   policy, all reviews), "Support" (contact us, manage order/FAQs, terms & conditions, privacy, 
   accessibility statement), and "Have a Question?" (help center text, email link, track an order 
   link, newsletter signup link). Thin horizontal divider line, then bottom bar with copyright 
   text on the left and Refund/Privacy/Terms/Shipping policy links on the right.

=== PAGE 2: ALL PRODUCTS (Collection Page) ===
Reuse the same nav bar (on a solid color or simple banner header instead of full photo hero) 
and footer. Below the header:
- Page title "Shop Tea" or "All Products" in the same italic serif style, with a short 
  subtext line
- Filter/sort bar: left side has filter controls (Category, Type, Price — simple dropdown 
  pill buttons), right side has a "Sort by" dropdown
- Responsive product grid (3–4 columns desktop, 2 columns tablet, 1 column mobile) of product 
  cards. Each card: square product photo (tea bag imagery on neutral background, matching 
  homepage product card style), product name, short descriptor (e.g. tea type), price, and a 
  small diagonal arrow icon or "Add to Cart" pill button on hover
- Pagination or "Load more" pill button at the bottom of the grid
- Keep the wavy divider motif between the header banner and the grid section

=== PAGE 3: PRODUCT DETAIL PAGE ===
Reuse the same nav and footer. Layout:
- Two-column layout: left column is a large product image gallery (main image + thumbnail 
  strip below or beside it, same tea bag photography style), right column has:
  - Product name (rounded display font, large)
  - Price
  - Short italic serif tagline/description
  - Size/quantity selector (pill-style toggle buttons)
  - Quantity stepper
  - Full-width rounded "ADD TO CART" button (dark green fill, white text) and a secondary 
    "BUY NOW" pill button (white/outline style)
  - Expandable accordion sections below for "Description", "Ingredients", "Brewing 
    Instructions", "Shipping & Returns"
- Below the main product section, a "You Might Also Like" row reusing the same product 
  card component from the homepage/collection grid, with the same wavy divider treatment 
  separating it from the footer

=== INTERACTIONS ===
- Nav links and footer links should be clickable placeholders routing between the three pages
- Testimonial carousel arrows should cycle through testimonial cards
- Product cards on Home, All Products, and "You Might Also Like" should link through to the 
  Product Detail page
- "SHOP ALL" and "SHOP TEA" nav link should route to the All Products page

Keep all three pages visually consistent — same color tokens, fonts, button shapes, spacing 
scale, and wave-divider motif throughout.
