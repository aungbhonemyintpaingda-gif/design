const img = (prompt, size = 'landscape_16_9') =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;

export const homeHero = img(
  'Full body cinematic fashion editorial, black and white, model wearing contemporary black oversized coat and white trousers standing on urban rooftop, dramatic lighting, negative space, premium photography, moody atmospheric, NOIR FORM aesthetic',
  'landscape_16_9'
);

export const editorialLeft = img(
  'Premium fashion editorial photography, black and white, back view of person walking on empty city street wearing minimal neutral trench coat and trousers, motion blur, cinematic composition, wide angle, urban architecture background',
  'portrait_4_3'
);

export const editorialRight = img(
  'Editorial fashion detail shot, black and white, close up of hands adjusting tailored wool coat collar, premium fabric texture, soft natural window light, minimalist',
  'portrait_4_3'
);

export const brandImg = img(
  'Full width fashion editorial image, black and white, two models wearing minimalist black and white clothing standing in stark concrete architectural space, large negative space, premium NOIR FORM collection aesthetic',
  'landscape_16_9'
);

export { img };
