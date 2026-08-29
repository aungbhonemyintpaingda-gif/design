const img = (prompt, size = 'landscape_4_3') =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;

export const articles = [
  {
    id: 1,
    slug: 'the-art-of-everyday-dressing',
    title: 'The Art of Everyday Dressing',
    category: 'Style',
    date: '28 August 2026',
    featured: true,
    image: img(
      'Premium fashion editorial photography, black and white, person getting dressed in minimalist bedroom wearing neutral tones, natural morning light, cinematic composition, contemporary clothing aesthetic',
      'landscape_16_9'
    ),
    content: [
      {
        type: 'paragraph',
        text:
          'Everyday dressing is often overlooked in favor of special occasions. We believe that what we wear daily is the most honest expression of personal style. A well-considered wardrobe removes decision fatigue and creates space for what truly matters.',
      },
      {
        type: 'heading',
        text: 'Starting with the Basics',
      },
      {
        type: 'paragraph',
        text:
          'A strong wardrobe is built on foundations. The heavyweight cotton t-shirt, the perfectly tailored trouser, the structured wool coat. These pieces work alone and together, creating infinite combinations from a limited set.',
      },
      {
        type: 'image',
        image: img(
          'Editorial fashion photography, black and white, rack of neutral minimalist clothing in a row, organized neatly, studio lighting, monochrome aesthetic',
          'landscape_4_3'
        ),
        caption: 'A considered wardrobe: pieces that work together effortlessly.',
      },
      {
        type: 'heading',
        text: 'Quality Over Quantity',
      },
      {
        type: 'paragraph',
        text:
          'We advocate for fewer, better things. A single pair of raw selvedge denim, cared for properly, will outlast and outperform multiple disposable alternatives. The investment pays dividends in the long run.',
      },
      {
        type: 'paragraph',
        text:
          'Consider the cost per wear. That 189 dollar jacket worn 200 times costs less than a dollar per occasion, while a fast-fashion alternative worn twenty times has already cost more. The math is simple.',
      },
      {
        type: 'heading',
        text: 'Personal Uniform',
      },
      {
        type: 'paragraph',
        text:
          'Developing a personal uniform is the ultimate form of confidence. Steve Jobs with his turtlenecks, artists in their signature silhouettes. When you remove the question of "what to wear," you free mental energy for the decisions that actually matter.',
      },
      {
        type: 'quote',
        text: 'Simplicity is the ultimate sophistication. — Leonardo da Vinci',
      },
      {
        type: 'heading',
        text: 'The Final Touch',
      },
      {
        type: 'paragraph',
        text:
          'Everyday dressing is a practice. It evolves as you evolve. The garments that make it through multiple seasons, that acquire character from wear, that remind you of moments in your life—these are the pieces worth keeping.',
      },
    ],
  },
  {
    id: 2,
    slug: 'the-new-silhouette',
    title: 'The New Silhouette',
    category: 'Collections',
    date: '22 August 2026',
    featured: false,
    image: img(
      'Fashion editorial photography, black and white, model wearing oversized contemporary silhouettes, concrete architecture background, wide angle, cinematic, streetwear aesthetic',
      'landscape_16_9'
    ),
    content: [
      {
        type: 'paragraph',
        text:
          'Our new collection explores the space between structure and softness. Proportions are played with, yet restraint is maintained throughout.',
      },
    ],
  },
  {
    id: 3,
    slug: 'building-the-everyday-wardrobe',
    title: 'Building the Everyday Wardrobe',
    category: 'Guide',
    date: '15 August 2026',
    featured: false,
    image: img(
      'Minimalist fashion editorial, black and white, curated wardrobe essentials laid flat on white surface, tops bottoms outerwear shoes accessories arranged neatly, overhead shot',
      'landscape_16_9'
    ),
    content: [
      {
        type: 'paragraph',
        text:
          'A working wardrobe built around twenty key pieces. The essential guide to dressing well every day without excess.',
      },
    ],
  },
  {
    id: 4,
    slug: 'black-white',
    title: 'Black / White',
    category: 'Style',
    date: '8 August 2026',
    featured: false,
    image: img(
      'High contrast black and white fashion photography, model wearing black coat and white trousers, studio lighting, editorial composition, minimalist aesthetic',
      'landscape_16_9'
    ),
    content: [
      {
        type: 'paragraph',
        text:
          'An exploration of the two colors that will never go out of style. How to build a complete wardrobe using nothing but monochrome.',
      },
    ],
  },
  {
    id: 5,
    slug: 'the-art-of-layering',
    title: 'The Art of Layering',
    category: 'Style',
    date: '1 August 2026',
    featured: false,
    image: img(
      'Editorial fashion photography, black and white, model wearing layered clothing t-shirt shirt jacket coat, urban winter setting, natural lighting, textured look',
      'landscape_16_9'
    ),
    content: [
      {
        type: 'paragraph',
        text:
          'Mastering the art of layering for transitional weather. Combining fabrics, weights, and silhouettes to create depth without bulk.',
      },
    ],
  },
  {
    id: 6,
    slug: 'materials-that-matter',
    title: 'Materials That Matter',
    category: 'Craft',
    date: '25 July 2026',
    featured: false,
    image: img(
      'Textile close up photography, black and white, various premium fabric swatches wool cotton denim silk leather arranged flat, detail shot with studio lighting',
      'landscape_16_9'
    ),
    content: [
      {
        type: 'paragraph',
        text:
          'Why we choose virgin wool, long-staple cotton, and vegetable-tanned leather. A deep dive into the materials behind every piece.',
      },
    ],
  },
];
