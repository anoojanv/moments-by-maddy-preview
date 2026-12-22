/* ==========================================================================
   MOMENTS BY MADDY — INTERACTIVE MOTION & STUDIO EXPERIENCE ENGINE
   Vanilla ES6+ · Zero Dependencies · Reduced-Motion & Touch-First
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     CURATED PORTFOLIO CATALOG (100% Real Moments by Maddy Photographs)
     ------------------------------------------------------------------------ */
  const PORTFOLIO = [
    {
      id: 'nb-cherry-blossom',
      src: './assets/images/nb-cherry-blossom.webp',
      title: 'Spring Blossoms & Stillness',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Soft Window Light · Fine Art',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Swaddled newborn framed with delicate pink cherry blossom branches on pure white',
    },
    {
      id: 'family-couch',
      src: './assets/images/family-couch.webp',
      title: 'All-White Bouclé Morning',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Wainscoting Studio',
      light: 'Bright Natural Light',
      layout: 'wide',
      featuredReel: true,
      alt: 'Family of five dressed in crisp ivory and white smiling on cream bouclé sofa',
    },
    {
      id: 'mat-bluffs-sunset',
      src: './assets/images/mat-bluffs-sunset.webp',
      title: 'Golden Shoreline Walk',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Scarborough Bluffs · Lake Ontario',
      light: 'Autumn Golden Hour',
      layout: 'wide',
      featuredReel: true,
      alt: 'Expecting couple walking along Scarborough Bluffs beach at sunset with their dog',
    },
    {
      id: 'cake-one-blocks',
      src: './assets/images/cake-one-blocks.webp',
      title: 'Stacking Year One',
      category: 'milestones',
      categoryLabel: 'Milestones & Cake Smash',
      location: 'Pickering Sunlit Studio',
      light: 'Minimalist White Backdrop',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Joyful one-year-old in white tulle dress stacking wooden ONE blocks beneath linen bunting',
    },
    {
      id: 'nb-floral-crown',
      src: './assets/images/nb-floral-crown.webp',
      title: 'Ivory Knit & Floral Halo',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Diffused Morning Light',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Sleeping newborn wearing white knit romper and delicate ivory floral crown',
    },
    {
      id: 'mat-orchid',
      src: './assets/images/mat-orchid.webp',
      title: 'White Orchid & Draped Silk',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Pickering Sunlit Studio',
      light: 'Backlit Editorial Window',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Fine-art backlit studio maternity portrait in draped ivory gown holding white orchid',
    },
    {
      id: 'detail-hand-ring',
      src: './assets/images/detail-hand-ring.webp',
      title: 'Held From Day One',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Macro Natural Detail',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Tiny newborn hand grasping a parent finger with engagement ring visible',
    },
    {
      id: 'mat-bw-couple',
      src: './assets/images/mat-bw-couple.webp',
      title: 'Quiet Anticipation',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Pickering Sunlit Studio',
      light: 'Editorial Film B&W',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Intimate black and white couple maternity portrait in minimalist studio',
    },
    {
      id: 'cake-white-smash',
      src: './assets/images/cake-white-smash.webp',
      title: 'First Taste of Icing',
      category: 'milestones',
      categoryLabel: 'Milestones & Cake Smash',
      location: 'Pickering Sunlit Studio',
      light: 'Bright Airy Studio',
      layout: 'portrait',
      featuredReel: true,
      alt: 'One-year-old girl in white lace dress reaching playfully for minimalist white birthday cake',
    },
    {
      id: 'family-minimal-white',
      src: './assets/images/family-minimal-white.webp',
      title: 'Unscripted Laughter',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Wainscoting Studio',
      light: 'High-Key Daylight',
      layout: 'wide',
      featuredReel: false,
      alt: 'Minimalist all-white studio family portrait in coordinated cream wardrobe',
    },
    {
      id: 'nb-lace-bonnet',
      src: './assets/images/nb-lace-bonnet.webp',
      title: 'Heirloom Lace Bonnet',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Soft Natural Window',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Sleeping newborn in heirloom white lace bonnet and dress on pure white',
    },
    {
      id: 'mat-beach-bouquet',
      src: './assets/images/mat-beach-bouquet.webp',
      title: 'Wildflowers by the Lake',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Scarborough Bluffs · GTA',
      light: 'Warm Sunset Glow',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Sunset beach maternity portrait in ribbed white dress holding wildflower bouquet',
    },
    {
      id: 'cake-oatmeal-crown',
      src: './assets/images/cake-oatmeal-crown.webp',
      title: 'Oatmeal Overalls & Crown',
      category: 'milestones',
      categoryLabel: 'Milestones & Cake Smash',
      location: 'Pickering Sunlit Studio',
      light: 'Soft Daylight',
      layout: 'portrait',
      featuredReel: false,
      alt: 'One-year-old boy wearing oatmeal linen overalls and minimalist birthday crown',
    },
    {
      id: 'family-siblings',
      src: './assets/images/family-siblings.webp',
      title: 'Gentle Sibling Bond',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Sunlit Studio',
      light: 'Natural Window Light',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Tender sibling embrace on cream textured blanket in warm natural light',
    },
    {
      id: 'nb-woven-basket',
      src: './assets/images/nb-woven-basket.webp',
      title: 'Tucked in Woven Linen',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Organic Studio Texture',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Newborn in white knit bonnet curled peacefully inside woven basket',
    },
    {
      id: 'cake-balloons',
      src: './assets/images/cake-balloons.webp',
      title: 'Soft Blue & Ivory Celebration',
      category: 'milestones',
      categoryLabel: 'Milestones & Cake Smash',
      location: 'Pickering Sunlit Studio',
      light: 'Bright Studio Daylight',
      layout: 'wide',
      featuredReel: false,
      alt: 'First birthday cake smash celebration framed with soft blue and white balloons',
    },
    {
      id: 'mat-cream-knit',
      src: './assets/images/mat-cream-knit.webp',
      title: 'Cozy Cream Silhouette',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Pickering Sunlit Studio',
      light: 'Editorial Side Light',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Minimalist maternity silhouette in cream knit sweater against light studio wall',
    },
    {
      id: 'family-embrace',
      src: './assets/images/family-embrace.webp',
      title: 'Close to Heart',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Sunlit Studio',
      light: 'Soft Luminous Daylight',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Warm candid parent and child embrace wearing white against neutral backdrop',
    },
    {
      id: 'nb-blush-wrap',
      src: './assets/images/nb-blush-wrap.webp',
      title: 'Orchid Blush Swaddle',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Pure White High-Key',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Newborn in soft blush knit wrap resting peacefully on bright white backdrop',
    },
    {
      id: 'detail-baby-fingers',
      src: './assets/images/detail-baby-fingers.webp',
      title: 'Ten Tiny Promises',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Sunlit Studio',
      light: 'Timeless Film B&W',
      layout: 'panorama',
      featuredReel: true,
      alt: 'Delicate black and white macro photograph of tiny baby fingers resting on white fabric',
    },
  ];

  /* ------------------------------------------------------------------------
     HERO CHAPTERS
     ------------------------------------------------------------------------ */
  const HERO_CHAPTERS = [
    {
      caption: 'No. 01 — Maddy & Her Two Kids · Editorial B&W',
    },
    {
      caption: 'No. 02 — Pickering All-White Wainscoting Studio',
    },
    {
      caption: 'No. 03 — Scarborough Bluffs · Lake Ontario Golden Hour',
    },
  ];

  /* ------------------------------------------------------------------------
     LIGHT & ATMOSPHERE MOODS
     ------------------------------------------------------------------------ */
  const MOODS = {
    studio: {
      img: './assets/images/family-couch.webp',
      alt: 'Sunlit all-white studio portrait on cream bouclé sofa with classic wainscoting',
      quote:
        '“Soft morning light pouring across architectural white wainscoting and warm bouclé textures—pure, bright, and seasonless.”',
      bestFor: 'Newborn, Cake Smash & Indoor Maternity',
      timing: '10:00 AM – 2:00 PM (Year-Round)',
      swatches: [
        { hex: '#FFFFFF', title: 'Pure White' },
        { hex: '#F4EFE6', title: 'Ivory Cream' },
        { hex: '#E2D6C5', title: 'Oatmeal Linen' },
        { hex: '#D8B2AC', title: 'Orchid Blush' },
      ],
    },
    bluffs: {
      img: './assets/images/mat-bluffs-sunset.webp',
      alt: 'Golden-hour maternity shoreline portrait along Scarborough Bluffs at sunset',
      quote:
        '“Warm amber backlight skimming Lake Ontario and autumn cliffs—effortless movement, breeze, and golden-hour glow.”',
      bestFor: 'Outdoor Maternity & Golden-Hour Family',
      timing: '60–90 min before sunset (May – Oct)',
      swatches: [
        { hex: '#FAF6EE', title: 'Warm Ivory' },
        { hex: '#D7C5AE', title: 'Sandstone' },
        { hex: '#A8896C', title: 'Warm Camel' },
        { hex: '#7A6352', title: 'Chestnut Bronze' },
      ],
    },
    bw: {
      img: './assets/images/mat-bw-couple.webp',
      alt: 'Intimate fine-art black and white couple maternity portrait',
      quote:
        '“Stripped back to pure gesture, tender hands, and subtle film grain—photographs that never age on your walls.”',
      bestFor: 'Intimate Maternity, Newborn Details & Motherhood',
      timing: 'Included across all Studio Collections',
      swatches: [
        { hex: '#FFFFFF', title: 'Crisp White' },
        { hex: '#E5E1DC', title: 'Soft Alabaster' },
        { hex: '#7D7772', title: 'Warm Silver' },
        { hex: '#24201D', title: 'Deep Espresso' },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     SESSION PLANNER DATA (Illustrative GTA Studio Benchmarks)
     ------------------------------------------------------------------------ */
  const SESSION_PLANS = {
    newborn: {
      name: 'Newborn Studio',
      selectValue: 'Newborn Studio',
      basePrice: 550,
      window: 'Book 2nd trimester · 5–14 days new',
      includes: '20 hand-edited digitals + wraps & styling guide',
    },
    maternity: {
      name: 'Maternity Editorial',
      selectValue: 'Maternity Editorial',
      basePrice: 425,
      window: 'Ideal between 28–34 weeks',
      includes: '15 hand-edited digitals + studio or Bluffs',
    },
    milestones: {
      name: 'Milestone & Cake Smash',
      selectValue: 'Milestone & Cake Smash',
      basePrice: 450,
      window: 'Book 6–8 weeks before 1st birthday',
      includes: '18 hand-edited digitals + ONE blocks & neutral set',
    },
    family: {
      name: 'Family & Motherhood',
      selectValue: 'Family & Motherhood',
      basePrice: 475,
      window: 'Flexible year-round studio or golden hour',
      includes: '20 hand-edited digitals + wardrobe guide',
    },
    bundle: {
      name: 'Bump to Baby (Maternity + Newborn)',
      selectValue: 'Bump to Baby (Maternity + Newborn)',
      basePrice: 825,
      window: '28–34 wks Maternity + 5–14 days Newborn',
      includes: 'Both full sessions + priority due-date hold (Save $150)',
    },
  };

  /* ------------------------------------------------------------------------
     CLIENT LOVE NOTES (Real Photos + Editable Review Layout)
     ------------------------------------------------------------------------ */
  const LOVE_NOTES = [
    {
      img: './assets/images/family-couch.webp',
      alt: 'Studio family portrait on cream bouclé couch',
      tag: 'Family Studio Session · Pickering',
      quote:
        '“Maddy has the calmest, warmest presence—our kids warmed up to her within minutes. Opening our gallery brought tears to my eyes; every frame looks like a fine-art print we will treasure forever.”',
      author: 'The S. Family',
      loc: 'Pickering, ON · Sample Review Layout',
    },
    {
      img: './assets/images/nb-sleeping-knit.webp',
      alt: 'Peaceful sleeping newborn in white knit sweater',
      tag: 'Newborn Studio Session · Durham Region',
      quote:
        '“Walking into her warm, sunlit white studio at ten days postpartum felt like exhaling. Maddy handled our baby with such gentle patience and gave us the most timeless newborn keepsakes.”',
      author: 'Priya & Arjun',
      loc: 'Ajax, ON · Sample Review Layout',
    },
    {
      img: './assets/images/mat-bluffs-sunset.webp',
      alt: 'Golden-hour Scarborough Bluffs maternity portrait with dog',
      tag: 'Golden-Hour Maternity · Scarborough Bluffs',
      quote:
        '“We were nervous about feeling awkward in front of a camera, but Maddy guided us so effortlessly—even with our excited pup! The sunset glow along the Bluffs felt straight out of a magazine.”',
      author: 'Maya & Devon',
      loc: 'Scarborough, ON · Sample Review Layout',
    },
    {
      img: './assets/images/cake-white-smash.webp',
      alt: 'Baby girl reaching joyfully for minimalist white birthday cake',
      tag: 'First Birthday Cake Smash · GTA',
      quote:
        '“Clean, joyful, and zero visual clutter. Everything was styled to perfection in soft whites and linens, and Maddy caught every tiny giggle and icing-covered finger.”',
      author: 'Nisha K.',
      loc: 'Markham, ON · Sample Review Layout',
    },
  ];

  /* ------------------------------------------------------------------------
     PARENT JOURNAL ARTICLES (Maddy's 5 Real Blog Topics from sitemap.xml)
     ------------------------------------------------------------------------ */
  const JOURNAL_ARTICLES = [
    {
      id: 'maternity-timing',
      date: 'March 2026 · Maternity Prep',
      title: 'When to Schedule Your Maternity Photoshoot',
      img: './assets/images/mat-bump-hands.webp',
      excerpt:
        'Finding the sweet spot between 28 and 34 weeks so your bump is beautifully defined while you still feel comfortable and glowing.',
      body: `
        <p>One of the most frequent questions expecting parents across Pickering and the GTA ask is: <em>“When is the best week to book my maternity portraits?”</em></p>
        <h4>The Sweet Spot: 28 to 34 Weeks</h4>
        <p>Between 28 and 34 weeks, your bump has a gorgeous, defined silhouette while you still have comfortable energy to stand, sit on our cream bouclé sofa, or stroll along the Scarborough Bluffs shoreline at golden hour.</p>
        <h4>When to Reach Out</h4>
        <ul>
          <li><strong>Second Trimester (18–24 weeks):</strong> Reach out to hold your preferred studio morning or autumn/summer sunset window.</li>
          <li><strong>Expecting Twins?</strong> Let’s aim slightly earlier—around 25 to 30 weeks—so you feel completely relaxed.</li>
          <li><strong>Pairing with Newborn:</strong> Reserving a <em>Bump to Baby</em> pairing lets us pencil in both your maternity date and your baby’s estimated arrival window at once.</li>
        </ul>
      `,
    },
    {
      id: 'cake-smash-prep',
      date: 'January 2026 · First Birthday',
      title: 'How to Prepare for a Cake Smash',
      img: './assets/images/cake-clouds.webp',
      excerpt:
        'Nap timing, icing texture, neutral outfit styling, and the joyful secret to capturing genuine giggles on your little one’s first milestone.',
      body: `
        <p>Turning one is a whirlwind milestone—and a minimalist, sunlit studio cake smash keeps the focus right where it belongs: on your baby’s curious expressions, chubby fingers, and pure joy.</p>
        <h4>Four Gentle Tips for a Happy Smash</h4>
        <ul>
          <li><strong>Schedule Around Morning Nap:</strong> Book right after your baby’s first nap when they are rested and curious.</li>
          <li><strong>Soft Whipped or Buttercream Frosting:</strong> Skip fondant! Soft ivory buttercream at room temperature lets tiny hands dive right in.</li>
          <li><strong>Do a Mini Practice Taste:</strong> Let your baby touch a spoonful of yogurt or whipped cream a few days prior so new textures feel fun, not startling.</li>
          <li><strong>Clean Portraits First:</strong> We always capture timeless milestone portraits with wooden ONE blocks and family cuddles <em>before</em> the cake comes out!</li>
        </ul>
      `,
    },
    {
      id: 'newborn-shoot-prep',
      date: 'February 2025 · Newborn Guide',
      title: 'How to Prepare for Your Newborn Shoot',
      img: './assets/images/detail-newborn-feet.webp',
      excerpt:
        'A calm, zero-stress morning routine for new parents—covering studio warmth, feeding timing, and what to tuck into your diaper bag.',
      body: `
        <p>Stepping out of the house with a brand-new baby can feel daunting, which is why Maddy’s Pickering studio is kept cozy, unhurried, and stocked with neutral wraps, knit rompers, and organic baskets.</p>
        <h4>Simple Morning Prep</h4>
        <ul>
          <li><strong>Loose Sleeper on the Drive Over:</strong> Dress baby in a simple zip-up onesie so we can gently undress them without waking a deep sleep.</li>
          <li><strong>Top-Up Feed Upon Arrival:</strong> Plan a full feed right before leaving home, and expect plenty of relaxed feeding pauses in the studio.</li>
          <li><strong>Wardrobe for Parents:</strong> Stick to soft white, ivory, or oatmeal textures that bounce clean natural light onto your newborn’s skin.</li>
        </ul>
      `,
    },
    {
      id: 'baby-meets-baby',
      date: 'March 2025 · Growing Families',
      title: 'A Special Introduction: When Your Baby Meets Your Baby',
      img: './assets/images/family-candid-studio.webp',
      excerpt:
        'Celebrating older siblings—and beloved furry firstborns—with patience, gentle prompts, and honest connection frames.',
      body: `
        <p>Watching your older child or family pup gently lean in to meet their newest sibling is one of the most moving moments a parent will ever witness.</p>
        <h4>Keeping Sibling Moments Natural</h4>
        <ul>
          <li><strong>Start With Connection Early:</strong> We capture sibling and family snuggles near the start of your session while toddlers have fresh curiosity and energy.</li>
          <li><strong>Zero Forced Smiles:</strong> Instead of asking little ones to say “cheese,” we invite quiet whispers, counting tiny toes, and kissing baby’s forehead.</li>
          <li><strong>Bringing Your Dog:</strong> Outdoor golden-hour sessions at Scarborough Bluffs or Durham trails welcome leashed pups (bandanas encouraged!).</li>
        </ul>
      `,
    },
    {
      id: 'midwife-vs-obgyn',
      date: 'August 2025 · Ontario Pregnancy',
      title: 'Midwife vs. OB/GYN: Choosing the Right Care for Your Pregnancy',
      img: './assets/images/mat-spotlight.webp',
      excerpt:
        'A warm Ontario parent overview comparing midwifery and obstetric care across Durham Region and the Greater Toronto Area.',
      body: `
        <p>In Ontario, expecting families covered by OHIP have the wonderful choice between a registered Midwife or an Obstetrician (OB/GYN)—and understanding how each supports your birth preferences brings tremendous peace of mind.</p>
        <h4>Key Differences in Ontario</h4>
        <ul>
          <li><strong>Midwifery Care:</strong> Continuity with a small team of midwives, longer unhurried prenatal visits, choice of hospital or home birth, and home postpartum check-ins during baby’s first weeks.</li>
          <li><strong>OB/GYN Care:</strong> Specialized medical and surgical expertise ideal for higher-risk pregnancies, planned C-sections, or parents who prefer hospital-centered specialist care.</li>
          <li><strong>Apply Early:</strong> Durham Region and GTA midwifery practices fill quickly—many moms submit intake forms as soon as they see a positive test!</li>
        </ul>
      `,
    },
  ];

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  let activeFilter = 'all';
  let activeLightboxList = PORTFOLIO.slice();
  let activeLightboxIndex = 0;
  let activeLoveNote = 0;
  let activeHeroChapter = 0;
  let heroTimer = null;

  const plannerState = {
    sessionKey: 'newborn',
    setting: 'Sunlit Pickering Studio',
    season: 'Spring',
    addons: new Map(),
  };

  /* ------------------------------------------------------------------------
     1. SUBTLE ORGANIC FILM GRAIN CANVAS
     ------------------------------------------------------------------------ */
  function initGrainCanvas() {
    const canvas = document.getElementById('ambient-grain-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const size = 140;
    canvas.width = size;
    canvas.height = size;

    let lastTick = 0;
    function renderGrain(ts) {
      if (ts - lastTick > 140) {
        lastTick = ts;
        const imgData = ctx.createImageData(size, size);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          data[i] = v;
          data[i + 1] = v - 6;
          data[i + 2] = v - 14;
          data[i + 3] = 28;
        }
        ctx.putImageData(imgData, 0, 0);
      }
      window.requestAnimationFrame(renderGrain);
    }
    window.requestAnimationFrame(renderGrain);
  }

  /* ------------------------------------------------------------------------
     2. OPENING SUNLIT APERTURE CURTAIN
     ------------------------------------------------------------------------ */
  function initApertureCurtain() {
    const curtain = document.getElementById('aperture-curtain');
    if (!curtain) {
      document.body.classList.add('is-revealed');
      return;
    }

    if (prefersReducedMotion) {
      curtain.classList.add('is-done');
      document.body.classList.add('is-revealed');
      return;
    }

    let dismissed = false;
    function openCurtain() {
      if (dismissed) return;
      dismissed = true;
      curtain.classList.add('is-opening');
      document.body.classList.add('is-revealed');
      window.setTimeout(() => {
        curtain.classList.add('is-done');
      }, 720);
    }

    curtain.addEventListener('click', openCurtain, { once: true });
    window.addEventListener('keydown', openCurtain, { once: true });
    window.addEventListener('wheel', openCurtain, { once: true, passive: true });
    window.addEventListener('touchstart', openCurtain, { once: true, passive: true });
    window.setTimeout(openCurtain, 280);
  }

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL STATE, MOBILE DRAWER & FLOATING ACTION BAR
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const mobileBar = document.getElementById('mobile-bar');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileClose = document.getElementById('mobile-drawer-close');

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 30);
      if (mobileBar) mobileBar.classList.toggle('is-visible', y > 420);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setMobileMenu(open) {
      if (!mobileDrawer || !menuToggle) return;
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.contains('is-open');
        setMobileMenu(!isOpen);
      });
    }

    if (mobileClose) {
      mobileClose.addEventListener('click', () => setMobileMenu(false));
    }

    document.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    // Footer portfolio filter quick jumps
    document.querySelectorAll('[data-jump-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.getAttribute('data-jump-filter');
        if (cat) applyPortfolioFilter(cat);
      });
    });

    // Close mobile drawer when booking opens from inside it
    const mobileDrawerBook = document.getElementById('btn-mobile-drawer-book');
    if (mobileDrawerBook) {
      mobileDrawerBook.addEventListener('click', () => setMobileMenu(false));
    }
  }

  /* ------------------------------------------------------------------------
     4. HERO CHAPTER SWITCHER & SUBTLE DESKTOP PARALLAX
     ------------------------------------------------------------------------ */
  function initHero() {
    const chapterBtns = document.querySelectorAll('[data-hero-chapter]');
    const primaryImgs = document.querySelectorAll('[data-hero-primary]');
    const secondaryImgs = document.querySelectorAll('[data-hero-secondary]');
    const captionEl = document.getElementById('hero-primary-caption');

    function setChapter(idx) {
      activeHeroChapter = idx;
      chapterBtns.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      primaryImgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
      secondaryImgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
      if (captionEl && HERO_CHAPTERS[idx]) {
        captionEl.textContent = HERO_CHAPTERS[idx].caption;
      }
    }

    chapterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-hero-chapter'));
        setChapter(idx);
        if (heroTimer) {
          window.clearInterval(heroTimer);
          heroTimer = null;
        }
      });
    });

    if (!prefersReducedMotion) {
      heroTimer = window.setInterval(() => {
        setChapter((activeHeroChapter + 1) % HERO_CHAPTERS.length);
      }, 6500);

      // Gentle magnetic depth parallax on desktop pointer move
      const stage = document.getElementById('hero-parallax-stage');
      const secondaryCard = document.getElementById('hero-secondary-card');
      if (stage && secondaryCard && window.matchMedia('(pointer: fine)').matches) {
        stage.addEventListener('mousemove', (e) => {
          const rect = stage.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          secondaryCard.style.transform = `translate3d(${(relX * -14).toFixed(1)}px, ${(relY * -12).toFixed(1)}px, 0)`;
        });
        stage.addEventListener('mouseleave', () => {
          secondaryCard.style.transform = 'translate3d(0, 0, 0)';
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. 35MM DARKROOM FILMSTRIP REEL (DRAG, SWIPE, ARROW CONTROLS)
     ------------------------------------------------------------------------ */
  function initFilmstrip() {
    const track = document.getElementById('filmstrip-track');
    const prevBtn = document.getElementById('filmstrip-prev');
    const nextBtn = document.getElementById('filmstrip-next');
    if (!track) return;

    const reelItems = PORTFOLIO.filter((item) => item.featuredReel);
    track.innerHTML = reelItems
      .map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const wideClass = item.layout === 'wide' ? ' film-frame--wide' : '';
        return `
          <button type="button" class="film-frame${wideClass}" data-reel-id="${item.id}" aria-label="View ${item.title} in lightbox">
            <div class="film-frame__top">
              <span>FRAME ${num}A</span>
              <span>${item.location}</span>
            </div>
            <div class="film-frame__media">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" />
            </div>
            <div class="film-frame__bottom">
              <h3 class="film-frame__title">${item.title}</h3>
              <span class="film-frame__meta">${item.categoryLabel}</span>
            </div>
          </button>
        `;
      })
      .join('');

    // Drag to scroll on desktop
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let draggedDistance = 0;

    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      isDown = true;
      draggedDistance = 0;
      startX = e.clientX;
      scrollStart = track.scrollLeft;
      track.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      draggedDistance = Math.abs(dx);
      track.scrollLeft = scrollStart - dx * 1.15;
    });

    window.addEventListener('pointerup', () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
    });

    track.addEventListener('click', (e) => {
      if (draggedDistance > 8) {
        e.preventDefault();
        return;
      }
      const btn = e.target.closest('[data-reel-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-reel-id');
      const idx = PORTFOLIO.findIndex((item) => item.id === id);
      if (idx >= 0) openLightbox(PORTFOLIO, idx);
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -380, behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 380, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. EDITORIAL PORTFOLIO GRID & CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  function renderPortfolioGrid() {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    // Populate filter counts
    const counts = { all: PORTFOLIO.length, newborn: 0, maternity: 0, milestones: 0, family: 0 };
    PORTFOLIO.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });
    document.querySelectorAll('[data-count]').forEach((el) => {
      const key = el.getAttribute('data-count');
      if (counts[key] !== undefined) el.textContent = `(${counts[key]})`;
    });

    grid.innerHTML = PORTFOLIO.map((item, idx) => {
      const spanClass =
        item.layout === 'panorama'
          ? ' gallery-card--panorama'
          : item.layout === 'wide'
            ? ' gallery-card--wide'
            : '';
      return `
        <article class="gallery-card${spanClass}" data-category="${item.category}" data-portfolio-idx="${idx}">
          <button type="button" class="gallery-card__trigger" data-open-lightbox="${item.id}" aria-label="Open ${item.title} full screen">
            <div class="gallery-card__media">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" />
              <div class="gallery-card__overlay">
                <span class="gallery-card__zoom">View Print</span>
              </div>
            </div>
            <div class="gallery-card__meta">
              <h3 class="gallery-card__title">${item.title}</h3>
              <span class="gallery-card__tag">${item.categoryLabel}</span>
            </div>
            <p class="gallery-card__sub">${item.location} &middot; ${item.light}</p>
          </button>
        </article>
      `;
    }).join('');

    grid.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-lightbox]');
      if (!trigger) return;
      const id = trigger.getAttribute('data-open-lightbox');
      const visibleList =
        activeFilter === 'all' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === activeFilter);
      const idx = visibleList.findIndex((p) => p.id === id);
      if (idx >= 0) openLightbox(visibleList, idx);
    });

    document.querySelectorAll('[data-filter]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.getAttribute('data-filter');
        if (cat) applyPortfolioFilter(cat);
      });
    });
  }

  function applyPortfolioFilter(category) {
    activeFilter = category;
    document.querySelectorAll('[data-filter]').forEach((tab) => {
      const isMatch = tab.getAttribute('data-filter') === category;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    const cards = document.querySelectorAll('#portfolio-grid .gallery-card');
    cards.forEach((card) => {
      const match = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('is-hidden', !match);
    });
  }

  /* ------------------------------------------------------------------------
     7. FULL-SCREEN ARCHIVAL LIGHTBOX (KEYBOARD + TOUCH SWIPE)
     ------------------------------------------------------------------------ */
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMeta = document.getElementById('lightbox-meta');
  const lightboxCounter = document.getElementById('lightbox-counter');

  function updateLightboxView() {
    const item = activeLightboxList[activeLightboxIndex];
    if (!item || !lightboxImg) return;
    lightboxImg.style.opacity = '0.35';
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxImg.onload = () => {
      lightboxImg.style.opacity = '1';
    };
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxMeta) lightboxMeta.textContent = `${item.categoryLabel} · ${item.location} · ${item.light}`;
    if (lightboxCounter) {
      const cur = String(activeLightboxIndex + 1).padStart(2, '0');
      const tot = String(activeLightboxList.length).padStart(2, '0');
      lightboxCounter.textContent = `FRAME ${cur} / ${tot}`;
    }
  }

  function openLightbox(list, index) {
    if (!lightboxEl) return;
    activeLightboxList = list;
    activeLightboxIndex = index;
    updateLightboxView();
    lightboxEl.classList.add('is-open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function initLightbox() {
    if (!lightboxEl) return;
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const inquireBtn = document.getElementById('lightbox-inquire');
    const stage = document.getElementById('lightbox-stage');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
        updateLightboxView();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxList.length;
        updateLightboxView();
      });
    }
    if (inquireBtn) {
      inquireBtn.addEventListener('click', () => {
        const item = activeLightboxList[activeLightboxIndex];
        closeLightbox();
        const mapCategory = {
          newborn: 'Newborn Studio',
          maternity: 'Maternity Editorial',
          milestones: 'Milestone & Cake Smash',
          family: 'Family & Motherhood',
        };
        openBookingDrawer({
          sessionType: (item && mapCategory[item.category]) || 'Newborn Studio',
          note: item ? `Inspired by "${item.title}" (${item.location} · ${item.light}).` : '',
        });
      });
    }

    // Touch swipe navigation on mobile
    if (stage) {
      let touchStartX = 0;
      stage.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );
      stage.addEventListener(
        'touchend',
        (e) => {
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 48) {
            if (dx > 0) {
              activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
            } else {
              activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxList.length;
            }
            updateLightboxView();
          }
        },
        { passive: true }
      );
    }

    // Click dark backdrop to close
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl || e.target === stage) closeLightbox();
    });

    window.addEventListener('keydown', (e) => {
      if (!lightboxEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
        updateLightboxView();
      }
      if (e.key === 'ArrowRight') {
        activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxList.length;
        updateLightboxView();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. SCROLL-DRIVEN KINETIC TIMELINE & LIGHT EXPLORER
     ------------------------------------------------------------------------ */
  function initExperience() {
    const timelineWrap = document.getElementById('experience-timeline');
    const svgPath = document.getElementById('timeline-svg-progress');
    const steps = document.querySelectorAll('[data-timeline-step]');

    if (timelineWrap && svgPath) {
      const length = svgPath.getTotalLength();
      svgPath.style.strokeDasharray = `${length}`;
      svgPath.style.strokeDashoffset = `${length}`;

      function updateTimelineScroll() {
        const rect = timelineWrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / (rect.height || 1)));
        svgPath.style.strokeDashoffset = String(length * (1 - progress));

        steps.forEach((step, idx) => {
          const threshold = idx / Math.max(1, steps.length);
          step.classList.toggle('is-active', progress >= threshold * 0.85);
        });
      }

      window.addEventListener('scroll', updateTimelineScroll, { passive: true });
      updateTimelineScroll();
    }

    // Light & Atmosphere Mood Explorer
    const moodBtns = document.querySelectorAll('[data-mood]');
    const moodImg = document.getElementById('mood-stage-img');
    const moodQuote = document.getElementById('mood-quote');
    const moodBestFor = document.getElementById('mood-best-for');
    const moodTiming = document.getElementById('mood-timing');
    const moodSwatches = document.getElementById('mood-swatches');

    moodBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-mood');
        const data = MOODS[key];
        if (!data) return;

        moodBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        if (moodImg) {
          moodImg.classList.add('is-swapping');
          window.setTimeout(() => {
            moodImg.src = data.img;
            moodImg.alt = data.alt;
            moodImg.classList.remove('is-swapping');
          }, 180);
        }
        if (moodQuote) moodQuote.textContent = data.quote;
        if (moodBestFor) moodBestFor.textContent = data.bestFor;
        if (moodTiming) moodTiming.textContent = data.timing;
        if (moodSwatches) {
          moodSwatches.innerHTML = data.swatches
            .map(
              (s) =>
                `<span class="swatch-dot" style="background:${s.hex};" title="${s.title}"></span>`
            )
            .join('');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE SESSION PLANNER & INVESTMENT ESTIMATOR
     ------------------------------------------------------------------------ */
  function initSessionPlanner() {
    const sessionBtns = document.querySelectorAll('[data-session]');
    const settingBtns = document.querySelectorAll('[data-setting]');
    const seasonBtns = document.querySelectorAll('[data-season]');
    const addonBtns = document.querySelectorAll('[data-addon]');
    const carryBtn = document.getElementById('btn-carry-plan');

    const dossierName = document.getElementById('dossier-name');
    const dossierTotal = document.getElementById('dossier-total');
    const dossierSetting = document.getElementById('dossier-setting');
    const dossierSeason = document.getElementById('dossier-season');
    const dossierWindow = document.getElementById('dossier-window');
    const dossierIncludes = document.getElementById('dossier-includes');
    const dossierAddons = document.getElementById('dossier-addons');

    function getPlanSummary() {
      const plan = SESSION_PLANS[plannerState.sessionKey] || SESSION_PLANS.newborn;
      let addonSum = 0;
      const addonNames = [];
      plannerState.addons.forEach((val) => {
        addonSum += val.price;
        addonNames.push(val.label);
      });
      const total = plan.basePrice + addonSum;
      return {
        plan,
        total,
        addonNames,
        summaryText: `${plan.name} · ${plannerState.setting} (${plannerState.season}) · Est. $${total} CAD*${
          addonNames.length ? ` · Add-ons: ${addonNames.join(', ')}` : ''
        }`,
      };
    }

    function renderDossier() {
      const { plan, total, addonNames } = getPlanSummary();
      if (dossierName) dossierName.textContent = plan.name;
      if (dossierTotal) dossierTotal.textContent = `$${total.toLocaleString('en-CA')}`;
      if (dossierSetting) dossierSetting.textContent = plannerState.setting;
      if (dossierSeason) dossierSeason.textContent = plannerState.season;
      if (dossierWindow) dossierWindow.textContent = plan.window;
      if (dossierIncludes) dossierIncludes.textContent = plan.includes;
      if (dossierAddons) dossierAddons.textContent = addonNames.length ? addonNames.join(', ') : 'None selected';
    }

    sessionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        plannerState.sessionKey = btn.getAttribute('data-session');
        sessionBtns.forEach((b) => {
          const sel = b === btn;
          b.classList.toggle('is-selected', sel);
          b.setAttribute('aria-checked', String(sel));
        });
        renderDossier();
      });
    });

    settingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        plannerState.setting = btn.getAttribute('data-setting');
        settingBtns.forEach((b) => {
          const sel = b === btn;
          b.classList.toggle('is-selected', sel);
          b.setAttribute('aria-checked', String(sel));
        });
        renderDossier();
      });
    });

    seasonBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        plannerState.season = btn.getAttribute('data-season');
        seasonBtns.forEach((b) => {
          const sel = b === btn;
          b.classList.toggle('is-selected', sel);
          b.setAttribute('aria-checked', String(sel));
        });
        renderDossier();
      });
    });

    addonBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-addon');
        const price = Number(btn.getAttribute('data-addon-price') || 0);
        const label = btn.getAttribute('data-addon-label') || key;
        if (plannerState.addons.has(key)) {
          plannerState.addons.delete(key);
          btn.classList.remove('is-selected');
          btn.setAttribute('aria-pressed', 'false');
        } else {
          plannerState.addons.set(key, { price, label });
          btn.classList.add('is-selected');
          btn.setAttribute('aria-pressed', 'true');
        }
        renderDossier();
      });
    });

    if (carryBtn) {
      carryBtn.addEventListener('click', () => {
        const { plan, summaryText } = getPlanSummary();
        openBookingDrawer({
          sessionType: plan.selectValue,
          planSummary: summaryText,
          note: `Hi Maddy! We put together a custom session plan: ${summaryText}. We'd love to check your upcoming availability!`,
        });
      });
    }

    renderDossier();
  }

  /* ------------------------------------------------------------------------
     10. CLIENT LOVE NOTES DECK
     ------------------------------------------------------------------------ */
  function initLoveNotes() {
    const imgEl = document.getElementById('lovenote-img');
    const tagEl = document.getElementById('lovenote-tag');
    const quoteEl = document.getElementById('lovenote-quote');
    const authorEl = document.getElementById('lovenote-author');
    const locEl = document.getElementById('lovenote-loc');
    const dotsEl = document.getElementById('lovenote-dots');
    const prevBtn = document.getElementById('lovenote-prev');
    const nextBtn = document.getElementById('lovenote-next');

    if (!dotsEl) return;

    dotsEl.innerHTML = LOVE_NOTES.map(
      (_, idx) =>
        `<button type="button" class="lovenote-dot${idx === 0 ? ' is-active' : ''}" role="tab" aria-selected="${
          idx === 0
        }" aria-label="Read client love note ${idx + 1}" data-lovenote-idx="${idx}"></button>`
    ).join('');

    function setNote(idx) {
      activeLoveNote = (idx + LOVE_NOTES.length) % LOVE_NOTES.length;
      const item = LOVE_NOTES[activeLoveNote];
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        window.setTimeout(() => {
          imgEl.src = item.img;
          imgEl.alt = item.alt;
          imgEl.style.opacity = '1';
        }, 140);
      }
      if (tagEl) tagEl.textContent = item.tag;
      if (quoteEl) quoteEl.textContent = item.quote;
      if (authorEl) authorEl.textContent = item.author;
      if (locEl) locEl.textContent = item.loc;

      dotsEl.querySelectorAll('.lovenote-dot').forEach((d, i) => {
        const active = i === activeLoveNote;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-selected', String(active));
      });
    }

    dotsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lovenote-idx]');
      if (btn) setNote(Number(btn.getAttribute('data-lovenote-idx')));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => setNote(activeLoveNote - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setNote(activeLoveNote + 1));
  }

  /* ------------------------------------------------------------------------
     11. PARENT JOURNAL CARDS & EDITORIAL READER DRAWER
     ------------------------------------------------------------------------ */
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const bookingDrawer = document.getElementById('booking-drawer');
  const journalDrawer = document.getElementById('journal-drawer');

  function closeAllDrawers() {
    [bookingDrawer, journalDrawer].forEach((d) => {
      if (!d) return;
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
    if (drawerBackdrop) {
      drawerBackdrop.classList.remove('is-open');
      drawerBackdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('no-scroll');
  }

  function initJournal() {
    const grid = document.getElementById('journal-grid');
    const readerTitle = document.getElementById('journal-drawer-title');
    const readerBody = document.getElementById('journal-drawer-body');
    const closeBtn = document.getElementById('journal-drawer-close');
    if (!grid) return;

    grid.innerHTML = JOURNAL_ARTICLES.map(
      (art) => `
        <article class="journal-card reveal" data-read-article="${art.id}">
          <div class="journal-card__media">
            <img src="${art.img}" alt="${art.title}" loading="lazy" />
          </div>
          <div class="journal-card__body">
            <span class="journal-card__meta">${art.date}</span>
            <h3 class="journal-card__title">${art.title}</h3>
            <p class="journal-card__excerpt">${art.excerpt}</p>
            <button type="button" class="journal-card__btn" id="read-${art.id}" data-read-article="${art.id}">
              Read Prep Guide &rarr;
            </button>
          </div>
        </article>
      `
    ).join('');

    grid.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-read-article]');
      if (!trigger) return;
      const art = JOURNAL_ARTICLES.find((a) => a.id === trigger.getAttribute('data-read-article'));
      if (!art || !journalDrawer || !readerBody) return;

      if (readerTitle) readerTitle.textContent = art.title;
      readerBody.innerHTML = `
        <p class="article-reader__meta">${art.date}</p>
        <img src="${art.img}" alt="${art.title}" class="article-reader__img" />
        <div class="article-reader__body">${art.body}</div>
        <div style="margin-top:2rem; padding-top:1.5rem; border-top:1px solid var(--border-linen);">
          <button type="button" class="btn btn--primary" id="btn-article-inquire" style="width:100%;">
            Inquire With Maddy About This Session &rarr;
          </button>
        </div>
      `;
      readerBody.scrollTop = 0;

      const artInqBtn = document.getElementById('btn-article-inquire');
      if (artInqBtn) {
        artInqBtn.addEventListener('click', () => {
          closeAllDrawers();
          openBookingDrawer({
            note: `Hi Maddy! I just read "${art.title}" in your journal and would love to inquire about availability.`,
          });
        });
      }

      closeAllDrawers();
      journalDrawer.classList.add('is-open');
      journalDrawer.setAttribute('aria-hidden', 'false');
      if (drawerBackdrop) {
        drawerBackdrop.classList.add('is-open');
        drawerBackdrop.setAttribute('aria-hidden', 'false');
      }
      document.body.classList.add('no-scroll');
    });

    if (closeBtn) closeBtn.addEventListener('click', closeAllDrawers);
  }

  /* ------------------------------------------------------------------------
     12. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     13. BOOKING INQUIRY DRAWER & FORM VALIDATION
     ------------------------------------------------------------------------ */
  function openBookingDrawer(prefill = {}) {
    if (!bookingDrawer) return;
    closeAllDrawers();

    const form = document.getElementById('inquiry-form');
    const successBox = document.getElementById('inquiry-success');
    const planBanner = document.getElementById('booking-plan-banner');
    const planSummaryText = document.getElementById('booking-plan-summary-text');
    const sessionSelect = document.getElementById('inq-session');
    const msgInput = document.getElementById('inq-message');

    if (form) form.hidden = false;
    if (successBox) successBox.hidden = true;

    if (prefill.sessionType && sessionSelect) {
      sessionSelect.value = prefill.sessionType;
    }

    if (prefill.planSummary && planBanner && planSummaryText) {
      planBanner.hidden = false;
      planSummaryText.textContent = prefill.planSummary;
    } else if (planBanner) {
      planBanner.hidden = true;
    }

    if (prefill.note && msgInput) {
      msgInput.value = prefill.note;
    }

    bookingDrawer.classList.add('is-open');
    bookingDrawer.setAttribute('aria-hidden', 'false');
    if (drawerBackdrop) {
      drawerBackdrop.classList.add('is-open');
      drawerBackdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('no-scroll');

    const nameField = document.getElementById('inq-name');
    if (nameField) {
      window.setTimeout(() => nameField.focus(), 320);
    }
  }

  function initBookingDrawer() {
    const closeBtn = document.getElementById('booking-drawer-close');
    const form = document.getElementById('inquiry-form');
    const successBox = document.getElementById('inquiry-success');
    const successFirstName = document.getElementById('success-first-name');
    const summaryPre = document.getElementById('inquiry-success-summary');
    const copyBtn = document.getElementById('btn-copy-summary');
    const resetBtn = document.getElementById('btn-reset-inquiry');

    document.querySelectorAll('[data-open-booking]').forEach((btn) => {
      btn.addEventListener('click', () => openBookingDrawer());
    });

    if (closeBtn) closeBtn.addEventListener('click', closeAllDrawers);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeAllDrawers);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllDrawers();
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('inq-name');
        const emailEl = document.getElementById('inq-email');
        const sessionEl = document.getElementById('inq-session');
        const dateEl = document.getElementById('inq-date');
        const cityEl = document.getElementById('inq-city');
        const msgEl = document.getElementById('inq-message');

        let valid = true;

        function setFieldError(fieldName, message) {
          const wrap = form.querySelector(`[data-field="${fieldName}"]`);
          if (!wrap) return;
          const err = wrap.querySelector('.field__error');
          wrap.classList.toggle('has-error', Boolean(message));
          if (err) err.textContent = message || '';
          if (message) valid = false;
        }

        const nameVal = (nameEl && nameEl.value.trim()) || '';
        const emailVal = (emailEl && emailEl.value.trim()) || '';
        const msgVal = (msgEl && msgEl.value.trim()) || '';

        setFieldError('name', nameVal.length >= 2 ? '' : 'Please share your name.');
        setFieldError(
          'email',
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal) ? '' : 'Please enter a valid email address.'
        );
        setFieldError(
          'message',
          msgVal.length >= 10 ? '' : 'Please tell Maddy a little about your session or due date.'
        );

        if (!valid) return;

        const summaryLines = [
          `Moments by Maddy — Session Inquiry`,
          `-----------------------------------`,
          `Name: ${nameVal}`,
          `Email: ${emailVal}`,
          `Session: ${sessionEl ? sessionEl.value : ''}`,
          `Target Date / Due Date: ${(dateEl && dateEl.value.trim()) || 'Flexible'}`,
          `City / Area: ${(cityEl && cityEl.value.trim()) || 'Durham Region / GTA'}`,
          ``,
          `Notes:`,
          msgVal,
        ].join('\n');

        if (successFirstName) successFirstName.textContent = nameVal.split(/\s+/)[0];
        if (summaryPre) summaryPre.textContent = summaryLines;
        form.hidden = true;
        if (successBox) successBox.hidden = false;
        const drawerBody = bookingDrawer && bookingDrawer.querySelector('.side-drawer__body');
        if (drawerBody) drawerBody.scrollTop = 0;
      });
    }

    if (copyBtn && summaryPre) {
      copyBtn.addEventListener('click', () => {
        const text = summaryPre.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = 'Copied to Clipboard ✓';
            window.setTimeout(() => {
              copyBtn.textContent = 'Copy Inquiry Note';
            }, 2200);
          });
        }
      });
    }

    if (resetBtn && form && successBox) {
      resetBtn.addEventListener('click', () => {
        successBox.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     14. INTERSECTION OBSERVER REVEALS
     ------------------------------------------------------------------------ */
  function initReveals() {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || 900;
      els.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 220) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '220px 0px 220px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    revealVisibleOrPassed();
    window.addEventListener('hashchange', () => {
      window.setTimeout(revealVisibleOrPassed, 60);
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initGrainCanvas();
    initApertureCurtain();
    initNavigation();
    initHero();
    initFilmstrip();
    renderPortfolioGrid();
    initLightbox();
    initExperience();
    initSessionPlanner();
    initLoveNotes();
    initJournal();
    initFaq();
    initBookingDrawer();
    initReveals();
  });
})();
