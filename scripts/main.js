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
      title: 'Cherry Blossom Arrival',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Diffused Morning Window',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Swaddled newborn framed with delicate pink cherry blossom branches on pure white',
    },
    {
      id: 'family-couch',
      src: './assets/images/family-couch.webp',
      title: 'Five on the Bouclé Sofa',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Studio',
      light: 'All-White Daylight',
      layout: 'wide',
      featuredReel: true,
      alt: 'Family of five dressed in crisp ivory and white smiling on cream bouclé sofa',
    },
    {
      id: 'mat-bluffs-sunset',
      src: './assets/images/mat-bluffs-sunset.webp',
      title: 'Big Brother on the Bluffs',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Scarborough Bluffs',
      light: 'Lake Ontario Sunset',
      layout: 'wide',
      featuredReel: true,
      alt: 'Expecting couple walking along Scarborough Bluffs beach at sunset with their dog',
    },
    {
      id: 'cake-one-blocks',
      src: './assets/images/cake-one-blocks.webp',
      title: 'Twelve Months Tall',
      category: 'milestones',
      categoryLabel: 'Cake Smash',
      location: 'Pickering Studio',
      light: 'Crisp Studio Daylight',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Joyful one-year-old in white tulle dress stacking wooden ONE blocks beneath linen bunting',
    },
    {
      id: 'nb-floral-crown',
      src: './assets/images/nb-floral-crown.webp',
      title: 'Eight Days New',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Soft Overhead Light',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Sleeping newborn wearing white knit romper and delicate ivory floral crown',
    },
    {
      id: 'mat-orchid',
      src: './assets/images/mat-orchid.webp',
      title: 'Orchid & Window Light',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Pickering Studio',
      light: 'Backlit Editorial',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Fine-art backlit studio maternity portrait in draped ivory gown holding white orchid',
    },
    {
      id: 'detail-hand-ring',
      src: './assets/images/detail-hand-ring.webp',
      title: 'Wrapped Around Your Finger',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Close-Up Natural Light',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Tiny newborn hand grasping a parent finger with engagement ring visible',
    },
    {
      id: 'mat-bw-couple',
      src: './assets/images/mat-bw-couple.webp',
      title: 'Just Before Three',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Pickering Studio',
      light: '35mm-Style B&W',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Intimate black and white couple maternity portrait in minimalist studio',
    },
    {
      id: 'cake-white-smash',
      src: './assets/images/cake-white-smash.webp',
      title: 'Two Hands in Buttercream',
      category: 'milestones',
      categoryLabel: 'Cake Smash',
      location: 'Pickering Studio',
      light: 'Bright Studio Light',
      layout: 'portrait',
      featuredReel: true,
      alt: 'One-year-old girl in white lace dress reaching playfully for minimalist white birthday cake',
    },
    {
      id: 'family-minimal-white',
      src: './assets/images/family-minimal-white.webp',
      title: 'Barefoot & In White',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Studio',
      light: 'High-Key Daylight',
      layout: 'wide',
      featuredReel: false,
      alt: 'Minimalist all-white studio family portrait in coordinated cream wardrobe',
    },
    {
      id: 'nb-lace-bonnet',
      src: './assets/images/nb-lace-bonnet.webp',
      title: 'Sunday Lace & Soft Sleep',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Window-Lit Fine Art',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Sleeping newborn in heirloom white lace bonnet and dress on pure white',
    },
    {
      id: 'mat-beach-bouquet',
      src: './assets/images/mat-beach-bouquet.webp',
      title: 'Lake Breeze & Wildflowers',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Scarborough Bluffs',
      light: 'Golden Hour',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Sunset beach maternity portrait in ribbed white dress holding wildflower bouquet',
    },
    {
      id: 'cake-oatmeal-crown',
      src: './assets/images/cake-oatmeal-crown.webp',
      title: 'The Birthday Boy',
      category: 'milestones',
      categoryLabel: 'Cake Smash',
      location: 'Pickering Studio',
      light: 'Clean Morning Light',
      layout: 'portrait',
      featuredReel: false,
      alt: 'One-year-old boy wearing oatmeal linen overalls and minimalist birthday crown',
    },
    {
      id: 'family-siblings',
      src: './assets/images/family-siblings.webp',
      title: 'Built-In Best Friends',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Studio',
      light: 'Warm Window Light',
      layout: 'portrait',
      featuredReel: true,
      alt: 'Tender sibling embrace on cream textured blanket in warm natural light',
    },
    {
      id: 'nb-woven-basket',
      src: './assets/images/nb-woven-basket.webp',
      title: 'Curled Up in Wicker',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Soft Studio Light',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Newborn in white knit bonnet curled peacefully inside woven basket',
    },
    {
      id: 'cake-balloons',
      src: './assets/images/cake-balloons.webp',
      title: 'Balloons & Frosting Smiles',
      category: 'milestones',
      categoryLabel: 'Cake Smash',
      location: 'Pickering Studio',
      light: 'Bright Studio Light',
      layout: 'wide',
      featuredReel: false,
      alt: 'First birthday cake smash celebration framed with soft blue and white balloons',
    },
    {
      id: 'mat-cream-knit',
      src: './assets/images/mat-cream-knit.webp',
      title: 'Thirty-Two Weeks in Knit',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Pickering Studio',
      light: 'Sculpted Side Light',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Minimalist maternity silhouette in cream knit sweater against light studio wall',
    },
    {
      id: 'family-embrace',
      src: './assets/images/family-embrace.webp',
      title: 'Right Where They Belong',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Studio',
      light: 'Natural Daylight',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Warm candid parent and child embrace wearing white against neutral backdrop',
    },
    {
      id: 'nb-blush-wrap',
      src: './assets/images/nb-blush-wrap.webp',
      title: 'Pink Swaddle, Deep Sleep',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Pure White Daylight',
      layout: 'portrait',
      featuredReel: false,
      alt: 'Newborn in soft blush knit wrap resting peacefully on bright white backdrop',
    },
    {
      id: 'detail-baby-fingers',
      src: './assets/images/detail-baby-fingers.webp',
      title: 'Smaller Than Your Thumb',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Film-Grain B&W',
      layout: 'panorama',
      featuredReel: true,
      alt: 'Delicate black and white macro photograph of tiny baby fingers resting on white fabric',
    },
  ];

  /* ------------------------------------------------------------------------
     HERO LIVING KEEPSAKE PRINTS (5 Fanned Studio Prints + Tucked Macro Proof)
     ------------------------------------------------------------------------ */
  const HERO_KEEPSAKE_PRINTS = [
    {
      id: 'hero-bw-family',
      src: './assets/images/hero-bw-family.webp',
      title: 'Maddy & Her Two Kids, Nose to Nose',
      caption: 'Maddy & her two kids, nose to nose',
      stamp: '01 · Pickering Studio · 35mm B&W',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Studio',
      light: '35mm-Style B&W',
      alt: 'Film-grain black and white portrait of Maddy smiling nose-to-nose with her son and daughter on a studio bench',
    },
    {
      id: 'family-couch',
      src: './assets/images/family-couch.webp',
      title: 'Morning Sun on Cream Bouclé',
      caption: 'Morning sun on cream bouclé',
      stamp: '02 · Pickering Studio · Daylight',
      category: 'family',
      categoryLabel: 'Family',
      location: 'Pickering Studio',
      light: 'All-White Daylight',
      alt: 'Sunlit all-white Pickering studio family portrait dressed in ivory on a cream bouclé couch',
    },
    {
      id: 'nb-cherry-blossom',
      src: './assets/images/nb-cherry-blossom.webp',
      title: 'Cherry Blossoms & Eight Days New',
      caption: 'Cherry blossoms & eight days new',
      stamp: '03 · Pickering Studio · Newborn',
      category: 'newborn',
      categoryLabel: 'Newborn',
      location: 'Pickering Studio',
      light: 'Diffused Morning Window',
      alt: 'Swaddled newborn framed with delicate pink cherry blossom branches on pure white',
    },
    {
      id: 'mat-bluffs-sunset',
      src: './assets/images/mat-bluffs-sunset.webp',
      title: '30 Min to Sunset With Big Brother',
      caption: '30 min to sunset with big brother',
      stamp: '04 · Scarborough Bluffs · Golden Hour',
      category: 'maternity',
      categoryLabel: 'Maternity',
      location: 'Scarborough Bluffs',
      light: 'Lake Ontario Sunset',
      alt: 'Golden-hour maternity shoreline walk at Scarborough Bluffs with expecting parents and their dog',
    },
    {
      id: 'cake-one-blocks',
      src: './assets/images/cake-one-blocks.webp',
      title: 'Twelve Months Tall & Wooden Blocks',
      caption: 'Twelve months tall & wooden blocks',
      stamp: '05 · Pickering Studio · First Year',
      category: 'milestones',
      categoryLabel: 'Cake Smash',
      location: 'Pickering Studio',
      light: 'Crisp Studio Daylight',
      alt: 'Joyful one-year-old in white tulle dress stacking wooden ONE blocks beneath linen bunting',
    },
  ];

  const HERO_PEEK_PRINT = {
    id: 'detail-hand-ring',
    src: './assets/images/detail-hand-ring.webp',
    title: 'Wrapped Around Your Finger',
    caption: 'Wrapped around your finger',
    stamp: 'Studio Proof · Macro',
    category: 'newborn',
    categoryLabel: 'Newborn',
    location: 'Pickering Studio',
    light: 'Close-Up Natural Light',
    alt: 'Close-up of a newborn baby’s tiny hand gently holding a parent’s finger',
  };

  const HERO_LIGHTBOX_LIST = [...HERO_KEEPSAKE_PRINTS, HERO_PEEK_PRINT];

  /* ------------------------------------------------------------------------
     LIGHT & ATMOSPHERE MOODS
     ------------------------------------------------------------------------ */
  const MOODS = {
    studio: {
      img: './assets/images/family-couch.webp',
      alt: 'Sunlit all-white studio portrait on cream bouclé sofa with classic wainscoting',
      quote:
        '“Morning sun across white wainscoting and cream bouclé—bright, clean, and distraction-free in any Ontario winter or summer.”',
      bestFor: 'Newborns, First Birthdays & Studio Maternity',
      timing: '10:00 AM – 2:00 PM · All Year',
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
        '“Warm amber light skimming Lake Ontario and the Scarborough Bluffs—wind in your hair, bare feet in the sand, and room for kids to run.”',
      bestFor: 'Outdoor Maternity, Families & Pups Welcome',
      timing: '60–90 min before sunset · May–Oct',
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
        '“Just eye contact, tiny fingers, and classic film grain—the frames that still stop you in the hallway twenty years from now.”',
      bestFor: 'Motherhood, Couple Maternity & Newborn Details',
      timing: 'Woven into every single gallery',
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
      includes: '20 edited digitals + wraps & styling guide',
    },
    maternity: {
      name: 'Maternity Portraits',
      selectValue: 'Maternity Portraits',
      basePrice: 425,
      window: 'Best between 28–34 weeks',
      includes: '15 edited digitals · studio or Bluffs',
    },
    milestones: {
      name: 'First Birthday & Cake Smash',
      selectValue: 'First Birthday & Cake Smash',
      basePrice: 450,
      window: 'Book 6–8 weeks before turning one',
      includes: '18 edited digitals + ONE blocks & white set',
    },
    family: {
      name: 'Family & Motherhood',
      selectValue: 'Family & Motherhood',
      basePrice: 475,
      window: 'Year-round studio or May–Oct sunsets',
      includes: '20 edited digitals + wardrobe guide',
    },
    bundle: {
      name: 'Bump to Baby (Maternity + Newborn)',
      selectValue: 'Bump to Baby Bundle',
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
        '“My three-year-old never sits still for anyone, and somehow Maddy had him giggling on the white couch in five minutes flat. For the first time since having kids, I actually love how I look in our family photos.”',
      author: 'The S. Family',
      loc: 'Pickering, ON · Sample Parent Note',
    },
    {
      img: './assets/images/nb-sleeping-knit.webp',
      alt: 'Peaceful sleeping newborn in white knit sweater',
      tag: 'Newborn Studio Session · Durham Region',
      quote:
        '“At nine days postpartum I was running on two hours of sleep and almost cried walking in—Maddy handed me water, told me to sit back, and settled our daughter like magic. Every single frame is hanging in our hallway.”',
      author: 'Priya & Arjun',
      loc: 'Ajax, ON · Sample Parent Note',
    },
    {
      img: './assets/images/mat-bluffs-sunset.webp',
      alt: 'Golden-hour Scarborough Bluffs maternity portrait with dog',
      tag: 'Golden-Hour Maternity · Scarborough Bluffs',
      quote:
        '“My husband hates getting his photo taken and our golden retriever has zero chill, yet Maddy made the Bluffs feel like an easy evening walk. Seeing that sunset light around our bump still gives me chills.”',
      author: 'Maya & Devon',
      loc: 'Scarborough, ON · Sample Parent Note',
    },
    {
      img: './assets/images/cake-white-smash.webp',
      alt: 'Baby girl reaching joyfully for minimalist white birthday cake',
      tag: 'First Birthday Cake Smash · GTA',
      quote:
        '“No loud backdrops, no clutter—just bright white light, wooden ONE blocks, and our daughter’s frosting-covered grin. Maddy caught every squished cheek and belly laugh before the sugar crash even hit.”',
      author: 'Nisha K.',
      loc: 'Markham, ON · Sample Parent Note',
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
        'Why weeks 28 to 34 are the sweet spot—round bump, comfortable shoes, and energy left for a Bluffs sunset walk.',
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
        'Why room-temperature buttercream beats fondant, when to schedule around naps, and how to get real belly laughs.',
      body: `
        <p>Turning one is a whirlwind milestone—and a minimalist, sunlit studio cake smash keeps the focus right where it belongs: on your baby’s curious expressions, chubby fingers, and pure joy.</p>
        <h4>Four Gentle Tips for a Happy Smash</h4>
        <ul>
          <li><strong>Schedule Around Morning Nap:</strong> Book right after your baby’s first nap when they are rested and curious.</li>
          <li><strong>Soft Whipped or Buttercream Frosting:</strong> Skip fondant! Soft ivory buttercream at room temperature lets tiny hands dive right in.</li>
          <li><strong>Do a Mini Practice Taste:</strong> Let your baby touch a spoonful of yogurt or whipped cream a few days prior so new textures feel fun, not startling.</li>
          <li><strong>Clean Portraits First:</strong> We always capture clean milestone portraits with wooden ONE blocks and family cuddles <em>before</em> the cake comes out!</li>
        </ul>
      `,
    },
    {
      id: 'newborn-shoot-prep',
      date: 'February 2025 · Newborn Guide',
      title: 'How to Prepare for Your Newborn Shoot',
      img: './assets/images/detail-newborn-feet.webp',
      excerpt:
        'What to dress baby in for the car ride, why you can leave props at home, and how to survive a 10-day-old morning outing.',
      body: `
        <p>Stepping out of the house with a brand-new baby can feel daunting, which is why Maddy’s Pickering studio is kept warm, calm, and stocked with neutral wraps, knit rompers, and organic baskets.</p>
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
        'How we capture big siblings—and four-legged firstborns—meeting the new baby without a single forced “say cheese.”',
      body: `
        <p>Watching your older child or family pup gently lean in to meet their newest sibling is one of the most moving moments a parent will ever witness.</p>
        <h4>Keeping Sibling Moments Natural</h4>
        <ul>
          <li><strong>Start With Connection Early:</strong> We capture sibling and family snuggles near the start of your session while toddlers have fresh curiosity and energy.</li>
          <li><strong>Zero Forced Smiles:</strong> Instead of asking little ones to say “cheese,” we invite soft whispers, counting tiny toes, and kissing baby’s forehead.</li>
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
        'An honest Ontario parent rundown on OHIP-covered midwifery vs. OB care across Durham Region and the GTA.',
      body: `
        <p>In Ontario, expecting families covered by OHIP have the wonderful choice between a registered Midwife or an Obstetrician (OB/GYN)—and understanding how each supports your birth preferences brings tremendous peace of mind.</p>
        <h4>Key Differences in Ontario</h4>
        <ul>
          <li><strong>Midwifery Care:</strong> Continuity with a small team of midwives, longer, relaxed prenatal visits, choice of hospital or home birth, and home postpartum check-ins during baby’s first weeks.</li>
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
    setting: 'Pickering White Studio',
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
     2. INSTANT NON-BLOCKING ARRIVAL REVEAL
     ------------------------------------------------------------------------ */
  function initInstantArrivalReveal() {
    const stage = document.getElementById('keepsake-stage');
    if (prefersReducedMotion) {
      document.body.classList.add('is-revealed');
      if (stage) stage.classList.add('has-arrived');
      return;
    }

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.body.classList.add('is-revealed');
      });
    });

    if (stage) {
      window.setTimeout(() => {
        stage.classList.add('has-arrived');
      }, 1150);
    }
  }

  /* ------------------------------------------------------------------------
     2B. LAYER 1: VOLUMETRIC MORNING WINDOW-LIGHT & GOLDEN BOKEH CANVAS
     ------------------------------------------------------------------------ */
  function initSunlitAtmosphere() {
    const heroEl = document.getElementById('hero');
    const canvas = document.getElementById('sunlit-atmosphere-canvas');
    if (!heroEl || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let motes = [];
    let rafId = null;
    let isHeroVisible = true;
    let startTime = null;
    let lastFrameTime = null;

    // Smooth fine-pointer parallax state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currMouseX = 0;
    let currMouseY = 0;

    // 4 Georgian studio window-pane shafts angling down-left (-26 deg)
    const SHAFTS = [
      { xFrac: 0.56, wFrac: 0.088, baseAlpha: 0.17, period: 9.5, phase: 0.4, sway: 9 },
      { xFrac: 0.69, wFrac: 0.128, baseAlpha: 0.25, period: 11.8, phase: 2.1, sway: 10 },
      { xFrac: 0.85, wFrac: 0.115, baseAlpha: 0.23, period: 13.4, phase: 4.3, sway: 8 },
      { xFrac: 0.99, wFrac: 0.095, baseAlpha: 0.18, period: 15.1, phase: 5.5, sway: 10 },
    ];

    function pickMoteColor() {
      const r = Math.random();
      if (r < 0.45) return { h: 38, s: 74, l: 82 }; // Sunlit Champagne
      if (r < 0.75) return { h: 33, s: 58, l: 74 }; // Golden-Hour Honey
      if (r < 0.9) return { h: 9, s: 42, l: 80 };   // Orchid Blush
      return { h: 42, s: 60, l: 96 };               // Luminous Ivory
    }

    function createMotes(w, h) {
      const count = w >= 980 ? 28 : 14;
      const list = [];
      for (let i = 0; i < count; i += 1) {
        const tierRoll = i / count;
        let tier = 'far';
        let depth = 0.25 + Math.random() * 0.2;
        let radius = 2 + Math.random() * 2.5;
        let alpha = 0.14 + Math.random() * 0.1;
        let vy = -(4 + Math.random() * 4);

        if (tierRoll >= 0.45 && tierRoll < 0.83) {
          tier = 'mid';
          depth = 0.5 + Math.random() * 0.25;
          radius = 6 + Math.random() * 6;
          alpha = 0.15 + Math.random() * 0.11;
          vy = -(6 + Math.random() * 5);
        } else if (tierRoll >= 0.83) {
          tier = 'near';
          depth = 0.8 + Math.random() * 0.2;
          radius = 16 + Math.random() * 12;
          alpha = 0.06 + Math.random() * 0.07;
          vy = -(8 + Math.random() * 6);
        }

        // Bias 70% of motes toward sunlit right & upper-center two-thirds
        const inSunbeam = Math.random() < 0.7;
        const x = inSunbeam ? (0.28 + Math.random() * 0.72) * w : Math.random() * w;
        const y = Math.random() * h;

        list.push({
          tier,
          depth,
          radius,
          alpha,
          vy,
          x,
          y,
          swayAmp: 6 + Math.random() * 14,
          swaySpeed: 0.35 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.5 + Math.random() * 0.7,
          color: pickMoteColor(),
        });
      }
      return list;
    }

    function resizeCanvas() {
      const nextW = Math.max(1, heroEl.clientWidth);
      const nextH = Math.max(1, heroEl.clientHeight);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const bucketChanged = (width >= 980) !== (nextW >= 980) || motes.length === 0;

      width = nextW;
      height = nextH;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (bucketChanged) {
        motes = createMotes(width, height);
      }

      if (prefersReducedMotion) {
        drawFrame(1400, 0);
      }
    }

    function drawShafts(tSec, bloom) {
      const angleRad = (-26 * Math.PI) / 180;
      const beamLen = Math.hypot(width, height) * 1.15;

      for (let i = 0; i < SHAFTS.length; i += 1) {
        const s = SHAFTS[i];
        const wave = Math.sin((tSec * Math.PI * 2) / s.period + s.phase);
        const alpha = s.baseAlpha * (0.84 + 0.16 * wave) * bloom;
        const swayX = Math.cos((tSec * Math.PI * 2) / (s.period * 1.15) + s.phase) * s.sway;
        const originX = s.xFrac * width + swayX + currMouseX * -16;
        const originY = -height * 0.12;
        const beamW = Math.max(46, s.wFrac * width);

        ctx.save();
        ctx.translate(originX, originY);
        ctx.rotate(angleRad);

        // Soft lengthwise golden gradient
        const lenGrad = ctx.createLinearGradient(0, 0, 0, beamLen);
        lenGrad.addColorStop(0, `hsla(38, 76%, 91%, ${(alpha * 0.95).toFixed(3)})`);
        lenGrad.addColorStop(0.32, `hsla(33, 62%, 85%, ${(alpha * 0.56).toFixed(3)})`);
        lenGrad.addColorStop(0.68, `hsla(9, 44%, 83%, ${(alpha * 0.18).toFixed(3)})`);
        lenGrad.addColorStop(1, 'hsla(36, 40%, 96%, 0)');

        // Feather beam softly using layered horizontal passes for sunlit window glass realism
        ctx.fillStyle = lenGrad;
        ctx.globalAlpha = 0.45;
        ctx.fillRect(-beamW * 0.72, 0, beamW * 1.44, beamLen);
        ctx.globalAlpha = 0.7;
        ctx.fillRect(-beamW * 0.48, 0, beamW * 0.96, beamLen);
        ctx.globalAlpha = 1;
        ctx.fillRect(-beamW * 0.28, 0, beamW * 0.56, beamLen);

        ctx.restore();
      }
    }

    function drawMotes(tSec, dtSec, bloom) {
      const pad = 32;
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        if (dtSec > 0) {
          m.y += m.vy * dtSec;
          if (m.y < -pad) {
            m.y = height + pad;
            m.x = Math.random() < 0.7 ? (0.28 + Math.random() * 0.72) * width : Math.random() * width;
          }
          if (m.x < -pad) m.x = width + pad;
          if (m.x > width + pad) m.x = -pad;
        }

        const sway = Math.sin(tSec * m.swaySpeed + m.phase) * m.swayAmp;
        const px = m.x + sway + currMouseX * m.depth * -24;
        const py = m.y + currMouseY * m.depth * -18;
        const twinkle = 0.78 + 0.22 * Math.sin(tSec * m.twinkleSpeed + m.phase * 1.7);
        const a = m.alpha * twinkle * (0.45 + 0.55 * bloom);
        const { h, s, l } = m.color;

        if (m.tier === 'near') {
          // Dreamy out-of-focus lens bokeh halo with soft luminous rim
          const grad = ctx.createRadialGradient(px, py, 0, px, py, m.radius);
          grad.addColorStop(0, `hsla(${h}, ${s}%, ${l}%, ${(a * 0.52).toFixed(3)})`);
          grad.addColorStop(0.58, `hsla(${h}, ${s}%, ${l}%, ${(a * 0.62).toFixed(3)})`);
          grad.addColorStop(0.74, `hsla(${h}, ${s}%, ${Math.min(98, l + 8)}%, ${(a * 0.95).toFixed(3)})`);
          grad.addColorStop(1, `hsla(${h}, ${s}%, ${l}%, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, m.radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (m.tier === 'mid') {
          const grad = ctx.createRadialGradient(px, py, 0, px, py, m.radius);
          grad.addColorStop(0, `hsla(${h}, ${s}%, ${Math.min(98, l + 6)}%, ${a.toFixed(3)})`);
          grad.addColorStop(0.55, `hsla(${h}, ${s}%, ${l}%, ${(a * 0.48).toFixed(3)})`);
          grad.addColorStop(1, `hsla(${h}, ${s}%, ${l}%, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, m.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `hsla(${h}, ${s}%, ${l}%, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, m.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function drawFrame(elapsedMs, dtSec) {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      // Cubic ease-out arrival bloom (0.32 -> 1.0 over 1300ms)
      const progress = Math.min(1, Math.max(0, elapsedMs / 1300));
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const bloom = 0.32 + 0.68 * easeOut;

      currMouseX += (targetMouseX - currMouseX) * 0.045;
      currMouseY += (targetMouseY - currMouseY) * 0.045;

      const tSec = elapsedMs * 0.001;
      drawShafts(tSec, bloom);
      drawMotes(tSec, dtSec, bloom);
    }

    function loop(ts) {
      if (!isHeroVisible || document.hidden || prefersReducedMotion) {
        rafId = null;
        return;
      }
      if (startTime === null) startTime = ts;
      if (lastFrameTime === null) lastFrameTime = ts;
      const dtSec = Math.min(0.05, Math.max(0, (ts - lastFrameTime) * 0.001));
      lastFrameTime = ts;

      drawFrame(ts - startTime, dtSec);
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (prefersReducedMotion || rafId !== null || !isHeroVisible || document.hidden) return;
      lastFrameTime = null;
      rafId = window.requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resizeCanvas();

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(heroEl);
    } else {
      window.addEventListener('resize', resizeCanvas, { passive: true });
    }

    if (isFinePointer && !prefersReducedMotion) {
      heroEl.addEventListener(
        'mousemove',
        (e) => {
          const rect = heroEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          targetMouseX = (e.clientX - rect.left) / rect.width - 0.5;
          targetMouseY = (e.clientY - rect.top) / rect.height - 0.5;
        },
        { passive: true }
      );
      heroEl.addEventListener('mouseleave', () => {
        targetMouseX = 0;
        targetMouseY = 0;
      });
    }

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isHeroVisible = entry.isIntersecting;
            heroEl.classList.toggle('hero--offscreen', !isHeroVisible);
            if (isHeroVisible) {
              startLoop();
            } else {
              stopLoop();
            }
          });
        },
        { threshold: 0.01 }
      );
      heroObserver.observe(heroEl);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else if (isHeroVisible) {
        startLoop();
      }
    });

    if (prefersReducedMotion) {
      drawFrame(1400, 0);
    } else {
      startLoop();
    }
  }

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL STATE, SUNLIGHT PROGRESS BAR, MOBILE DRAWER & ACTION BAR
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const progressEl = document.getElementById('header-sunlight-progress');
    const mobileBar = document.getElementById('mobile-bar');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileClose = document.getElementById('mobile-drawer-close');

    let scrollRafPending = false;

    function updateScrollChrome() {
      scrollRafPending = false;
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 30);
      if (mobileBar) mobileBar.classList.toggle('is-visible', y > 420);
      if (progressEl) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressEl.style.transform = `scaleX(${scrollPct.toFixed(4)})`;
      }
    }

    function onScroll() {
      if (scrollRafPending) return;
      scrollRafPending = true;
      window.requestAnimationFrame(updateScrollChrome);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollChrome();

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
     4. LIVING KEEPSAKE PRINTS 3D STACK, SWIPE, TILT & SCROLL PARTING
     ------------------------------------------------------------------------ */
  function initHero() {
    const heroEl = document.getElementById('hero');
    const stage = document.getElementById('keepsake-stage');
    const atmosphereCanvas = document.getElementById('sunlit-atmosphere-canvas');
    const cards = Array.from(document.querySelectorAll('.keepsake-card[data-keepsake-index]'));
    const peekBtn = document.getElementById('keepsake-peek');
    const prevBtn = document.getElementById('keepsake-prev');
    const flipBtn = document.getElementById('keepsake-flip');
    const scatterBtn = document.getElementById('keepsake-scatter');
    const chaptersWrap = document.getElementById('hero-chapters');
    const chapterBtns = Array.from(document.querySelectorAll('[data-hero-chapter]'));
    const liveStatus = document.getElementById('keepsake-live-status');
    const controlsWrap = document.querySelector('.keepsake-controls');

    if (!stage || cards.length === 0) return;

    const total = cards.length;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let isScattered = false;
    let userInteracted = false;
    let isPointerInsideHeroControls = false;
    let justDraggedUntil = 0;
    const sheenTimers = new Map();

    function stopAutoAdvancePermanently() {
      userInteracted = true;
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
      if (chaptersWrap) {
        chaptersWrap.classList.remove('is-auto', 'is-paused');
      }
    }

    function setScattered(nextState) {
      isScattered = Boolean(nextState);
      stage.classList.toggle('is-scattered', isScattered);
      if (scatterBtn) {
        scatterBtn.setAttribute('aria-pressed', String(isScattered));
        scatterBtn.textContent = isScattered ? 'Gather Stack' : 'Scatter Prints';
      }
    }

    function triggerSheenSweep(cardEl) {
      if (!cardEl || prefersReducedMotion) return;
      const existing = sheenTimers.get(cardEl);
      if (existing) window.clearTimeout(existing);

      cardEl.classList.remove('is-sheen-sweeping');
      // Force clean reflow so CSS keyframe replays reliably
      void cardEl.offsetWidth;
      cardEl.classList.add('is-sheen-sweeping');

      const timer = window.setTimeout(() => {
        cardEl.classList.remove('is-sheen-sweeping');
        sheenTimers.delete(cardEl);
      }, 980);
      sheenTimers.set(cardEl, timer);
    }

    function setActivePrint(index, { userTriggered = false, sweep = true } = {}) {
      const normalized = ((index % total) + total) % total;
      activeHeroChapter = normalized;

      if (userTriggered) {
        stopAutoAdvancePermanently();
      }

      cards.forEach((card) => {
        const cardIndex = Number(card.getAttribute('data-keepsake-index'));
        const raw = (cardIndex - normalized + total) % total;
        const rel = raw <= 2 ? raw : raw - total;
        const isActive = rel === 0;

        card.dataset.slot = String(rel);
        card.classList.toggle('is-active', isActive);

        if (!isActive) {
          card.classList.remove('is-tilting');
          const pLayer = card.querySelector('.keepsake-card__parallax');
          if (pLayer) {
            pLayer.style.setProperty('--tilt-x', '0deg');
            pLayer.style.setProperty('--tilt-y', '0deg');
          }
        }

        const media = card.querySelector('.keepsake-card__media');
        const info = HERO_KEEPSAKE_PRINTS[cardIndex];
        if (media && info) {
          media.setAttribute(
            'aria-label',
            isActive
              ? `View ${info.caption} in full archival viewer`
              : `Bring print ${String(cardIndex + 1).padStart(2, '0')} to front: ${info.caption}`
          );
        }
      });

      chapterBtns.forEach((btn, i) => {
        const active = i === normalized;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      // Restart chapter progress bar smoothly during auto-advance
      if (!userInteracted && chaptersWrap && chaptersWrap.classList.contains('is-auto')) {
        chaptersWrap.classList.remove('is-auto');
        void chaptersWrap.offsetWidth;
        chaptersWrap.classList.add('is-auto');
      }

      const activeCard = cards[normalized];
      if (sweep && activeCard) {
        triggerSheenSweep(activeCard);
      }

      if (liveStatus && HERO_KEEPSAKE_PRINTS[normalized]) {
        const item = HERO_KEEPSAKE_PRINTS[normalized];
        liveStatus.textContent = `Showing keepsake print ${normalized + 1} of ${total}: ${item.caption}, ${item.location}.`;
      }

      updateScrollParallax();
    }

    // Card click & keyboard interactions
    cards.forEach((card) => {
      const idx = Number(card.getAttribute('data-keepsake-index'));
      const media = card.querySelector('.keepsake-card__media');
      const expandBtn = card.querySelector('[data-keepsake-expand]');

      if (expandBtn) {
        expandBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          stopAutoAdvancePermanently();
          openLightbox(HERO_LIGHTBOX_LIST, idx);
        });
      }

      function handleCardActivate() {
        if (Date.now() < justDraggedUntil) return;
        if (isScattered || idx !== activeHeroChapter) {
          setScattered(false);
          setActivePrint(idx, { userTriggered: true });
        } else {
          stopAutoAdvancePermanently();
          openLightbox(HERO_LIGHTBOX_LIST, idx);
        }
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-keepsake-expand]')) return;
        handleCardActivate();
      });

      if (media) {
        media.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardActivate();
          }
        });
      }
    });

    // Tucked 6th mini studio proof opens archival lightbox directly
    if (peekBtn) {
      peekBtn.addEventListener('click', () => {
        stopAutoAdvancePermanently();
        openLightbox(HERO_LIGHTBOX_LIST, HERO_KEEPSAKE_PRINTS.length);
      });
    }

    // Micro-controls bar
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        setScattered(false);
        setActivePrint(activeHeroChapter - 1, { userTriggered: true });
      });
    }

    if (flipBtn) {
      flipBtn.addEventListener('click', () => {
        setScattered(false);
        setActivePrint(activeHeroChapter + 1, { userTriggered: true });
      });
    }

    if (scatterBtn) {
      scatterBtn.addEventListener('click', () => {
        stopAutoAdvancePermanently();
        setScattered(!isScattered);
      });
    }

    // Synced 5-chapter tab selector
    chapterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-hero-chapter'));
        setScattered(false);
        setActivePrint(idx, { userTriggered: true });
      });
    });

    // Keyboard ArrowLeft / ArrowRight navigation inside stage & chapters
    function handleArrowKeys(e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setScattered(false);
        setActivePrint(activeHeroChapter + 1, { userTriggered: true });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setScattered(false);
        setActivePrint(activeHeroChapter - 1, { userTriggered: true });
      }
    }

    stage.addEventListener('keydown', handleArrowKeys);
    if (chaptersWrap) chaptersWrap.addEventListener('keydown', handleArrowKeys);

    // Touch horizontal swipe ergonomics (touch-action: pan-y preserves vertical scroll!)
    let touchActive = false;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let lastDx = 0;
    let swipeIntent = null; // 'horizontal' | 'vertical' | null

    stage.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        touchActive = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startT = performance.now();
        lastDx = 0;
        swipeIntent = null;
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchmove',
      (e) => {
        if (!touchActive || !e.touches || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        lastDx = dx;

        if (swipeIntent === null && Math.hypot(dx, dy) > 10) {
          swipeIntent = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'horizontal' : 'vertical';
          if (swipeIntent === 'horizontal') {
            stage.classList.add('is-dragging');
          }
        }

        if (swipeIntent === 'horizontal') {
          const activeCard = cards[activeHeroChapter];
          if (activeCard) {
            const clampedX = Math.max(-48, Math.min(48, dx * 0.35));
            const clampedRot = Math.max(-5, Math.min(5, dx * 0.04));
            activeCard.style.setProperty('--drag-x', `${clampedX.toFixed(1)}px`);
            activeCard.style.setProperty('--drag-rot', `${clampedRot.toFixed(2)}deg`);
          }
        }
      },
      { passive: true }
    );

    function finishTouchSwipe() {
      if (!touchActive) return;
      touchActive = false;
      stage.classList.remove('is-dragging');

      const activeCard = cards[activeHeroChapter];
      if (activeCard) {
        activeCard.style.setProperty('--drag-x', '0px');
        activeCard.style.setProperty('--drag-rot', '0deg');
      }

      if (swipeIntent === 'horizontal') {
        const dt = Math.max(1, performance.now() - startT);
        const velocity = Math.abs(lastDx) / dt;
        justDraggedUntil = Date.now() + 260;

        if (Math.abs(lastDx) > 42 || velocity > 0.35) {
          setScattered(false);
          if (lastDx < 0) {
            setActivePrint(activeHeroChapter + 1, { userTriggered: true });
          } else {
            setActivePrint(activeHeroChapter - 1, { userTriggered: true });
          }
        }
      }
      swipeIntent = null;
    }

    stage.addEventListener('touchend', finishTouchSwipe, { passive: true });
    stage.addEventListener('touchcancel', finishTouchSwipe, { passive: true });

    // Desktop Fine-Pointer 3D Tilt, Sheen & Background Parallax
    if (isFinePointer && !prefersReducedMotion) {
      let tiltTargetX = 0;
      let tiltTargetY = 0;
      let tiltCurrX = 0;
      let tiltCurrY = 0;
      let tiltHovered = false;
      let tiltRaf = null;

      function updateTiltFrame() {
        tiltCurrX += (tiltTargetX - tiltCurrX) * 0.09;
        tiltCurrY += (tiltTargetY - tiltCurrY) * 0.09;

        cards.forEach((card) => {
          const slot = Number(card.dataset.slot || 0);
          const pLayer = card.querySelector('.keepsake-card__parallax');
          if (!pLayer) return;

          if (slot === 0 && !isScattered) {
            const rx = -tiltCurrY * 4.8;
            const ry = tiltCurrX * 6.2;
            pLayer.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
            pLayer.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
            pLayer.style.setProperty('--mouse-x', '0px');
            pLayer.style.setProperty('--mouse-y', '0px');

            const sheen = card.querySelector('.keepsake-card__sheen');
            if (sheen && tiltHovered) {
              sheen.style.setProperty('--sheen-x', `${(tiltCurrX * 55).toFixed(1)}%`);
              sheen.style.setProperty('--sheen-y', `${(tiltCurrY * 20).toFixed(1)}%`);
            }
          } else {
            const depthMult = Math.abs(slot) === 1 ? 1 : 1.55;
            pLayer.style.setProperty('--tilt-x', '0deg');
            pLayer.style.setProperty('--tilt-y', '0deg');
            pLayer.style.setProperty('--mouse-x', `${(tiltCurrX * -8 * depthMult).toFixed(1)}px`);
            pLayer.style.setProperty('--mouse-y', `${(tiltCurrY * -6 * depthMult).toFixed(1)}px`);
          }
        });

        const settled =
          !tiltHovered && Math.abs(tiltCurrX) < 0.004 && Math.abs(tiltCurrY) < 0.004;
        if (settled) {
          tiltCurrX = 0;
          tiltCurrY = 0;
          cards.forEach((card) => {
            card.classList.remove('is-tilting');
            const pLayer = card.querySelector('.keepsake-card__parallax');
            if (pLayer) {
              pLayer.style.setProperty('--tilt-x', '0deg');
              pLayer.style.setProperty('--tilt-y', '0deg');
              pLayer.style.setProperty('--mouse-x', '0px');
              pLayer.style.setProperty('--mouse-y', '0px');
            }
          });
          tiltRaf = null;
        } else {
          tiltRaf = window.requestAnimationFrame(updateTiltFrame);
        }
      }

      stage.addEventListener(
        'mousemove',
        (e) => {
          const rect = stage.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          tiltHovered = true;
          tiltTargetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          tiltTargetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          const activeCard = cards[activeHeroChapter];
          if (activeCard && !isScattered) {
            activeCard.classList.add('is-tilting');
          }
          if (tiltRaf === null) {
            tiltRaf = window.requestAnimationFrame(updateTiltFrame);
          }
        },
        { passive: true }
      );

      stage.addEventListener('mouseleave', () => {
        tiltHovered = false;
        tiltTargetX = 0;
        tiltTargetY = 0;
        const activeCard = cards[activeHeroChapter];
        if (activeCard) activeCard.classList.remove('is-tilting');
        if (tiltRaf === null) {
          tiltRaf = window.requestAnimationFrame(updateTiltFrame);
        }
      });
    }

    // Layer 4: Scroll-Driven Parallax Parting (Hero -> 35mm Filmstrip)
    const DESKTOP_PARTING = {
      0: { x: 0, y: -24, rot: -2 },
      1: { x: 36, y: -46, rot: 5 },
      '-1': { x: -34, y: -42, rot: -5 },
      2: { x: 54, y: -66, rot: 7.5 },
      '-2': { x: -50, y: -60, rot: -7.5 },
    };

    const MOBILE_PARTING = {
      0: { x: 0, y: -16, rot: -1.5 },
      1: { x: 14, y: -28, rot: 3 },
      '-1': { x: -14, y: -26, rot: -3 },
      2: { x: 20, y: -38, rot: 4.5 },
      '-2': { x: -20, y: -36, rot: -4.5 },
    };

    let parallaxRafPending = false;
    let lastPartingP = -1;

    function updateScrollParallax() {
      parallaxRafPending = false;
      if (prefersReducedMotion || !heroEl) return;

      const heroHeight = heroEl.offsetHeight || 760;
      const scrollY = window.scrollY;
      if (scrollY > heroHeight + 240 && lastPartingP === 1) return;

      const p = Math.min(1, Math.max(0, scrollY / Math.max(320, heroHeight * 0.85)));
      lastPartingP = p;

      const isDesktop = window.innerWidth >= 980;
      const table = isDesktop ? DESKTOP_PARTING : MOBILE_PARTING;

      cards.forEach((card) => {
        const slot = card.dataset.slot || '0';
        const vec = table[slot] || table[0];
        const pLayer = card.querySelector('.keepsake-card__parallax');
        if (!pLayer) return;
        pLayer.style.setProperty('--px-x', `${(vec.x * p).toFixed(1)}px`);
        pLayer.style.setProperty('--px-y', `${(vec.y * p).toFixed(1)}px`);
        pLayer.style.setProperty('--scroll-rot', `${(vec.rot * p).toFixed(2)}deg`);
      });

      if (peekBtn) {
        const peekParallax = peekBtn.querySelector('.keepsake-card__parallax');
        if (peekParallax) {
          const mult = isDesktop ? 1 : 0.65;
          peekParallax.style.setProperty('--px-x', `${(-32 * mult * p).toFixed(1)}px`);
          peekParallax.style.setProperty('--px-y', `${(-52 * mult * p).toFixed(1)}px`);
          peekParallax.style.setProperty('--scroll-rot', `${(-6 * mult * p).toFixed(2)}deg`);
        }
      }

      if (atmosphereCanvas) {
        atmosphereCanvas.style.transform = `translate3d(0, ${(-p * 18).toFixed(1)}px, 0)`;
      }
    }

    if (!prefersReducedMotion) {
      const scheduleParallax = () => {
        if (parallaxRafPending) return;
        parallaxRafPending = true;
        window.requestAnimationFrame(updateScrollParallax);
      };
      window.addEventListener('scroll', scheduleParallax, { passive: true });
      window.addEventListener('resize', scheduleParallax, { passive: true });
      updateScrollParallax();
    }

    // Pause auto-advance while hovering or focused inside hero interactive zone
    function setAutoPaused(paused) {
      isPointerInsideHeroControls = paused;
      if (chaptersWrap && !userInteracted) {
        chaptersWrap.classList.toggle('is-paused', paused);
      }
    }

    [stage, controlsWrap, chaptersWrap].forEach((el) => {
      if (!el) return;
      el.addEventListener('mouseenter', () => setAutoPaused(true));
      el.addEventListener('mouseleave', () => setAutoPaused(false));
      el.addEventListener('focusin', () => setAutoPaused(true));
      el.addEventListener('focusout', () => setAutoPaused(false));
    });

    // Initial arrival golden-hour optical light-leak sweep on Print 01
    if (!prefersReducedMotion) {
      window.setTimeout(() => {
        if (activeHeroChapter === 0 && cards[0]) {
          triggerSheenSweep(cards[0]);
        }
      }, 540);

      // Gentle 7200ms auto-advance (pauses on hover/focus/lightbox/scatter/offscreen)
      heroTimer = window.setInterval(() => {
        const lightboxOpen = Boolean(lightboxEl && lightboxEl.classList.contains('is-open'));
        const heroOffscreen = Boolean(heroEl && heroEl.classList.contains('hero--offscreen'));
        if (userInteracted || isScattered || isPointerInsideHeroControls || lightboxOpen || heroOffscreen || document.hidden) {
          return;
        }
        setActivePrint(activeHeroChapter + 1, { userTriggered: false, sweep: true });
      }, 7200);
    } else if (chaptersWrap) {
      chaptersWrap.classList.remove('is-auto');
    }
  }

  /* ------------------------------------------------------------------------
     4B. SUBTLE MAGNETIC HOVER PULL ON HERO CTAS (DESKTOP FINE POINTER ONLY)
     ------------------------------------------------------------------------ */
  function initMagneticHeroButtons() {
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const buttons = document.querySelectorAll('[data-magnetic-btn]');
    buttons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const dy = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        btn.classList.add('is-magnetized');
        btn.style.transform = `translate3d(${(dx * 5.5).toFixed(2)}px, ${(dy * 3.8).toFixed(2)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.classList.remove('is-magnetized');
        btn.style.transform = '';
      });
    });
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
                <span class="gallery-card__zoom">Open Frame</span>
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
          maternity: 'Maternity Portraits',
          milestones: 'First Birthday & Cake Smash',
          family: 'Family & Motherhood',
        };
        openBookingDrawer({
          sessionType: (item && mapCategory[item.category]) || 'Newborn Studio',
          note: item ? `I loved "${item.title}" (${item.location}) and would love something with this same feel!` : '',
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
          note: `Hi Maddy! I put together a quick session plan: ${summaryText}. Would love to see what dates you have open!`,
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
              Read the Guide &rarr;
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
            Ask Maddy About Dates &rarr;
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

        setFieldError('name', nameVal.length >= 2 ? '' : 'Pop your name in so Maddy knows who she’s writing back to.');
        setFieldError(
          'email',
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)
            ? ''
            : 'Double-check your email address so Maddy’s reply reaches you.'
        );
        setFieldError(
          'message',
          msgVal.length >= 10
            ? ''
            : 'Tell Maddy a quick line about your due date, kids, or what you have in mind.'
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
            copyBtn.textContent = 'Copied ✓';
            window.setTimeout(() => {
              copyBtn.textContent = 'Copy Note';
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
    initInstantArrivalReveal();
    initSunlitAtmosphere();
    initNavigation();
    initHero();
    initMagneticHeroButtons();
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
