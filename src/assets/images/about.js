const img = (prompt, size = 'landscape_16_9') =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;

export const aboutHero = img(
  'Wide cinematic fashion editorial, black and white, model wearing minimal neutral contemporary clothing standing inside vast empty warehouse architecture, dramatic natural light streaming through windows, minimal aesthetic, NOIR FORM editorial',
  'landscape_16_9'
);

export const aboutStoryImage = img(
  'Premium fashion editorial, black and white, detail shot of clothing rack with curated garments in neutral tones, soft window light, fabric detail and texture, minimalist atelier atmosphere',
  'portrait_4_3'
);

export const aboutFinal = img(
  'Full width cinematic editorial photograph, black and white, two models walking away from camera wearing long coats on quiet empty city street at dusk, architectural setting, motion blur, NOIR FORM aesthetic',
  'landscape_16_9'
);
