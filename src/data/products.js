const img = (prompt, size = 'square_hd') =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;

export const products = [
  {
    id: 1,
    name: 'Oversized Denim Jacket',
    slug: 'oversized-denim-jacket',
    category: 'outerwear',
    price: 189,
    oldPrice: 240,
    sale: true,
    newArrival: true,
    featured: true,
    gender: ['men', 'women'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray'],
    description:
      'Heavyweight cotton denim jacket with a relaxed oversized silhouette. Featuring classic chest pockets, side welt pockets, and adjustable waist tabs.',
    material:
      '100% organic cotton denim. Heavyweight 14oz weave. Garment dyed for a deep, even finish.',
    sizeFit:
      'Designed for a relaxed, oversized fit. Model is 188cm / 6\'2" and wears size M. If you prefer a closer fit, we recommend sizing down.',
    shipping:
      'Free standard shipping on all orders over $150. Express shipping available. Ships within 1–2 business days.',
    returns:
      'Free returns within 30 days of delivery. Item must be unworn, unwashed, and with all original tags attached.',
    images: [
      img('Premium black and white fashion photography, oversized black denim jacket front view, studio lighting, minimalist background, contemporary streetwear aesthetic', 'portrait_4_3'),
      img('Premium fashion editorial photography, person wearing oversized black denim jacket back view, urban street setting, black and white aesthetic, cinematic composition', 'portrait_4_3'),
      img('Detail shot of black denim jacket stitching, premium denim texture, black and white, close up fashion photography', 'portrait_4_3'),
      img('Full body fashion editorial shot, model wearing oversized denim jacket in urban rooftop setting, black and white, cinematic lighting, contemporary streetwear', 'portrait_4_3'),
    ],
  },
  {
    id: 2,
    name: 'Heavyweight Cotton T-Shirt',
    slug: 'heavyweight-cotton-tshirt',
    category: 'tops',
    price: 79,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: true,
    gender: ['men', 'women'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Gray'],
    description:
      'Heavyweight 240gsm cotton t-shirt with a relaxed fit. Drop shoulders, ribbed crew neck, and reinforced double stitching throughout.',
    material:
      '100% combed cotton jersey. 240gsm heavyweight fabric. Pre-shrunk and enzyme washed for a soft, broken-in feel.',
    sizeFit:
      'Regular relaxed fit. Model is 185cm / 6\'1" and wears size M. True to size.',
    shipping:
      'Free standard shipping on all orders over $150. Express shipping available.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimalist fashion photography, white heavyweight cotton t-shirt on plain background, product photography, black and white aesthetic', 'portrait_4_3'),
      img('Editorial fashion shot, person wearing white oversized t-shirt, urban concrete background, black and white, natural lighting', 'portrait_4_3'),
      img('Close up detail of heavyweight cotton t-shirt fabric texture, stitching detail, black and white', 'portrait_4_3'),
      img('Full body portrait, model wearing white t-shirt and neutral trousers, minimalist studio, black and white fashion editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 3,
    name: 'Relaxed Wide Leg Trouser',
    slug: 'relaxed-wide-leg-trouser',
    category: 'bottoms',
    price: 129,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: true,
    gender: ['men', 'women'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray'],
    description:
      'Relaxed fit wide leg trousers with a high rise waist. Crafted from a wool blend suiting fabric with a subtle drape.',
    material:
      '70% wool, 28% polyester, 2% elastane. Dry clean only. Made from responsibly sourced wool blend.',
    sizeFit:
      'High rise, wide leg silhouette. Model is 180cm / 5\'11" and wears size M. Inseam: 78cm on size M.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Fashion product photography, black wide leg tailored trousers on mannequin, clean white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial full body shot, person walking wearing wide leg black trousers, minimalist urban setting, black and white', 'portrait_4_3'),
      img('Detail shot of wool blend trouser fabric and waistband stitching, black and white fashion detail photography', 'portrait_4_3'),
      img('Fashion editorial, model wearing wide leg trousers and fitted top, concrete architecture background, cinematic black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 4,
    name: 'Structured Wool Coat',
    slug: 'structured-wool-coat',
    category: 'outerwear',
    price: 249,
    oldPrice: null,
    sale: false,
    newArrival: false,
    featured: true,
    gender: ['men', 'women'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray'],
    description:
      'Single-breasted structured wool coat with a tailored silhouette. Notched lapels, flap pockets, and a center back vent.',
    material:
      '80% virgin wool, 20% polyamide. Full viscose lining. Dry clean only.',
    sizeFit:
      'Tailored, regular fit. Model is 190cm / 6\'3" and wears size M. Length: 95cm on size M.',
    shipping:
      'Free standard shipping on all orders over $150. Express available.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Premium fashion photography, black structured wool coat on model front view, studio lighting, minimalist, black and white aesthetic', 'portrait_4_3'),
      img('Editorial shot, model wearing long black wool coat walking in city street, cinematic black and white, urban fashion', 'portrait_4_3'),
      img('Close up detail of wool coat lapel, fabric texture and button, black and white fashion detail', 'portrait_4_3'),
      img('Back view of tailored wool coat, model standing against concrete wall, minimalist fashion editorial, black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 5,
    name: 'Minimal Leather Derby',
    slug: 'minimal-leather-derby',
    category: 'shoes',
    price: 199,
    oldPrice: 250,
    sale: true,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: ['Black'],
    description:
      'Minimal lace-up derby shoes in premium full-grain leather. Plain toe, Blake stitched construction, and leather sole.',
    material:
      'Upper: 100% full-grain calf leather. Lining: calfskin. Sole: leather. Blake stitched construction.',
    sizeFit:
      'True to size. If you are between sizes, we recommend sizing up. Comes with dust bag and extra laces.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery. Shoes must be unworn and in original packaging.',
    images: [
      img('Minimalist product photography, black leather derby shoes plain toe, white background, black and white aesthetic', 'portrait_4_3'),
      img('Fashion editorial, person wearing black leather derby shoes with tailored trousers, stepping on concrete, black and white', 'portrait_4_3'),
      img('Detail shot of full grain leather texture on derby shoe, stitching detail, black and white close up', 'portrait_4_3'),
      img('Top down view of black leather derby shoes, styled on concrete floor, minimalist fashion photography', 'portrait_4_3'),
    ],
  },
  {
    id: 6,
    name: 'Oversized Oxford Shirt',
    slug: 'oversized-oxford-shirt',
    category: 'tops',
    price: 109,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Gray'],
    description:
      'Oversized fit button-down oxford shirt. Point collar, mother-of-pearl buttons, and curved hem.',
    material:
      '100% long-staple cotton oxford. 160gsm. Machine wash cold.',
    sizeFit:
      'Oversized fit. Model is 188cm / 6\'2" and wears size M. For a less oversized look, size down.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimalist fashion product shot, white oversized oxford shirt laid flat, clean background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial shot, person wearing oversized white oxford shirt, sleeves rolled, concrete urban background, black and white', 'portrait_4_3'),
      img('Detail shot of oxford shirt collar and pearl button, black and white fashion detail photography', 'portrait_4_3'),
      img('Model wearing oversized oxford shirt open over white t-shirt, layered look, minimalist studio, black and white editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 7,
    name: 'Ribbed Knit Sweater',
    slug: 'ribbed-knit-sweater',
    category: 'tops',
    price: 139,
    oldPrice: null,
    sale: false,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'White'],
    description:
      'Crew neck ribbed knit sweater crafted from extra-fine merino wool. Slim silhouette with vertical ribbing throughout.',
    material:
      '100% extra-fine merino wool, 19.5 micron. RWS certified. Machine wash cold on wool cycle.',
    sizeFit:
      'Slim, tailored fit. Model is 185cm / 6\'1" and wears size M. True to size.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Fashion photography, black ribbed merino knit sweater crew neck, product shot, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial portrait, person wearing black ribbed knit sweater, neutral background, soft lighting, black and white', 'portrait_4_3'),
      img('Close up detail of ribbed merino wool texture and knitting pattern, black and white', 'portrait_4_3'),
      img('Editorial full body shot, model wearing knit sweater and tailored trousers, minimalist architecture setting, black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 8,
    name: 'Utility Cargo Pant',
    slug: 'utility-cargo-pant',
    category: 'bottoms',
    price: 149,
    oldPrice: 189,
    sale: true,
    newArrival: true,
    featured: false,
    gender: ['men'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray'],
    description:
      'Military-inspired utility cargo trousers with multiple flap pockets. Relaxed straight leg and adjustable waist tabs.',
    material:
      '65% polyester, 35% cotton ripstop fabric. 220gsm. Durable water repellent finish.',
    sizeFit:
      'Relaxed straight fit. Model is 185cm / 6\'1" and wears size M. Adjustable waist tabs allow +/- 2cm sizing.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Product photography, black utility cargo pants with pockets, laid flat, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial street style, person wearing black cargo pants, urban alley setting, black and white photography', 'portrait_4_3'),
      img('Detail shot of cargo pant flap pocket and ripstop fabric texture, black and white fashion detail', 'portrait_4_3'),
      img('Full body model shot, wearing cargo pants and work boots, industrial setting, cinematic black and white editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 9,
    name: 'Leather Minimal Sneaker',
    slug: 'leather-minimal-sneaker',
    category: 'shoes',
    price: 159,
    oldPrice: null,
    sale: false,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: ['White', 'Black'],
    description:
      'Minimal low-top sneakers in premium Italian leather. Clean silhouette with padded collar and cupsole construction.',
    material:
      'Upper: full-grain Italian leather. Lining: leather. Sole: vulcanized rubber. Hand-finished in Portugal.',
    sizeFit:
      'True to size. If you are between sizes, size up half. Comes with extra cotton laces.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimalist product photography, all white minimal leather sneakers, plain white background, black and white aesthetic', 'portrait_4_3'),
      img('Street style shot, person wearing white minimal sneakers with cuffed trousers, sidewalk setting, black and white', 'portrait_4_3'),
      img('Detail shot of premium leather texture on sneaker, stitching and sole detail, black and white close up', 'portrait_4_3'),
      img('Pair of white leather sneakers on concrete floor, styled fashion editorial, black and white photography', 'portrait_4_3'),
    ],
  },
  {
    id: 10,
    name: 'Minimal Wool Beanie',
    slug: 'minimal-wool-beanie',
    category: 'accessories',
    price: 59,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['One Size'],
    colors: ['Black', 'Gray'],
    description:
      'Fine gauge ribbed knit beanie in 100% merino wool. Cuffed design with clean finish.',
    material:
      '100% extra-fine merino wool. RWS certified. Hand wash cold.',
    sizeFit:
      'One size fits most. Circumference: 48-62cm relaxed. Ribbed construction provides excellent stretch.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimal product shot, black ribbed merino wool beanie, folded, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial portrait, person wearing black wool beanie, winter urban setting, soft lighting, black and white', 'portrait_4_3'),
      img('Close up detail of fine ribbed knit pattern on beanie, merino wool texture, black and white', 'portrait_4_3'),
      img('Street style shot, person wearing beanie and oversized coat, city backdrop, black and white editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 11,
    name: 'Canvas Minimal Tote Bag',
    slug: 'canvas-minimal-tote-bag',
    category: 'accessories',
    price: 69,
    oldPrice: 89,
    sale: true,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['One Size'],
    colors: ['Black', 'Natural'],
    description:
      'Heavyweight canvas tote bag with minimal branding. Reinforced handles and large interior compartment.',
    material:
      '100% heavyweight cotton canvas, 480gsm. Natural unbleached or dyed black. Reinforced stitching.',
    sizeFit:
      'One size. Dimensions: 45cm wide x 40cm tall. Handle drop: 28cm.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimal product photography, black heavyweight canvas tote bag, plain white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial shot, person holding black canvas tote bag walking, concrete urban background, black and white', 'portrait_4_3'),
      img('Detail shot of canvas tote bag handle stitching and heavy fabric texture, black and white close up', 'portrait_4_3'),
      img('Styled shot, canvas tote resting on stone steps with minimal accessories, black and white fashion editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 12,
    name: 'Cropped Tailored Blazer',
    slug: 'cropped-tailored-blazer',
    category: 'outerwear',
    price: 219,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: false,
    gender: ['women'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black'],
    description:
      'Cropped tailored blazer with a structured shoulder. Single button closure, flap pockets, and princess seaming.',
    material:
      '68% virgin wool, 28% polyester, 4% elastane. Full viscose lining. Dry clean only.',
    sizeFit:
      'Tailored cropped fit. Model is 178cm / 5\'10" and wears size S. Length: 52cm on size S.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Fashion product photography, black cropped tailored blazer on mannequin, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial full body shot, model wearing cropped black blazer and matching trousers, minimalist studio, black and white', 'portrait_4_3'),
      img('Detail shot of blazer shoulder construction and single button detail, black and white', 'portrait_4_3'),
      img('Fashion editorial, blazer styled with white t-shirt and denim, urban architecture, cinematic black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 13,
    name: 'Straight Leg Raw Denim',
    slug: 'straight-leg-raw-denim',
    category: 'bottoms',
    price: 139,
    oldPrice: null,
    sale: false,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['28', '29', '30', '31', '32', '33', '34'],
    colors: ['Black'],
    description:
      'Straight leg raw selvedge denim jeans. Mid rise, five pocket construction, and custom hardware.',
    material:
      '100% Japanese selvedge denim, 14.5oz. Raw, unwashed denim that will fade beautifully with wear.',
    sizeFit:
      'Regular straight leg. Model is 188cm / 6\'2" and wears size 32. Inseam: 84cm on size 32. Expect minimal shrinkage on first wash.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery. Denim may be exchanged once washed for size.',
    images: [
      img('Product photography, black raw selvedge denim jeans, laid flat showing details, white background, black and white aesthetic', 'portrait_4_3'),
      img('Street style editorial, person wearing straight leg black jeans and boots, concrete steps, black and white', 'portrait_4_3'),
      img('Detail shot of raw denim texture with red selvedge edge, stitching close up, black and white', 'portrait_4_3'),
      img('Full body fashion editorial, model in raw denim and leather jacket, urban night setting, cinematic black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 14,
    name: 'Silk Blend Slip Skirt',
    slug: 'silk-blend-slip-skirt',
    category: 'bottoms',
    price: 159,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: false,
    gender: ['women'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black'],
    description:
      'Bias-cut midi slip skirt in a luxurious silk blend. Elasticated waist for comfort and fluid drape.',
    material:
      '60% silk, 40% viscose satin. Dry clean only. Cut on the bias for a flattering fluid drape.',
    sizeFit:
      'Fits true to size. Model is 176cm / 5\'9" and wears size S. Length: 82cm on size S.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimal fashion photography, black silk blend slip midi skirt, product shot, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial full body shot, model wearing black slip skirt and fitted top, soft studio lighting, black and white', 'portrait_4_3'),
      img('Close up detail of silk satin fabric drape and bias cut, black and white fashion detail', 'portrait_4_3'),
      img('Fashion editorial, slip skirt styled with oversized blazer, modern architecture setting, cinematic black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 15,
    name: 'Leather Slim Belt',
    slug: 'leather-slim-belt',
    category: 'accessories',
    price: 89,
    oldPrice: null,
    sale: false,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black'],
    description:
      'Slim 2.5cm full-grain leather belt with solid brass buckle. Vegetable tanned leather that patinas beautifully.',
    material:
      '100% vegetable-tanned full-grain cowhide leather. Solid brass buckle with matte black finish. Made in Italy.',
    sizeFit:
      'S = 75-85cm, M = 85-95cm, L = 95-105cm, XL = 105-115cm. Order the size closest to your waist measurement.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery. Belt must be uncut and in original condition.',
    images: [
      img('Minimal product photography, black slim leather belt with brass buckle, coiled on white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial detail shot, black leather belt worn with high waisted trousers, fashion detail, black and white', 'portrait_4_3'),
      img('Close up of full grain leather texture and solid brass buckle, black and white macro photography', 'portrait_4_3'),
      img('Styled flat lay, leather belt with shoes and trousers, black and white fashion editorial detail', 'portrait_4_3'),
    ],
  },
  {
    id: 16,
    name: 'Quilted Overshirt Jacket',
    slug: 'quilted-overshirt-jacket',
    category: 'outerwear',
    price: 179,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black'],
    description:
      'Lightly quilted overshirt jacket with snap button closure. Two chest pockets and shirt-style collar.',
    material:
      'Shell: 100% recycled nylon. Fill: recycled polyester Thermore insulation. Lining: recycled polyester.',
    sizeFit:
      'Relaxed shirt jacket fit. Model is 188cm / 6\'2" and wears size M. Can be worn layered or standalone.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Fashion product photography, black quilted overshirt jacket, laid flat, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial street style, person wearing black quilted overshirt, urban setting, natural lighting, black and white', 'portrait_4_3'),
      img('Detail shot of quilted stitching pattern and snap buttons, black and white fashion detail', 'portrait_4_3'),
      img('Full body shot, model wearing quilted jacket over white t-shirt and trousers, minimalist city backdrop, black and white editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 17,
    name: 'Organic Cotton Hoodie',
    slug: 'organic-cotton-hoodie',
    category: 'tops',
    price: 119,
    oldPrice: 149,
    sale: true,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gray', 'Black'],
    description:
      'Heavyweight organic cotton hoodie with a relaxed fit. Brushed fleece interior, kangaroo pocket, and flat drawcords.',
    material:
      '100% GOTS-certified organic cotton. 450gsm heavyweight brushed fleece. Made from organic French terry.',
    sizeFit:
      'Relaxed fit. Model is 185cm / 6\'1" and wears size M. True to size.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimalist fashion photography, gray heavyweight cotton hoodie, product shot on mannequin, black and white aesthetic', 'portrait_4_3'),
      img('Street style editorial, person wearing gray hoodie, concrete wall background, relaxed pose, black and white', 'portrait_4_3'),
      img('Detail shot of hoodie fleece interior texture and drawstring, black and white close up', 'portrait_4_3'),
      img('Casual editorial, model in hoodie and denim leaning against building, overcast lighting, black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 18,
    name: 'Premium Cotton Socks 3-Pack',
    slug: 'premium-cotton-socks-3pack',
    category: 'accessories',
    price: 39,
    oldPrice: null,
    sale: false,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['S/M', 'M/L'],
    colors: ['Black / Gray / White'],
    description:
      'Pack of three premium ribbed crew socks. Combed cotton blend with reinforced toe and heel.',
    material:
      '80% combed cotton, 18% polyamide, 2% elastane. Cushioned sole. Reinforced heel and toe.',
    sizeFit:
      'S/M = EU 36-40 / US 5-8. M/L = EU 41-46 / US 8-12. Stretch fit.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery. Pack must be unopened.',
    images: [
      img('Minimal product photography, three pack of premium black gray white cotton crew socks, rolled, white background, black and white', 'portrait_4_3'),
      img('Editorial detail, person wearing black crew socks with trousers and leather shoes, fashion detail, black and white', 'portrait_4_3'),
      img('Close up of ribbed cotton sock texture, black and white fashion detail', 'portrait_4_3'),
      img('Styled flat lay, three pack of socks arranged with leather shoes, black and white fashion editorial', 'portrait_4_3'),
    ],
  },
  {
    id: 19,
    name: 'High Waist Tailored Short',
    slug: 'high-waist-tailored-short',
    category: 'bottoms',
    price: 99,
    oldPrice: null,
    sale: false,
    newArrival: true,
    featured: false,
    gender: ['women'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black'],
    description:
      'High-waisted tailored shorts in a premium wool blend. Pleated front, side pockets, and inseam 9cm.',
    material:
      '70% wool, 28% polyester, 2% elastane. Fully lined. Dry clean only.',
    sizeFit:
      'Tailored fit, high rise. Model is 175cm / 5\'9" and wears size S. Inseam: 9cm on size S.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Fashion product photography, black high waisted tailored shorts, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial shot, model wearing tailored shorts and silk blouse, minimalist studio, black and white', 'portrait_4_3'),
      img('Detail shot of wool blend fabric and pleated front, black and white fashion detail', 'portrait_4_3'),
      img('Summer editorial, tailored shorts styled with oversized blazer, architectural courtyard, cinematic black and white', 'portrait_4_3'),
    ],
  },
  {
    id: 20,
    name: 'Cashmere Blend Scarf',
    slug: 'cashmere-blend-scarf',
    category: 'accessories',
    price: 129,
    oldPrice: 159,
    sale: true,
    newArrival: false,
    featured: false,
    gender: ['men', 'women'],
    sizes: ['One Size'],
    colors: ['Black', 'Gray'],
    description:
      'Oversized woven scarf in a soft cashmere blend. Finished with hand-tied fringes.',
    material:
      '70% wool, 30% cashmere. Woven twill. Hand-finished fringes. Dry clean only.',
    sizeFit:
      'One size. Dimensions: 200cm x 70cm. Generous dimensions allow multiple styling options.',
    shipping:
      'Free standard shipping on all orders over $150.',
    returns:
      'Free returns within 30 days of delivery.',
    images: [
      img('Minimal product photography, black wool cashmere blend scarf draped, white background, black and white aesthetic', 'portrait_4_3'),
      img('Editorial portrait, person wearing oversized black scarf with wool coat, winter city setting, black and white', 'portrait_4_3'),
      img('Close up of woven twill scarf texture and hand tied fringes, black and white detail', 'portrait_4_3'),
      img('Winter fashion editorial, multiple ways to style scarf, neutral layered tones, cinematic black and white', 'portrait_4_3'),
    ],
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'tops', label: 'Tops' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'sale', label: 'Sale' },
];

export const filterOptions = {
  category: ['Jackets', 'Shirts', 'T-Shirts', 'Pants', 'Shoes'],
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: ['Black', 'White', 'Gray'],
};
