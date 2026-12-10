import { STUDIO_PHOTOS } from './assets';

export interface AnatomyComponent {
  id: string;
  label: string;
  pastelBg: string;
  pastelBorder: string;
  textColor: string;
  samplePhrase: string;
  definition: string;
  whenNecessary: string;
  whenOptional: string;
}

export const ANATOMY_COMPONENTS: AnatomyComponent[] = [
  {
    id: 'objective',
    label: '1. Main Objective',
    pastelBg: '#FCE4EC',
    pastelBorder: '#E88BB5',
    textColor: '#6D2B4C',
    samplePhrase: 'Create a warm editorial lifestyle photograph',
    definition: 'States the primary creative goal and medium (photograph, targeted edit, product campaign, or motion clip).',
    whenNecessary: 'Always open with this when starting from scratch so the model knows what kind of image it is producing.',
    whenOptional: 'In targeted editing workflows where the existing image already establishes the format.',
  },
  {
    id: 'subject-count',
    label: '2. Subject Count',
    pastelBg: '#E5D9F2',
    pastelBorder: '#B39DDB',
    textColor: '#45355B',
    samplePhrase: 'of one solo',
    definition: 'Explicitly states how many people or hero objects belong in the frame ("one solo woman", "exactly two friends").',
    whenNecessary: 'Essential whenever crowds, background diners, or reference images could tempt the model to add duplicate or extra people.',
    whenOptional: 'Rarely safe to skip for human scenes—even solo portraits benefit from saying "one solo person".',
  },
  {
    id: 'subject-id',
    label: '3. Subject Identification',
    pastelBg: '#F8C8DC',
    pastelBorder: '#D85B91',
    textColor: '#5B2542',
    samplePhrase: 'adult Black woman in her late twenties',
    definition: 'Names who or what the main subject is—age bracket, gender presentation, or object category.',
    whenNecessary: 'Required in every generation unless a reference image is explicitly supplying the sole subject.',
    whenOptional: 'Never omit when generating a new character from text.',
  },
  {
    id: 'physical',
    label: '4. Physical Appearance',
    pastelBg: '#F3DFC1',
    pastelBorder: '#D4AF77',
    textColor: '#5B4322',
    samplePhrase: 'with an oval face, warm bronze undertones, almond-shaped dark brown eyes, softly arched eyebrows, and shoulder-grazing black body-wave hair parted down the middle,',
    definition: 'Observable traits: facial structure, skin tone & undertones, eye shape, brows, hair texture/length, build, or permanent marks.',
    whenNecessary: 'Crucial for recurring characters or when replacing vague beauty words like "pretty" or "gorgeous".',
    whenOptional: 'Can be condensed if an identity reference image is locked in and you tell the model to preserve those features.',
  },
  {
    id: 'clothing',
    label: '5. Clothing & Accessories',
    pastelBg: '#E8F3E8',
    pastelBorder: '#8BB892',
    textColor: '#2E4C34',
    samplePhrase: 'wearing a tailored blush-pink linen blazer over a cream silk camisole, delicate gold hoop earrings, and a fine herringbone chain necklace,',
    definition: 'Garment cuts, fabrics, colors, footwear, jewelry, bags, and eyewear.',
    whenNecessary: 'Necessary whenever wardrobe defines the brand aesthetic, season, or full-body silhouette (always include shoes for full-body!).',
    whenOptional: 'Only skip if you are cropping tightly on the face or preserving existing clothing from a reference.',
  },
  {
    id: 'actions',
    label: '6. Actions & Expression',
    pastelBg: '#E3F0FA',
    pastelBorder: '#8EB8D8',
    textColor: '#29465E',
    samplePhrase: 'smiling warmly with relaxed shoulders while resting one hand lightly beside a ceramic espresso cup',
    definition: 'What the subject is physically doing, hand placement, gaze direction, and natural facial expression.',
    whenNecessary: 'Whenever you want natural body language instead of stiff passport-style staring.',
    whenOptional: 'Keep to one clear primary action—stacking too many simultaneous actions causes distorted limbs.',
  },
  {
    id: 'positioning',
    label: '7. Subject Positioning',
    pastelBg: '#FCE4EC',
    pastelBorder: '#E88BB5',
    textColor: '#6D2B4C',
    samplePhrase: 'seated slightly off-center at a small round marble bistro table in the foreground',
    definition: 'Where the subject sits or stands in three-dimensional space (foreground, left third, facing toward window).',
    whenNecessary: 'Essential for multi-subject scenes, clean text-overlay negative space, or matching a specific composition.',
    whenOptional: 'Can be brief for centered headshots.',
  },
  {
    id: 'environment',
    label: '8. Environment',
    pastelBg: '#E5D9F2',
    pastelBorder: '#B39DDB',
    textColor: '#45355B',
    samplePhrase: 'inside a sunlit Parisian-inspired bakery café with tall arched windows, pale oak paneling, and softly blurred rattan chairs in the background.',
    definition: 'The physical setting, surface materials, background depth, and supporting props.',
    whenNecessary: 'Always define the immediate foreground surface and background atmosphere so the model does not invent random clutter.',
    whenOptional: 'Use a simple seamless backdrop description for studio product or headshot prompts.',
  },
  {
    id: 'framing',
    label: '9. Camera Framing',
    pastelBg: '#F3DFC1',
    pastelBorder: '#D4AF77',
    textColor: '#5B4322',
    samplePhrase: 'Medium shot from the waist up with comfortable headroom above her hair,',
    definition: 'How much of the subject and surroundings appear inside the frame edges (close-up, cowboy shot, full-body with shoes visible).',
    whenNecessary: 'Always include! Leaving out framing is the #1 reason full-body outfits get cropped at the knees.',
    whenOptional: 'Only omit if you are strictly preserving the framing of an uploaded image.',
  },
  {
    id: 'angle',
    label: '10. Camera Angle',
    pastelBg: '#F8C8DC',
    pastelBorder: '#D85B91',
    textColor: '#5B2542',
    samplePhrase: 'captured from an eye-level three-quarter front angle',
    definition: 'Camera height and perspective relative to the subject (eye-level, low angle, high angle, over-the-shoulder).',
    whenNecessary: 'Crucial for controlling power dynamics, flattering proportions, or avoiding awkward top-down distortions.',
    whenOptional: 'Can default to eye-level in casual lifestyle prompts if not critical.',
  },
  {
    id: 'lighting',
    label: '11. Lighting',
    pastelBg: '#FFF3D6',
    pastelBorder: '#D4AF77',
    textColor: '#5C441E',
    samplePhrase: 'in soft diffused morning window daylight from camera left with gentle warm catchlights in her eyes.',
    definition: 'Light source, direction, softness vs. hardness, color temperature, and shadow depth.',
    whenNecessary: 'Key driver of realism. Specifying direction ("from camera left") prevents flat flash-like AI lighting.',
    whenOptional: 'Never truly skip for photorealism; at minimum name the time of day or studio style.',
  },
  {
    id: 'aesthetic',
    label: '12. Visual Aesthetic',
    pastelBg: '#E8F3E8',
    pastelBorder: '#8BB892',
    textColor: '#2E4C34',
    samplePhrase: 'Photographed on a 50mm lens with natural skin texture, shallow depth of field, and clean editorial color grading.',
    definition: 'The rendering style and photographic texture (editorial photography, 35mm vintage film, luxury campaign, 3D animation).',
    whenNecessary: 'Always specify so the model does not drift into waxy CGI or airbrushed illustration.',
    whenOptional: 'Avoid stacking conflicting aesthetics like "3D render photorealistic oil painting".',
  },
  {
    id: 'mood',
    label: '13. Mood',
    pastelBg: '#E3F0FA',
    pastelBorder: '#8EB8D8',
    textColor: '#29465E',
    samplePhrase: 'The atmosphere feels calm, polished, and inviting.',
    definition: 'Emotional tone communicated through posture, color harmony, and pacing.',
    whenNecessary: 'Helpful for brand storytelling, luxury campaigns, and cinematic scenes.',
    whenOptional: 'Let concrete lighting and expression carry most of the weight rather than writing ten mood adjectives.',
  },
  {
    id: 'composition',
    label: '14. Composition',
    pastelBg: '#FCE4EC',
    pastelBorder: '#E88BB5',
    textColor: '#6D2B4C',
    samplePhrase: 'Rule-of-thirds composition keeping the window light softly balanced on the right.',
    definition: 'Visual balance, foreground/background layering, negative space, symmetry, or leading lines.',
    whenNecessary: 'Essential for banners, magazine covers, or graphics that need uncluttered space for typography.',
    whenOptional: 'Simple portraits work fine with basic framing + positioning.',
  },
  {
    id: 'aspect-ratio',
    label: '15. Aspect Ratio',
    pastelBg: '#E5D9F2',
    pastelBorder: '#B39DDB',
    textColor: '#45355B',
    samplePhrase: 'Vertical 4:5 portrait orientation.',
    definition: 'Width-to-height proportions (4:5 social portrait, 9:16 vertical reel, 16:9 widescreen cinema, 1:1 square).',
    whenNecessary: 'Always set in platform controls or prompt text when the final destination format is fixed.',
    whenOptional: 'Set via UI dropdown on platforms like Midjourney/Flow instead of writing conflicting numbers in text.',
  },
  {
    id: 'preservation',
    label: '16. Preservation Instructions',
    pastelBg: '#F3DFC1',
    pastelBorder: '#D4AF77',
    textColor: '#5B4322',
    samplePhrase: 'Keep all cafe background furniture proportional and realistic.',
    definition: 'Explicit statements of what must stay unchanged when editing an image, using reference photos, or writing video continuity.',
    whenNecessary: 'Non-negotiable in Reference Image prompting, Character Consistency, Video Continuity, and Image Editing.',
    whenOptional: 'Not needed for brand-new text-only single images.',
  },
  {
    id: 'restrictions',
    label: '17. Restrictions',
    pastelBg: '#F7C9CE',
    pastelBorder: '#C94B63',
    textColor: '#6D212E',
    samplePhrase: 'No extra background diners near her table, no cropped hands, no airbrushed plastic skin, and no text overlays.',
    definition: 'Clear boundaries against common failure modes (extra people, warped hands, watermarks, unwanted outfit shifts).',
    whenNecessary: 'Use sparingly to block specific predictable errors—positive clarity always comes first.',
    whenOptional: 'Keep short (2–4 targeted boundaries) because overly long negative lists can confuse some natural-language models.',
  },
];

export interface AnatomyExercise {
  id: string;
  title: string;
  incompletePrompt: string;
  goal: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export const ANATOMY_EXERCISES: AnatomyExercise[] = [
  {
    id: 'anat-ex-1',
    title: 'The Cropped Outfit Mystery',
    incompletePrompt:
      'Editorial street-style photograph of a young woman in a camel wool trench coat, black turtleneck, wide-leg trousers, and burgundy leather ankle boots walking outside a limestone building in soft morning daylight.',
    goal: 'Show her entire outfit from head to burgundy ankle boots.',
    options: [
      'Subject identification',
      'Camera framing & ground clearance',
      'Clothing and accessories',
      'Lighting',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Spot on! Naming the boots alone does not guarantee they appear in frame. Without explicit "full-body shot from head to toe with pavement visible below her boots," models frequently default to a waist-up or knee-up crop.',
    feedbackWrong:
      'Look closely at what is already there: subject ("a young woman"), clothing ("trench coat... boots"), and lighting ("soft morning daylight") are all present. What controls whether the boots are actually visible? Camera framing!',
  },
  {
    id: 'anat-ex-2',
    title: 'The Crowded Café Surprise',
    incompletePrompt:
      'Medium close-up of a smiling woman in a pink blazer holding a matcha latte inside a cozy coffee shop, warm window light, photorealistic lifestyle photo.',
    goal: 'Keep the focus cleanly on one single woman without random people photobombing right beside her.',
    options: [
      'Subject count & negative boundary',
      'Main objective',
      'Visual aesthetic',
      'Actions',
    ],
    correctIndex: 0,
    feedbackCorrect:
      'Yes! Coffee shops naturally imply other patrons. Adding explicit subject count ("one solo woman") and a gentle restriction ("empty seats beside her, no extra people near the table") protects your composition.',
    feedbackWrong:
      'The aesthetic ("photorealistic lifestyle photo"), objective, and action ("holding a matcha latte") are already stated. The missing guardrails are Subject Count and Restrictions to keep the café focused on a solo subject.',
  },
  {
    id: 'anat-ex-3',
    title: 'The Plastic Wax Skin Problem',
    incompletePrompt:
      'Close-up of a woman with dark curly hair wearing gold hoop earrings sitting in a bedroom. Natural smile, looking at camera.',
    goal: 'Produce a natural, authentic human photograph that looks shot on a real camera rather than smooth 3D CGI.',
    options: [
      'Subject count',
      'Visual aesthetic & lighting direction',
      'Clothing and accessories',
      'Subject positioning',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Exactly! Without lighting direction ("soft window daylight from the left") and visual aesthetic cues ("shot on 85mm lens, natural skin pores and fabric texture"), many models fall back on glossy, over-smoothed default rendering.',
    feedbackWrong:
      'Accessories (gold hoop earrings) and positioning (sitting in a bedroom) are already written. Look at why the image might render looking plastic: there is zero Lighting or Visual Aesthetic instruction!',
  },
  {
    id: 'anat-ex-4',
    title: 'The Ruined Shirt Edit',
    incompletePrompt:
      'Using the uploaded photo of Maya at the café, change her blouse to emerald green silk.',
    goal: 'Swap ONLY the blouse color while keeping her face, hair, pose, marble table, and café background completely identical.',
    options: [
      'Aspect ratio',
      'Preservation instructions & restrictions',
      'Mood',
      'Environment',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correct! In editing prompts, forgetting Preservation Instructions ("preserve her exact facial features, hair, pose, marble table, and background") invites the model to re-imagine the whole scene.',
    feedbackWrong:
      'When editing an existing photo, the environment and aspect ratio already exist in the original file. What is critically missing is telling the AI what to PRESERVE unchanged!',
  },
  {
    id: 'anat-ex-5',
    title: 'The Generic Beauty Trap',
    incompletePrompt:
      'Luxury editorial portrait of one solo pretty woman with nice long hair wearing a beautiful pink dress in a nice garden during golden hour, 4:5 vertical.',
    goal: 'Achieve consistent, predictable facial features, hairstyle, and fabric details every time.',
    options: [
      'Aspect ratio',
      'Observable physical appearance & specific fabric details',
      'Main objective',
      'Camera framing',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Brilliant catch! Words like "pretty", "nice", and "beautiful" are subjective opinions—not visual facts. Replacing them with exact face shape, skin tone, hair texture/length, and dress fabric gives the model concrete instructions.',
    feedbackWrong:
      'Main objective ("Luxury editorial portrait") and aspect ratio ("4:5 vertical") are already present. Look at the adjectives: "pretty", "nice", "beautiful"—those are subjective gaps where observable Physical Appearance and Clothing Materials belong.',
  },
];

export interface DescriptiveCategory {
  id: string;
  category: string;
  vague: string;
  specific: string;
  whyItWorks: string;
}

export const DESCRIPTIVE_CATEGORIES: DescriptiveCategory[] = [
  {
    id: 'face-structure',
    category: 'Facial Structure',
    vague: 'A woman with a pretty face.',
    specific: 'A woman with a balanced oval face, softly defined cheekbones, and a gently tapered jawline.',
    whyItWorks: 'Models render bone structure consistently when given geometric shapes (oval, heart-shaped, square jaw) instead of value judgments.',
  },
  {
    id: 'skin-tone',
    category: 'Skin Tone & Undertones',
    vague: 'Nice glowing skin.',
    specific: 'Rich warm-brown skin with golden undertones and subtle natural skin texture across the cheeks and nose.',
    whyItWorks: 'Naming hue + undertone + natural texture prevents washed-out highlights or airbrushed plastic smoothing.',
  },
  {
    id: 'eye-shape',
    category: 'Eye Shapes',
    vague: 'Beautiful expressive eyes.',
    specific: 'Almond-shaped dark espresso eyes with subtle upper-lid creases and warm window catchlights.',
    whyItWorks: 'Shape ("almond", "hooded", "round") + iris color + catchlight makes portraits look alive and consistent.',
  },
  {
    id: 'eyebrows',
    category: 'Eyebrow Shapes',
    vague: 'Good eyebrows.',
    specific: 'Naturally full, softly arched dark-brown eyebrows with neat feathered hair strokes.',
    whyItWorks: 'Eyebrows dramatically shift perceived age and expression; describing arch and fullness stabilizes facial identity.',
  },
  {
    id: 'hair-texture',
    category: 'Hair Textures',
    vague: 'Nice wavy hair.',
    specific: 'Sleek black body-wave hair parted cleanly down the middle with soft, defined S-waves.',
    whyItWorks: '"Wavy" can mean beachy, frizzy, or tight curls; "body-wave with center part" locks in the exact silhouette.',
  },
  {
    id: 'hair-length',
    category: 'Hair Lengths',
    vague: 'Long dark hair.',
    specific: 'Waist-length jet-black hair cascading over both shoulders down past the ribcage.',
    whyItWorks: 'Anchoring length to body landmarks (chin-length, collarbone-grazing, mid-back, waist-length) avoids random length changes.',
  },
  {
    id: 'body-proportions',
    category: 'Body Proportions',
    vague: 'A stylish model figure.',
    specific: 'Tall, slender-athletic build with relaxed upright posture and natural shoulder width.',
    whyItWorks: 'Objective build descriptors prevent exaggerated mannequin proportions or shifting body types across scenes.',
  },
  {
    id: 'clothing-materials',
    category: 'Clothing Materials',
    vague: 'A luxury pink top.',
    specific: 'A structured blush-pink linen blazer layered over a matte ivory silk camisole.',
    whyItWorks: 'Different materials catch light differently—linen shows crisp weave and creases; silk drapes smoothly with soft sheen.',
  },
  {
    id: 'fabric-textures',
    category: 'Fabric Textures',
    vague: 'A cozy sweater.',
    specific: 'A chunky cable-knit baby-pink cashmere sweater with ribbed cuffs and visible soft yarn fibers.',
    whyItWorks: 'Naming knit style and fiber texture elevates realism far more than calling something "cozy" or "expensive".',
  },
  {
    id: 'accessories',
    category: 'Accessories',
    vague: 'Wearing cute jewelry and a bag.',
    specific: 'Small 18k champagne-gold huggie hoop earrings, a thin herringbone necklace, and a structured cream leather crossbody bag.',
    whyItWorks: 'Precise scale ("small huggie hoops") stops AI from inventing oversized costume jewelry.',
  },
  {
    id: 'architecture',
    category: 'Architectural Styles',
    vague: 'Standing outside a pretty building.',
    specific: 'Standing outside a Haussmann-style Parisian limestone storefront with tall arched oak doors and a striped cream canvas awning.',
    whyItWorks: 'Specific architectural styles give the model coherent stonework, window proportions, and signage.',
  },
  {
    id: 'interiors',
    category: 'Interior Environments',
    vague: 'A nice aesthetic room.',
    specific: 'A sunlit minimalist studio apartment with pale travertine side tables, boucle armchairs, and sheer linen curtains diffusing morning light.',
    whyItWorks: '"Aesthetic" means nothing visually. Naming 3 concrete furniture/surface elements creates an intentional interior.',
  },
  {
    id: 'expressions',
    category: 'Emotional Expressions',
    vague: 'Looking happy.',
    specific: 'Smiling softly with parted lips, relaxed crinkles near the corners of her eyes, and chin slightly lifted.',
    whyItWorks: 'Micro-muscle details prevent exaggerated toothy grins or frozen wax smiles.',
  },
  {
    id: 'positioning',
    category: 'Physical Positioning',
    vague: 'Sitting at a table.',
    specific: 'Seated slightly angled toward the right window, left forearm resting naturally on the marble tabletop, legs crossed comfortably at the ankles.',
    whyItWorks: 'Clear limb placement prevents floating hands, extra fingers, or awkward frontal stiffness.',
  },
];

export interface FillBlankExercise {
  id: string;
  promptTemplate: string;
  hints: string[];
  sampleAnswer: string;
}

export const FILL_BLANK_EXERCISES: FillBlankExercise[] = [
  {
    id: 'fb-1',
    promptTemplate:
      'Medium portrait of a [skin tone & undertone] woman with a [face shape] face, [eye shape & color], and [hair length & texture] hair, wearing a [fabric & garment].',
    hints: ['Name a real undertone', 'Use a geometric face shape', 'Anchor hair length to shoulders/chest/waist', 'Specify fabric like silk, linen, or knit'],
    sampleAnswer:
      'Medium portrait of a deep-brown-skinned woman with warm caramel undertones, a heart-shaped face, almond-shaped dark brown eyes, and collarbone-grazing black coiled hair, wearing a structured blush-pink bouclé tweed jacket.',
  },
  {
    id: 'fb-2',
    promptTemplate:
      'Product photograph of a [material & shape] skincare serum bottle resting on a [surface texture], lit by [light direction & quality], with [background mood].',
    hints: ['Frosted glass? Faceted crystal?', 'Travertine stone? Brushed marble?', 'Soft morning window light from camera left?', 'Muted plaster wall?'],
    sampleAnswer:
      'Product photograph of a frosted blush-glass dropper serum bottle with a champagne-gold cap resting on porous cream travertine stone, lit by soft directional morning sunlight from camera left, against a warm minimalist plaster backdrop.',
  },
];

export interface SentenceRewriteExercise {
  id: string;
  weakPrompt: string;
  diagnosisPrompt: string;
  teacherTargetChecklist: string[];
  instructorExample: string;
}

export const SENTENCE_REWRITE_EXERCISES: SentenceRewriteExercise[] = [
  {
    id: 'rw-1',
    weakPrompt: 'A gorgeous influencer taking a cute aesthetic photo in a luxurious cafe.',
    diagnosisPrompt: 'Replace "gorgeous", "cute", "aesthetic", and "luxurious" with observable facial traits, specific clothing fabric, exact action, and 3 real café materials.',
    teacherTargetChecklist: [
      'Replaced "gorgeous" with face/hair/skin details',
      'Named exact garment fabric and color',
      'Specified café materials (marble, brass, linen, wood)',
      'Added camera framing and lighting source',
    ],
    instructorExample:
      'Medium editorial photograph of one solo woman in her mid-twenties with warm tan skin, softly arched brows, and sleek shoulder-length chestnut hair, wearing a crisp ivory poplin button-down and delicate gold watch, seated at a veined white marble café table with a ceramic latte cup beside tall arched windows in soft morning daylight.',
  },
  {
    id: 'rw-2',
    weakPrompt: 'A realistic stylish outfit photo of a woman standing outside looking confident.',
    diagnosisPrompt: 'Prevent cropped shoes, specify every garment from top to shoes, describe confident posture physically, and anchor the street setting.',
    teacherTargetChecklist: [
      'Included explicit full-body framing + visible shoes + ground surface',
      'Described posture physically instead of just writing "confident"',
      'Named street environment and natural light quality',
    ],
    instructorExample:
      'Full-body street-style photograph from head to toe showing clear stone pavement beneath her shoes, featuring an adult woman with dark braided hair standing upright with one hand in the pocket of her tailored dusty-rose trench coat, wearing cream pleated trousers and pointed-toe leather heels on a quiet tree-lined city sidewalk in overcast natural daylight.',
  },
];

export type VocabCategory = 'framing' | 'angles' | 'lighting' | 'aesthetics';

export interface VocabEntry {
  id: string;
  term: string;
  category: VocabCategory;
  photoSrc?: string;
  photoAlt?: string;
  diagramKind?: string;
  whenToUse: string;
  promptPhrase: string;
  watchOut: string;
}

export const VOCAB_ENTRIES: VocabEntry[] = [
  // Camera Framing (9)
  {
    id: 'frame-ecu',
    term: 'Extreme Close-Up (ECU)',
    category: 'framing',
    diagramKind: 'frame-ecu',
    whenToUse: 'Use when showcasing micro-details: eyelash texture, lip gloss sheen, jewelry engraving, or emotional intensity in a single gaze.',
    promptPhrase: 'Extreme close-up macro shot framing only the eyes, nose bridge, and cheekbones',
    watchOut: 'Do not expect clothing or setting details to show—the frame is intentionally filled by one facial feature.',
  },
  {
    id: 'frame-cu',
    term: 'Close-Up (CU)',
    category: 'framing',
    photoSrc: STUDIO_PHOTOS.closeUpPortrait,
    photoAlt: 'Close-up portrait of Maya from collarbones up in soft café daylight',
    whenToUse: 'Ideal for beauty campaigns, facial identity reference sheets, and emotional storytelling where expression leads.',
    promptPhrase: 'Close-up portrait framed from the collarbones up with soft headroom above her hair',
    watchOut: 'Always mention collarbones or shoulders so the model does not crop awkwardly at the chin.',
  },
  {
    id: 'frame-mcu',
    term: 'Medium Close-Up (MCU)',
    category: 'framing',
    diagramKind: 'frame-mcu',
    whenToUse: 'Best for talking-head creator reels, podcast thumbnails, and showcasing collars, necklaces, and upper-body posture.',
    promptPhrase: 'Medium close-up framed from mid-chest up',
    watchOut: 'Keep hand gestures minimal unless elbows/hands are explicitly placed within chest height.',
  },
  {
    id: 'frame-ms',
    term: 'Medium Shot (MS)',
    category: 'framing',
    photoSrc: STUDIO_PHOTOS.goldenHourMedium,
    photoAlt: 'Medium waist-up photograph of Maya seated at a marble bistro table in golden-hour sunlight',
    whenToUse: 'The workhorse of lifestyle and café photography—shows waist-up wardrobe, table props, hands, and clear facial expression together.',
    promptPhrase: 'Medium waist-up shot seated at a round marble bistro table',
    watchOut: 'Specify where hands rest so fingers do not hover awkwardly near frame borders.',
  },
  {
    id: 'frame-cowboy',
    term: 'Cowboy Shot (American Shot)',
    category: 'framing',
    diagramKind: 'frame-cowboy',
    whenToUse: 'Framed from mid-thigh up; perfect for showcasing handbags, jacket length, belts, and confident walking stances.',
    promptPhrase: 'Cowboy shot framed from mid-thigh up with generous headroom',
    watchOut: 'Tell the model "framed from mid-thigh up" rather than relying solely on "cowboy shot" if using a literal natural-language model that might think of Western attire.',
  },
  {
    id: 'frame-3q',
    term: 'Three-Quarter Shot',
    category: 'framing',
    diagramKind: 'frame-3q',
    whenToUse: 'Framed from just below the knees up; great for dresses, midi skirts, coats, and dynamic standing poses when shoes are not the focus.',
    promptPhrase: 'Three-quarter length portrait framed from just below the knees up',
    watchOut: 'Never crop directly through the kneecap joint—always frame slightly above or below the knees.',
  },
  {
    id: 'frame-fb',
    term: 'Full-Body Shot',
    category: 'framing',
    photoSrc: STUDIO_PHOTOS.fullBodyStanding,
    photoAlt: 'Uncropped full-body standing portrait showing entire head with headroom and complete cream heels on stone pavement',
    whenToUse: 'Mandatory whenever outfits, trousers, silhouettes, or footwear must be seen cleanly from crown of head to soles of shoes.',
    promptPhrase: 'Uncropped full-body photograph showing entire head with headroom and complete shoes resting on stone pavement',
    watchOut: 'Always name the shoes AND the ground surface beneath them; otherwise models frequently crop ankles.',
  },
  {
    id: 'frame-wide',
    term: 'Wide Shot (Establishing)',
    category: 'framing',
    photoSrc: STUDIO_PHOTOS.wideCafeInterior,
    photoAlt: 'Wide-angle interior photograph of a sunlit Parisian-inspired café with arched windows and bistro seating',
    whenToUse: 'Establishes where the scene takes place—architectural scale, furniture layout, windows, and spatial atmosphere.',
    promptPhrase: 'Wide-angle 24mm establishing photograph capturing the entire sunlit café interior and window architecture',
    watchOut: 'Expect small facial details to be softer in wide shots; do not demand macro makeup precision at 24mm distance.',
  },
  {
    id: 'frame-ews',
    term: 'Extreme Wide Shot (EWS)',
    category: 'framing',
    diagramKind: 'frame-ews',
    whenToUse: 'Shows vast landscapes, city plazas, or grand exteriors where the human figure occupies only a tiny fraction of the frame.',
    promptPhrase: 'Extreme wide panoramic shot with the lone figure small in the lower third against grand architecture',
    watchOut: 'Avoid over-describing tiny facial features in extreme wide prompts—focus instead on silhouette, coat color, and landscape.',
  },

  // Camera Angles (12)
  {
    id: 'ang-eye',
    term: 'Eye-Level Angle',
    category: 'angles',
    diagramKind: 'ang-eye',
    whenToUse: 'Natural, relatable, peer-to-peer connection. Standard choice for portraits, editorial beauty, and authentic lifestyle.',
    promptPhrase: 'Shot at direct eye-level with the camera parallel to the subject’s face',
    watchOut: 'Without mentioning eye-level, tall standing scenes can subtly drift slightly high or low.',
  },
  {
    id: 'ang-high',
    term: 'High Angle',
    category: 'angles',
    diagramKind: 'ang-high',
    whenToUse: 'Camera looks down ~30–45° toward the subject; great for seated café flat-lays, soft vulnerable moods, or showcasing tabletop props.',
    promptPhrase: 'High-angle perspective looking gently downward at a 35-degree angle',
    watchOut: 'Extreme high angles can shorten leg proportions in standing shots.',
  },
  {
    id: 'ang-low',
    term: 'Low Angle',
    category: 'angles',
    diagramKind: 'ang-low',
    whenToUse: 'Camera positioned below waist/chest looking upward; creates heroic stature, elongates fashion silhouettes, and frames ceilings/sky.',
    promptPhrase: 'Low-angle fashion perspective shot from hip height looking slightly upward',
    watchOut: 'Keep the tilt subtle (15–25°) for beauty work to avoid unflattering chin distortion.',
  },
  {
    id: 'ang-birds',
    term: "Bird's-Eye View (Top-Down)",
    category: 'angles',
    diagramKind: 'ang-birds',
    whenToUse: 'Directly overhead 90° view—classic for flat-lay stationery, latte art, skincare arrangements, and architectural courtyard geometry.',
    promptPhrase: 'Directly overhead 90-degree bird’s-eye flat-lay angle looking straight down',
    watchOut: 'State "90-degree perpendicular flat-lay" if you do not want tilted perspective.',
  },
  {
    id: 'ang-worms',
    term: "Worm's-Eye View",
    category: 'angles',
    diagramKind: 'ang-worms',
    whenToUse: 'Camera near the floor looking steeply upward; dramatic sneaker campaigns, towering buildings, and bold editorial fashion.',
    promptPhrase: 'Extreme worm’s-eye view from ground level looking steeply upward past shoes toward the sky',
    watchOut: 'Warn against fish-eye warping unless intentional.',
  },
  {
    id: 'ang-dutch',
    term: 'Dutch Angle (Tilted Horizon)',
    category: 'angles',
    diagramKind: 'ang-dutch',
    whenToUse: 'Camera tilted diagonally 15–30° off level; adds restless energy, runway dynamism, or cinematic tension.',
    promptPhrase: 'Dynamic Dutch angle with a 20-degree tilted horizon line',
    watchOut: 'Avoid Dutch angles for calm luxury or corporate portraits—it immediately signals tension or motion.',
  },
  {
    id: 'ang-ots',
    term: 'Over-the-Shoulder (OTS)',
    category: 'angles',
    diagramKind: 'ang-ots',
    whenToUse: 'Essential for two-character dialogue, journaling over a desk, or showing what a character is looking at.',
    promptPhrase: 'Over-the-shoulder perspective framed past the softly blurred right shoulder of Character A looking at Character B',
    watchOut: 'Clearly identify which character’s shoulder is in the foreground so the subjects do not swap places.',
  },
  {
    id: 'ang-pov',
    term: 'Point-of-View (POV)',
    category: 'angles',
    diagramKind: 'ang-pov',
    whenToUse: 'First-person camera showing hands holding a notebook, coffee cup, or steering wheel exactly as the viewer sees them.',
    promptPhrase: 'First-person point-of-view looking down at two hands opening a pink composition notebook on a desk',
    watchOut: 'Make sure you specify "looking down at hands" so the model does not render a third-person portrait.',
  },
  {
    id: 'ang-front',
    term: 'Front-Facing View',
    category: 'angles',
    diagramKind: 'ang-front',
    whenToUse: 'Symmetrical straight-on view; best for garment lookbooks, character turnaround sheets, and clean identity references.',
    promptPhrase: 'Straight-on front-facing symmetrical view looking directly into the lens',
    watchOut: 'Add a slight shoulder turn or relaxed hands in lifestyle shots so front-facing does not feel stiff like an ID card.',
  },
  {
    id: 'ang-3q',
    term: 'Three-Quarter Profile',
    category: 'angles',
    diagramKind: 'ang-3q',
    whenToUse: 'Most flattering portrait orientation—face and body angled ~45° while eyes can either look at camera or off-frame.',
    promptPhrase: 'Three-quarter profile angle showing cheekbone depth and jawline contour',
    watchOut: 'Specify whether her gaze is "looking toward the camera" or "gazing softly toward the window".',
  },
  {
    id: 'ang-side',
    term: 'Side Profile (90°)',
    category: 'angles',
    diagramKind: 'ang-side',
    whenToUse: 'Pure 90-degree silhouette showing nose bridge, lash line, hair length down the back, or dramatic rim light.',
    promptPhrase: 'Clean 90-degree side profile facing camera right',
    watchOut: 'State "facing camera left" or "facing camera right" to maintain continuity across frames.',
  },
  {
    id: 'ang-rear',
    term: 'Rear View (From Behind)',
    category: 'angles',
    diagramKind: 'ang-rear',
    whenToUse: 'Captures hairstyle back details, coat tailoring, walking away into a landscape, or mystery.',
    promptPhrase: 'Rear view photographed from directly behind the subject walking down the stone walkway',
    watchOut: 'Remind the model that her face is turned away so it does not awkwardly twist her head backward.',
  },

  // Lighting (10)
  {
    id: 'light-day',
    term: 'Natural Daylight',
    category: 'lighting',
    photoSrc: STUDIO_PHOTOS.closeUpPortrait,
    photoAlt: 'Soft natural window daylight illuminating Maya inside a bright café',
    whenToUse: 'Clean, true-to-life skin tones and neutral color accuracy; ideal for daytime lifestyle, skincare, and authentic tutorials.',
    promptPhrase: 'Soft natural morning window daylight from camera left',
    watchOut: 'Always pair "natural daylight" with "soft" or "overcast" unless you want harsh midday overhead shadows.',
  },
  {
    id: 'light-golden',
    term: 'Golden-Hour Lighting',
    category: 'lighting',
    photoSrc: STUDIO_PHOTOS.goldenHourMedium,
    photoAlt: 'Warm sunset golden-hour rim light glowing along Maya’s hair and shoulders',
    whenToUse: 'One hour before sunset—creates warm honey skin tones, glowing hair rim light, and romantic nostalgic depth.',
    promptPhrase: 'Warm golden-hour late-afternoon sunlight casting a soft amber rim glow along her hair and shoulders',
    watchOut: 'Specify "subtle warm glow" if you want accurate pink/white wardrobe colors without turning everything orange.',
  },
  {
    id: 'light-soft',
    term: 'Soft Diffused Lighting',
    category: 'lighting',
    diagramKind: 'light-soft',
    whenToUse: 'Large light source (sheer curtains, softbox, open shade) producing smooth shadow transitions and flattering skin.',
    promptPhrase: 'Soft diffused lighting through sheer linen curtains with gentle, low-contrast shadows',
    watchOut: 'Combine with a slight directional cue ("from the left") so faces stay sculpted rather than flat.',
  },
  {
    id: 'light-hard',
    term: 'Hard Directional Lighting',
    category: 'lighting',
    diagramKind: 'light-hard',
    whenToUse: 'Crisp, sharp-edged shadows from direct midday sun or bare spotlight—bold high-fashion summer and architectural editorial.',
    promptPhrase: 'Crisp hard directional sunlight casting sharp geometric shadow edges across the stone wall',
    watchOut: 'Hard light exaggerates texture; avoid on tight beauty close-ups unless crisp fashion edge is your goal.',
  },
  {
    id: 'light-studio',
    term: 'Controlled Studio Lighting',
    category: 'lighting',
    photoSrc: STUDIO_PHOTOS.luxuryPerfumeCampaign,
    photoAlt: 'Clean studio directional lighting on a crystal perfume bottle on travertine stone',
    whenToUse: 'Precision-lit e-commerce, perfume campaigns, beauty packshots, and consistent character lookbooks.',
    promptPhrase: 'Controlled commercial studio lighting with large diffused key light and crisp specular glass highlights',
    watchOut: 'Name the backdrop and surface reflections so studio light interacts realistically with materials.',
  },
  {
    id: 'light-lowkey',
    term: 'Low-Key Lighting',
    category: 'lighting',
    photoSrc: STUDIO_PHOTOS.lowKeyStudio,
    photoAlt: 'Dramatic low-key studio portrait lit by a single side key light against a deep charcoal background',
    whenToUse: 'Moody, luxurious, dramatic storytelling where deep shadows dominate and a single key light sculpts the subject.',
    promptPhrase: 'Dramatic low-key lighting with a single side key light, deep charcoal shadows, and rich contrast',
    watchOut: 'Ensure at least one side of the face receives clean key illumination so facial features remain recognizable.',
  },
  {
    id: 'light-highkey',
    term: 'High-Key Lighting',
    category: 'lighting',
    diagramKind: 'light-highkey',
    whenToUse: 'Bright, airy, minimal-shadow illumination—clean skincare, bridal, stationery, and optimistic daytime campaigns.',
    promptPhrase: 'Bright high-key illumination with airy white fill light and delicate minimal shadows',
    watchOut: 'Specify rich midtones in eyes and hair so highlights do not blow out into pure white.',
  },
  {
    id: 'light-back',
    term: 'Backlighting (Rim Light)',
    category: 'lighting',
    diagramKind: 'light-back',
    whenToUse: 'Primary light positioned behind the subject—creates a luminous halo along hair edges and translucent fabrics.',
    promptPhrase: 'Warm backlighting behind her silhouette creating a crisp luminous hair halo while soft front fill preserves facial detail',
    watchOut: 'Always ask for "soft front fill on the face" if you still want her expression clearly visible.',
  },
  {
    id: 'light-cine',
    term: 'Cinematic Lighting',
    category: 'lighting',
    diagramKind: 'light-cine',
    whenToUse: 'Motivated practical lights (table lamps, neon signs, warm window beams) paired with balanced shadow depth.',
    promptPhrase: 'Motivated cinematic lighting combining a warm brass table lamp key light with cool twilight window fill',
    watchOut: 'Never just write "cinematic lighting"—name the actual light sources (lamp, window, streetglow) that motivate it.',
  },
  {
    id: 'light-sil',
    term: 'Silhouette Lighting',
    category: 'lighting',
    diagramKind: 'light-sil',
    whenToUse: 'Strong background glow with near-zero front fill so the subject reads purely as a clean dark outline.',
    promptPhrase: 'True silhouette lighting against a bright sunset doorway with the subject rendered as a crisp dark outline',
    watchOut: 'Do not describe detailed eye makeup or necklace details in a silhouette prompt—they conflict with pure shadow.',
  },

  // Visual Aesthetics (9)
  {
    id: 'aes-photo',
    term: 'Photorealistic Human Photography',
    category: 'aesthetics',
    photoSrc: STUDIO_PHOTOS.closeUpPortrait,
    photoAlt: 'Photorealistic close-up human portrait with natural skin pores and fabric knit texture',
    whenToUse: 'Everyday authenticity—real skin pores, stray baby hairs, natural fabric folds, and candid lens optics.',
    promptPhrase: 'Authentic photorealistic photography, natural skin texture, unretouched realism, 85mm prime lens',
    watchOut: 'Avoid combining "photorealistic" with buzzwords like "hyper-detailed 8k CGI masterpiece" which trigger artificial gloss.',
  },
  {
    id: 'aes-editorial',
    term: 'Editorial Photography',
    category: 'aesthetics',
    photoSrc: STUDIO_PHOTOS.fullBodyStanding,
    photoAlt: 'Editorial fashion street-style photograph outside a Parisian café',
    whenToUse: 'Magazine-worthy styling, deliberate posture, elevated color harmony, and curated architectural backdrops.',
    promptPhrase: 'High-fashion magazine editorial photography, intentional composition, refined color palette',
    watchOut: 'State whether you want relaxed lifestyle movement or high-fashion sculptural posing.',
  },
  {
    id: 'aes-lifestyle',
    term: 'Lifestyle Photography',
    category: 'aesthetics',
    photoSrc: STUDIO_PHOTOS.goldenHourMedium,
    photoAlt: 'Candid lifestyle bistro photograph during golden hour',
    whenToUse: 'Aspirational yet relatable daily moments—coffee mornings, workspace setups, creator brand storytelling.',
    promptPhrase: 'Candid lifestyle photography with natural relaxed posture and warm environmental storytelling',
    watchOut: 'Give the subject a small natural prop or micro-action so she feels caught in the moment.',
  },
  {
    id: 'aes-cine',
    term: 'Cinematic Realism',
    category: 'aesthetics',
    diagramKind: 'aes-cine',
    whenToUse: 'Film-still storytelling with 35mm anamorphic depth, motivated shadows, and subtle filmic contrast.',
    promptPhrase: '35mm cinematic film still aesthetic, subtle organic grain, atmospheric depth, motivated lighting',
    watchOut: 'Keep color grading specific ("warm amber and charcoal tones") rather than vague "cinematic colors".',
  },
  {
    id: 'aes-vintage',
    term: 'Vintage Film Photography',
    category: 'aesthetics',
    diagramKind: 'aes-vintage',
    whenToUse: '1990s/70s analog warmth, subtle Kodak-style grain, softer highlight roll-off, and nostalgic candid energy.',
    promptPhrase: '1990s 35mm analog film photography, soft highlight roll-off, fine organic film grain, gentle warm cast',
    watchOut: 'Clarify "clean focus with subtle film grain" so the model does not produce blurry low-resolution artifacts.',
  },
  {
    id: 'aes-doc',
    term: 'Documentary Photography',
    category: 'aesthetics',
    diagramKind: 'aes-doc',
    whenToUse: 'Unstaged observational realism—authentic street scenes, real kitchens, natural asymmetrical framing.',
    promptPhrase: 'Observational documentary photography, candid unposed moment, available ambient light, 35mm lens',
    watchOut: 'Do not ask for glamorous studio beauty lighting alongside documentary style—they contradict.',
  },
  {
    id: 'aes-luxury',
    term: 'Luxury Campaign Photography',
    category: 'aesthetics',
    photoSrc: STUDIO_PHOTOS.luxuryPerfumeCampaign,
    photoAlt: 'Luxury perfume campaign photograph on pink travertine stone with silk ribbon',
    whenToUse: 'Fragrance, couture, jewelry, and high-ticket product launches featuring stone, silk, glass, and sculpted light.',
    promptPhrase: 'Minimalist luxury commercial campaign photography, travertine and silk textures, crisp controlled studio lighting',
    watchOut: 'Restraint creates luxury—limit props to 2–3 tactile materials instead of cluttering the frame.',
  },
  {
    id: 'aes-3d',
    term: '3D Stylized Animation',
    category: 'aesthetics',
    diagramKind: 'aes-3d',
    whenToUse: 'Intentional stylized character worlds, playful brand mascots, or sculpted matte-clay 3D storytelling.',
    promptPhrase: 'Stylized 3D animated film aesthetic, soft subsurface scattering, sculpted matte textures, warm studio bounce light',
    watchOut: 'Never accidentally mix "3D animation" into a human photography prompt—pick one medium cleanly.',
  },
  {
    id: 'aes-illus',
    term: 'Editorial Illustration',
    category: 'aesthetics',
    diagramKind: 'aes-illus',
    whenToUse: 'Book covers, stationery prints, fashion sketches, and gouache/watercolor storytelling.',
    promptPhrase: 'Hand-painted gouache and colored-pencil fashion editorial illustration on textured cream cotton paper',
    watchOut: 'Specify the physical medium (gouache, ink line, watercolor) so the style stays cohesive.',
  },
];

export interface ProgressiveStage {
  stageNumber: number;
  title: string;
  promptText: string;
  visualKind: 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4';
  photoSrc?: string;
  whatChanged: string[];
  whyItMatters: string;
}

export const PROGRESSIVE_STAGES: ProgressiveStage[] = [
  {
    stageNumber: 1,
    title: 'Stage 1 — Basic Idea',
    promptText: 'A luxury perfume bottle on pink stone.',
    visualKind: 'stage-1',
    whatChanged: [
      'Only names the object ("perfume bottle") and surface ("pink stone").',
      'Zero camera framing, lighting direction, material clarity, or mood.',
    ],
    whyItMatters: 'The model has to guess everything—glass shape, bottle label clutter, camera height, lighting, and background—leading to generic, inconsistent outputs.',
  },
  {
    stageNumber: 2,
    title: 'Stage 2 — Descriptive Foundation',
    promptText:
      'A faceted crystal perfume bottle with a champagne-gold cap resting on pale pink porous travertine stone beside a draped blush silk ribbon.',
    visualKind: 'stage-2',
    whatChanged: [
      'Added observable bottle geometry ("faceted crystal") and cap finish ("champagne-gold").',
      'Replaced generic "pink stone" with real material texture ("pale pink porous travertine").',
      'Introduced one purposeful tactile prop ("draped blush silk ribbon").',
    ],
    whyItMatters: 'Material words control light refraction and surface realism far better than subjective words like "pretty" or "expensive".',
  },
  {
    stageNumber: 3,
    title: 'Stage 3 — Intentional Composition',
    promptText:
      'Medium close-up eye-level product shot centered on a faceted crystal perfume bottle with a champagne-gold cap resting on the front edge of pale pink travertine stone, with a softly draped blush silk ribbon to the right and an out-of-focus sunlit cream curtain behind.',
    visualKind: 'stage-3',
    whatChanged: [
      'Locked in Camera Framing ("Medium close-up") and Camera Angle ("eye-level").',
      'Defined exact Spatial Placement (bottle centered on stone edge, ribbon to the right, uncluttered background depth).',
    ],
    whyItMatters: 'Framing and placement stop the bottle from getting lost in the frame or buried behind accidental props.',
  },
  {
    stageNumber: 4,
    title: 'Stage 4 — Refined Final Prompt',
    promptText:
      'Minimalist luxury commercial campaign photograph, vertical 3:4 framing. Eye-level medium close-up of a faceted crystal perfume bottle with a brushed champagne-gold cap resting on pale pink travertine stone beside a softly draped blush silk ribbon. Soft directional morning window light from camera left creating crisp glass refractions and gentle natural shadows. Shallow depth of field, clean studio cream background, no busy props or extra text clutter.',
    visualKind: 'stage-4',
    photoSrc: STUDIO_PHOTOS.luxuryPerfumeCampaign,
    whatChanged: [
      'Opened with clear Main Objective + Aspect Ratio ("Minimalist luxury commercial campaign photograph, vertical 3:4").',
      'Added directional Lighting ("soft directional morning window light from camera left") for crisp crystal highlights.',
      'Closed with concise Restrictions ("no busy props or extra text clutter").',
    ],
    whyItMatters: 'Every single sentence has a job—zero filler adjectives, zero conflicting styles, complete creative control.',
  },
];

export interface ReferenceExercise {
  id: string;
  scenario: string;
  goal: string;
  references: { label: string; description: string }[];
  elements: { id: string; label: string; correctRef: string }[];
  explanation: string;
}

export const REFERENCE_EXERCISES: ReferenceExercise[] = [
  {
    id: 'ref-ex-1',
    scenario: 'The Brand Lookbook Swap',
    goal: 'Place your recurring character Maya into a brand-new velvet evening gown inside a Parisian hotel lobby.',
    references: [
      { label: 'Ref 1', description: 'Studio headshot of Maya (face, almond eyes, hair)' },
      { label: 'Ref 2', description: 'Flat-lay photo of a plum velvet evening gown' },
      { label: 'Ref 3', description: 'Empty sunlit hotel lobby interior photo' },
    ],
    elements: [
      { id: 'el-face', label: 'Facial Identity & Hair', correctRef: 'Ref 1' },
      { id: 'el-wardrobe', label: 'Evening Gown Fabric & Cut', correctRef: 'Ref 2' },
      { id: 'el-setting', label: 'Hotel Lobby Architecture', correctRef: 'Ref 3' },
    ],
    explanation:
      'Prompt instruction: "Use Ref 1 strictly for the woman’s facial identity, skin tone, and hair. Dress her exclusively in the plum velvet gown from Ref 2. Place her inside the hotel lobby environment from Ref 3—do not blend Ref 2’s hanger or background."',
  },
  {
    id: 'ref-ex-2',
    scenario: 'Preventing Pose & Lighting Hijack',
    goal: 'Keep Maya’s exact identity and her blush linen blazer, but adopt the dramatic low-key side lighting and three-quarter pose from a reference editorial.',
    references: [
      { label: 'Ref 1', description: 'Maya wearing blush linen blazer in bright café' },
      { label: 'Ref 2', description: 'Editorial portrait in dramatic low-key side lighting & 3/4 pose (different model in black coat)' },
    ],
    elements: [
      { id: 'el-id', label: 'Maya’s Face & Blush Blazer', correctRef: 'Ref 1' },
      { id: 'el-pose', label: 'Three-Quarter Pose & Low-Key Lighting', correctRef: 'Ref 2' },
    ],
    explanation:
      'Without explicit separation ("Take ONLY the pose and low-key lighting from Ref 2; do NOT copy Ref 2’s face or black coat"), models frequently morph the two faces together or swap her blush blazer for the coat in Ref 2!',
  },
  {
    id: 'ref-ex-3',
    scenario: 'Hairstyle & Accessory Transfer',
    goal: 'Keep Maya’s face and outfit from Ref 1, apply the sleek high bun from Ref 2, and keep the sun-drenched terrace from Ref 3.',
    references: [
      { label: 'Ref 1', description: 'Maya in ivory silk blouse (currently hair down)' },
      { label: 'Ref 2', description: 'Close-up hair reference of a sleek braided high bun' },
      { label: 'Ref 3', description: 'Mediterranean stone terrace overlooking olive trees' },
    ],
    elements: [
      { id: 'el-face-outfit', label: 'Facial Features & Ivory Silk Blouse', correctRef: 'Ref 1' },
      { id: 'el-hair', label: 'Sleek Braided High Bun', correctRef: 'Ref 2' },
      { id: 'el-terrace', label: 'Stone Terrace Background', correctRef: 'Ref 3' },
    ],
    explanation:
      'State clearly: "Preserve Maya’s exact face and ivory blouse from Ref 1, replace only her hairstyle with the sleek braided high bun from Ref 2, and place her on the terrace from Ref 3."',
  },
];
