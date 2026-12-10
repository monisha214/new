export interface VideoSequenceExercise {
  id: string;
  title: string;
  goal: string;
  scrambledSteps: string[];
  correctOrder: string[];
  explanation: string;
}

export const VIDEO_SEQUENCE_EXERCISES: VideoSequenceExercise[] = [
  {
    id: 'vid-seq-1',
    title: 'Café Entrance & Seated Turn',
    goal: 'Order a natural 5-second clip where Maya enters, pauses, and takes a seat without teleporting or morphing.',
    scrambledSteps: [
      'She pulls out the rattan chair smoothly and sits down, placing both hands near her latte.',
      'Starting frame: Medium-wide eye-level shot at a sunlit Parisian café doorway; Maya stands calmly facing inward.',
      'She walks forward three measured steps toward the window table on the right while blinking naturally.',
      'Ending position: Seated upright facing three-quarters toward the window, camera locked steady on tripod.',
    ],
    correctOrder: [
      'Starting frame: Medium-wide eye-level shot at a sunlit Parisian café doorway; Maya stands calmly facing inward.',
      'She walks forward three measured steps toward the window table on the right while blinking naturally.',
      'She pulls out the rattan chair smoothly and sits down, placing both hands near her latte.',
      'Ending position: Seated upright facing three-quarters toward the window, camera locked steady on tripod.',
    ],
    explanation:
      'Video models perform best when you establish the starting frame first, walk through 1–2 continuous physical beats in chronological order, and define the resting ending pose and camera stability.',
  },
  {
    id: 'vid-seq-2',
    title: 'Product Unboxing & Eye Contact Reaction',
    goal: 'Sequence a calm 5-second creator reaction clip interacting with a perfume box.',
    scrambledSteps: [
      'Ending position: Holding the crystal bottle steadily at chest level with a gentle smile and natural eye blink.',
      'She lifts the champagne-gold box lid off smoothly with her right hand and reveals the bottle inside.',
      'Starting frame: Medium shot at a marble vanity desk; the blush gift box sits closed centered in front of Maya.',
      'Her eyes shift down toward the open box, widen slightly with pleased surprise, then look smoothly back toward the lens.',
    ],
    correctOrder: [
      'Starting frame: Medium shot at a marble vanity desk; the blush gift box sits closed centered in front of Maya.',
      'She lifts the champagne-gold box lid off smoothly with her right hand and reveals the bottle inside.',
      'Her eyes shift down toward the open box, widen slightly with pleased surprise, then look smoothly back toward the lens.',
      'Ending position: Holding the crystal bottle steadily at chest level with a gentle smile and natural eye blink.',
    ],
    explanation:
      'Object permanence fails when an item appears out of nowhere. Establishing the closed box first, opening it in beat 2, anchoring eye direction in beat 3, and locking the ending position keeps hands and bottle consistent.',
  },
  {
    id: 'vid-seq-3',
    title: 'Slow Walk, Stop & Turn to Camera',
    goal: 'Prevent robotic spinning or background warping during a street-style motion prompt.',
    scrambledSteps: [
      'She stops smoothly beside the limestone archway and turns her head gently over her left shoulder toward the lens.',
      'Starting frame: Three-quarter rear view of Maya walking away along a quiet sunlit sidewalk; fixed tracking camera behind her.',
      'She walks straight forward at a relaxed pace for two seconds while her linen trench coat sways naturally.',
      'Ending position: Paused cleanly in three-quarter profile, blinking naturally, with the limestone facade unchanged behind her.',
    ],
    correctOrder: [
      'Starting frame: Three-quarter rear view of Maya walking away along a quiet sunlit sidewalk; fixed tracking camera behind her.',
      'She walks straight forward at a relaxed pace for two seconds while her linen trench coat sways naturally.',
      'She stops smoothly beside the limestone archway and turns her head gently over her left shoulder toward the lens.',
      'Ending position: Paused cleanly in three-quarter profile, blinking naturally, with the limestone facade unchanged behind her.',
    ],
    explanation:
      'Asking a character to "walk, stop, turn 180 degrees, wave, smile, and sit" in a single 5-second clip overwhelms motion models. Separating walk -> stop -> gentle shoulder turn keeps motion fluid and natural.',
  },
];

export interface ConsistencyDrill {
  id: string;
  title: string;
  referenceSummary: string;
  driftedTraits: { id: string; label: string; isDrifted: boolean; detail: string }[];
  correctiveAdvice: string;
}

export const CONSISTENCY_DRILLS: ConsistencyDrill[] = [
  {
    id: 'cons-1',
    title: 'Scene A vs. Scene B: Café Morning to Evening Terrace',
    referenceSummary:
      'Character Bible for Maya: Oval face, warm bronze skin, almond dark brown eyes, middle-part waist-length black body-wave hair, small 2cm floral wrist tattoo on left inner wrist, delicate gold huggie hoops. Wardrobe for Scene B: Emerald silk blouse.',
    driftedTraits: [
      { id: 'd1', label: 'Left inner wrist floral tattoo vanished', isDrifted: true, detail: 'Permanent skin mark was omitted from Scene B’s prompt or hidden under unmentioned sleeves.' },
      { id: 'd2', label: 'Shirt changed from blush cashmere to emerald silk', isDrifted: false, detail: 'Intentional temporary wardrobe change requested for Scene B.' },
      { id: 'd3', label: 'Hair shortened from waist-length body-wave to chin-length bob', isDrifted: true, detail: 'Hair length drifted because Scene B only said "black hair" without anchoring length and texture.' },
      { id: 'd4', label: 'Nose bridge widened and eye shape became rounder', isDrifted: true, detail: 'Facial identity drifted without an identity reference photo or explicit facial geometry descriptors.' },
    ],
    correctiveAdvice:
      'Keep a locked "Character Bible" block separated from temporary wardrobe! Always repeat hair length, part, eye shape, and tattoo location—and attach a clear facial identity reference image when supported. Note: prompting alone reduces drift significantly, though some model seeds still introduce micro-variations requiring 1–2 re-rolls or dedicated reference locking.',
  },
  {
    id: 'cons-2',
    title: 'Two-Character Study: Maya & Chloe at the Studio',
    referenceSummary:
      'Left side of table: Maya (warm brown skin, black body-wave hair, blush blazer). Right side of table: Chloe (fair freckled skin, copper-red curly bob, cream knit cardigan).',
    driftedTraits: [
      { id: 'c1', label: 'Chloe’s red curls morphed onto Maya’s head', isDrifted: true, detail: 'Classic trait bleeding! Both women were described in one run-on sentence without spatial left/right anchoring.' },
      { id: 'c2', label: 'Maya remained on the left side of the table', isDrifted: false, detail: 'Position stayed consistent.' },
      { id: 'c3', label: 'Both women suddenly wore blush blazers', isDrifted: true, detail: 'Color bleed across characters when wardrobe words sit too close together without character labels.' },
    ],
    correctiveAdvice:
      'Always separate multi-character prompts into labeled spatial blocks: "On the LEFT: [Subject 1 full description]. On the RIGHT: [Subject 2 full description]. Keep their outfits, hair colors, and positions strictly separate."',
  },
];

export interface EmergencyCase {
  id: string;
  issueTitle: string;
  category: 'Character & Anatomy' | 'Framing & Composition' | 'Continuity & Editing' | 'Workflow & Models';
  whatHappened: string;
  whyItHappens: string;
  checkFirst: string;
  howToImprove: string;
  promptLimitations: string;
  whenToSwitch: string;
}

export const EMERGENCY_CASES: EmergencyCase[] = [
  {
    id: 'er-1',
    issueTitle: 'My character looks cartoonish.',
    category: 'Workflow & Models',
    whatHappened: 'The output rendered with glossy plastic skin, exaggerated eyes, or 3D animation shading instead of a real photograph.',
    whyItHappens: 'Buzzwords like "ultra-detailed 8k, hyperreal, masterpiece, flawless beauty" often correlate with CGI art in training sets, or the prompt lacked real camera optics.',
    checkFirst: 'Check for conflicting style words ("digital art", "illustration", "flawless") and verify which generation model is selected.',
    howToImprove: 'Use grounded photographic cues: "35mm/50mm natural photograph, realistic skin pores, natural ambient daylight, unretouched texture" and remove CGI buzzwords.',
    promptLimitations: 'Stylized base models or anime-tuned checkpoints will still lean illustrative regardless of phrasing.',
    whenToSwitch: 'Switch to a photorealistic image model (e.g., Flux Realism, Nano Banana / Gemini photorealistic models, or Midjourney v6/v7 raw mode).',
  },
  {
    id: 'er-2',
    issueTitle: "My character's face keeps changing.",
    category: 'Character & Anatomy',
    whatHappened: 'Every new prompt generates a slightly different person even when the name or general description is repeated.',
    whyItHappens: 'Text descriptions alone leave thousands of micro-proportions open to random seed variation, especially if you only say "a pretty Black woman."',
    checkFirst: 'Check whether your prompt uses vague beauty words instead of observable geometry, and whether an identity reference photo is attached.',
    howToImprove: 'Build a reusable Character Bible (face shape, undertone, eye shape, brow arch, hair part & length) AND attach a clean front-facing identity reference labeled specifically for facial preservation.',
    promptLimitations: 'Pure text prompts without reference-image locking or character-consistency tools cannot guarantee 100% identical bone structure across different angles.',
    whenToSwitch: 'Use a workflow with facial identity reference support or dedicated character-consistency slots (Dreamina, OpenArt Character, Flow ingredient references).',
  },
  {
    id: 'er-3',
    issueTitle: 'My full-body image keeps getting cropped.',
    category: 'Framing & Composition',
    whatHappened: 'You asked for a "full-body photo" and even mentioned heels, yet the model cut off the ankles or knees.',
    whyItHappens: 'Vertical portrait aspect ratios and close-up-heavy face descriptions pull the virtual camera closer to the face unless ground clearance is anchored.',
    checkFirst: 'Did you name the shoes AND the floor/pavement? Did you load the prompt with 5 sentences of eyelash/lip details?',
    howToImprove: 'Move facial micro-details out, start with "Uncropped full-length standing photograph from crown of head to soles of shoes," name the footwear ("cream heels standing flat on pale stone pavement"), and request headroom + ground space.',
    promptLimitations: 'Extreme vertical crops or square 1:1 frames fight against wide standing stances.',
    whenToSwitch: 'Switch aspect ratio to 3:4, 2:3, or 9:16, or use outpainting/zoom-out after generating the upper body.',
  },
  {
    id: 'er-4',
    issueTitle: 'AI keeps adding extra people.',
    category: 'Framing & Composition',
    whatHappened: 'Random strangers appear sitting right next to your solo character or photobombing the doorway.',
    whyItHappens: 'Settings like "busy café", "city street", or "restaurant" strongly imply crowds in visual training data.',
    checkFirst: 'Look for crowd-triggering adjectives ("lively", "bustling", "popular") and check if Subject Count was omitted.',
    howToImprove: 'Open with "One solo woman alone in the frame", describe an "empty quiet morning café with unoccupied rattan chairs", and add "no other people in the foreground or background."',
    promptLimitations: 'Some models still scatter distant silhouettes in public plazas.',
    whenToSwitch: 'Use an image-editing pass or inpainting brush to cleanly remove unwanted background figures.',
  },
  {
    id: 'er-5',
    issueTitle: 'My character has extra fingers.',
    category: 'Character & Anatomy',
    whatHappened: 'Hands holding a coffee cup, phone, or resting on a table show six fingers or fused knuckles.',
    whyItHappens: 'Complex overlapping finger poses (interlaced hands, gripping thin stems) are geometrically ambiguous from a single 2D angle.',
    checkFirst: 'Look at what the hands are doing in your prompt—did you leave hands vague or ask for intricate finger choreography?',
    howToImprove: 'Give hands simple, natural resting positions ("left hand resting flat on the marble table, right hand loosely wrapped around a ceramic mug handle") or tuck one hand naturally out of sight in a coat pocket.',
    promptLimitations: 'No text phrase ("perfect 5 fingers") magically guarantees anatomical perfection on older models.',
    whenToSwitch: 'Use targeted inpainting/editing on just the hand area, or switch to a newer generation model with stronger hand anatomy.',
  },
  {
    id: 'er-6',
    issueTitle: "My character's body proportions keep changing.",
    category: 'Character & Anatomy',
    whatHappened: 'Your character looks petite in one image, ultra-tall with stretched legs in the next, or broad-shouldered in another.',
    whyItHappens: 'Camera lens focal length (24mm wide vs 85mm telephoto), camera angle (low vs high), and missing build descriptors distort human scale.',
    checkFirst: 'Did you change lenses/angles drastically without specifying her consistent body build?',
    howToImprove: 'Include a neutral build line in your Character Bible ("average height, balanced natural proportions, realistic shoulder-to-hip ratio") and stay close to 35mm–50mm eye-level framing for reference consistency.',
    promptLimitations: 'Extreme low angles and wide-angle lenses naturally elongate limbs optically.',
    whenToSwitch: 'Attach a full-body reference sheet alongside your facial identity reference when supported.',
  },
  {
    id: 'er-7',
    issueTitle: "My character's tattoos keep changing.",
    category: 'Character & Anatomy',
    whatHappened: 'A delicate rose tattoo on her left forearm moved to her right shoulder, enlarged, or morphed into random ink.',
    whyItHappens: 'Small asymmetrical skin markings require exact left/right body landmarks and clear visibility; otherwise models treat "tattoos" as random decorative texture.',
    checkFirst: 'Did you specify exact size, motif, and left vs. right anatomical placement?',
    howToImprove: 'Write exact coordinates: "a small 2-inch fine-line black rose tattoo on the inner left forearm, three inches below the elbow; keep right arm bare skin."',
    promptLimitations: 'Tiny fine-line text tattoos often blur or scramble in wide shots or video motion.',
    whenToSwitch: 'Add tattoos cleanly in a targeted image-editing pass on a medium close-up, or use a multi-reference workflow.',
  },
  {
    id: 'er-8',
    issueTitle: 'AI keeps changing my background.',
    category: 'Continuity & Editing',
    whatHappened: 'When asking for a new pose or shirt change, the cozy café morphed into an unfamiliar living room.',
    whyItHappens: 'You wrote a fresh scene prompt instead of an explicit preservation prompt, or uploaded no environment reference.',
    checkFirst: 'Did your prompt actually instruct the model to keep the original room, lighting, and furniture unchanged?',
    howToImprove: 'In edits, lead with Preservation: "Preserve the exact sunlit café background, marble table, rattan chairs, and window lighting unchanged." In multi-scene sets, supply an Environment Reference image.',
    promptLimitations: 'Text-only generation models cannot see a previous image’s exact room layout.',
    whenToSwitch: 'Use an image-to-image / edit model or supply the locked background as a dedicated Environment Reference.',
  },
  {
    id: 'er-9',
    issueTitle: "My character's outfit keeps changing.",
    category: 'Continuity & Editing',
    whatHappened: 'Her blush linen blazer turned into a pink cardigan or vanished halfway through a series.',
    whyItHappens: 'Vague garment names ("pink jacket") allow multiple cuts, or a new scene mood ("evening") nudged the model to swap casual clothes.',
    checkFirst: 'Did you copy-paste the exact garment cut, fabric, color, and collar details across every prompt?',
    howToImprove: 'Write a fixed Wardrobe Block ("tailored single-breasted blush-pink linen blazer over an ivory silk camisole") and repeat it verbatim—or attach a dedicated Wardrobe Reference.',
    promptLimitations: 'Lighting color casts (heavy neon or deep orange sunset) can visually shift fabric hues.',
    whenToSwitch: 'Use a Wardrobe Reference slot or targeted garment inpainting.',
  },
  {
    id: 'er-10',
    issueTitle: 'My characters switch positions.',
    category: 'Character & Anatomy',
    whatHappened: 'Character A ended up standing on the right even though you wanted her on the left.',
    whyItHappens: 'Using "Maya and Chloe standing together" gives zero spatial anchor, and camera-left vs. subject-left phrasing can confuse models.',
    checkFirst: 'Did you clearly state "On the LEFT side of the frame" and "On the RIGHT side of the frame"?',
    howToImprove: 'Use unambiguous viewer-perspective framing: "On the left third of the image stands Maya facing slightly right. On the right third stands Chloe facing slightly left."',
    promptLimitations: 'Models sometimes confuse character traits when three or more characters share one sentence.',
    whenToSwitch: 'Generate characters cleanly with regional/reference composition tools or composite in a two-step edit.',
  },
  {
    id: 'er-11',
    issueTitle: 'AI keeps duplicating my character.',
    category: 'Character & Anatomy',
    whatHappened: 'Two identical twins of your character appear in the same frame.',
    whyItHappens: 'Mentioning the character multiple times ("Maya walks in... Maya wears... Maya holds...") or using panoramic 16:9 framing for a single tight portrait tricks some models into filling empty space with a second copy.',
    checkFirst: 'Check if you repeated the character noun phrase awkwardly or omitted Subject Count.',
    howToImprove: 'State "One solo woman" once at the start, use pronouns ("she", "her") for subsequent traits, and match aspect ratio to the framing.',
    promptLimitations: 'Ultra-wide 21:9 aspect ratios strongly encourage duplicate subjects in diffusion models.',
    whenToSwitch: 'Switch to 3:4 or 4:5 portrait framing for solo character work.',
  },
  {
    id: 'er-12',
    issueTitle: 'Objects keep disappearing.',
    category: 'Continuity & Editing',
    whatHappened: 'In a video or second image, the handbag or ceramic coffee cup vanishes midway.',
    whyItHappens: 'Video models forget unanchored props when hands move quickly or when the object wasn’t mentioned during both the start and end states.',
    checkFirst: 'Did you state where the prop rests at the beginning AND where it stays at the end?',
    howToImprove: 'Anchor props physically ("ceramic latte cup remains stationary on the center of the marble table throughout the entire clip"). Keep hand movements away from covering the prop.',
    promptLimitations: 'Fast camera pans and complex hand-passing choreography challenge current video object permanence.',
    whenToSwitch: 'Lock the camera on a tripod and keep the clip to one simple action (e.g., sipping, not unboxing + walking + waving).',
  },
  {
    id: 'er-13',
    issueTitle: 'My character is not following the requested action.',
    category: 'Continuity & Editing',
    whatHappened: 'You asked her to pour tea and wave, and she just sits smiling blankly.',
    whyItHappens: 'Packing 3–4 actions into a short 4–5 second prompt—or phrasing the action passively at the very end—causes the model to ignore secondary verbs.',
    checkFirst: 'How many verbs are in your clip? Is the action visible from the chosen camera framing?',
    howToImprove: 'Choose ONE clear primary action written in active present tense near the start of the prompt, and verify your framing shows the limbs needed for that action.',
    promptLimitations: 'Highly specific finger-level or multi-step physics interactions often fail in single-shot video generations.',
    whenToSwitch: 'Break the sequence into two separate 5-second shots (Shot 1: pouring tea; Shot 2: lifting cup and smiling) and edit them together.',
  },
  {
    id: 'er-14',
    issueTitle: 'My camera angle keeps changing.',
    category: 'Framing & Composition',
    whatHappened: 'Your video suddenly zooms in or swings around when you wanted a steady shot.',
    whyItHappens: 'Video models default to dynamic motion unless explicitly instructed to stay still.',
    checkFirst: 'Did you include an explicit fixed-camera instruction, or did you accidentally use action words like "dramatic" or "immersive"?',
    howToImprove: 'Add: "Locked-off tripod camera, fixed eye-level medium shot, zero zoom, zero pan, zero camera movement."',
    promptLimitations: 'Some video tools still add tiny subtle drift.',
    whenToSwitch: 'Use the platform’s dedicated Camera Control slider set to Static / None rather than relying on text alone.',
  },
  {
    id: 'er-15',
    issueTitle: 'My video looks robotic.',
    category: 'Workflow & Models',
    whatHappened: 'Her eyes never blink, her smile freezes like plastic, or her head turns mechanically.',
    whyItHappens: 'Overly rigid prompts without natural human micro-behaviors leave the model animating only the broad body movement.',
    checkFirst: 'Did you include natural timing cues, blinking, and relaxed pacing words?',
    howToImprove: 'Include subtle life cues: "natural unhurried pacing, soft natural eye blink, relaxed breathing in the shoulders, gentle subtle smile shift."',
    promptLimitations: 'Long 10-second clips without strong start-frame expressions can stiffen midway.',
    whenToSwitch: 'Start from a natural, relaxed candid photograph (not a stiff mugshot) as your image-to-video starting frame.',
  },
  {
    id: 'er-16',
    issueTitle: 'AI ignores part of my prompt.',
    category: 'Workflow & Models',
    whatHappened: 'You wrote a 12-sentence prompt and the model completely skipped your lighting or handbag detail.',
    whyItHappens: 'Token attention dilutes as prompts grow bloated; details buried in the middle of a wall of adjectives get dropped first.',
    checkFirst: 'Count your words and check for contradictions or repetitive synonyms.',
    howToImprove: 'Trim filler words ("ultra", "stunning", "amazing"), put core subject + framing in sentence 1, and order details logically from Subject -> Action -> Setting -> Camera/Lighting.',
    promptLimitations: 'Every model has a practical attention budget for simultaneous attributes in one frame.',
    whenToSwitch: 'Build complex scenes in two passes: generate the base composition first, then add smaller props via targeted editing.',
  },
  {
    id: 'er-17',
    issueTitle: 'AI changes things I never requested.',
    category: 'Continuity & Editing',
    whatHappened: 'During a simple edit, her hair parted differently and the wall behind her changed color.',
    whyItHappens: 'You described the desired change without writing explicit Preservation Instructions and Restrictions.',
    checkFirst: 'Does your edit prompt contain a clear "Keep unchanged / Preserve" clause?',
    howToImprove: 'Use the 4-part Edit Structure: Change + Preserve + Placement + Restrictions ("Change ONLY the silk blouse to emerald green; preserve her exact face, hair, pose, lighting, and café interior unchanged").',
    promptLimitations: 'Global image-to-image sliders set at high creativity/denoise strength will still alter pixels.',
    whenToSwitch: 'Lower creativity/strength settings or use masked inpainting over strictly the garment area.',
  },
  {
    id: 'er-18',
    issueTitle: 'My reference images are being blended incorrectly.',
    category: 'Continuity & Editing',
    whatHappened: 'Your character’s face morphed with the clothing model’s face from Reference Image 2.',
    whyItHappens: 'Uploading two photos containing different people without explicitly telling the model which photo supplies the face causes identity averaging.',
    checkFirst: 'Did you label each reference image with an exclusive role AND explicitly exclude the unwanted face from Ref 2?',
    howToImprove: 'Label clearly: "Ref 1: facial identity ONLY. Ref 2: emerald blazer ONLY—completely ignore the model’s face and background in Ref 2." Better yet, crop out the model’s head in Ref 2 if the platform allows.',
    promptLimitations: 'Not all models parse multi-reference separation equally well.',
    whenToSwitch: 'Use flat-lay garment photos for Wardrobe References whenever possible so only one human face exists in your inputs.',
  },
  {
    id: 'er-19',
    issueTitle: 'My prompts are too complicated.',
    category: 'Workflow & Models',
    whatHappened: 'Your prompt reads like a 250-word novel, resulting in muddy colors and confused compositions.',
    whyItHappens: 'Over-prompting forces the model to juggle conflicting aesthetics, twenty props, and redundant adjectives simultaneously.',
    checkFirst: 'Highlight every word that describes the same thing twice or adds clutter nobody will notice.',
    howToImprove: 'Aim for 45–95 crisp, purposeful words per image prompt. Keep 1 hero subject, 1 primary action, 1 lighting setup, and 2–3 key environment materials.',
    promptLimitations: 'More words never equal higher quality once the core visual instructions conflict.',
    whenToSwitch: 'Move extra storytelling details into a multi-shot sequence or carousel instead of forcing everything into one frame.',
  },
  {
    id: 'er-20',
    issueTitle: 'My results look different across platforms.',
    category: 'Workflow & Models',
    whatHappened: 'The exact same prompt produced a crisp editorial photo in one app and an illustrated look in another.',
    whyItHappens: 'Different platforms run different underlying models, default aspect ratios, safety/beautification filters, and natural-language vs. tag-weighted parsers.',
    checkFirst: 'Identify which underlying model (e.g., Imagen/Nano Banana, Midjourney, Flux, GPT Image, Kling, Runway) the platform is actually running.',
    howToImprove: 'Adapt syntax to the model: use full natural sentences for conversational/LLM-backed models; trim filler grammar and use explicit parameter flags where supported (e.g., Midjourney `--ar`).',
    promptLimitations: 'Identical outputs across two totally different model architectures are impossible.',
    whenToSwitch: 'Standardize on one primary model per project series so visual DNA stays unified.',
  },
];

export interface PracticeAssignment {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  objective: string;
  targetResult: string;
  selfCheckItems: string[];
  instructorExample: string;
  instructorExplanation: string;
}

export const PRACTICE_ASSIGNMENTS: PracticeAssignment[] = [
  {
    id: 'prac-1',
    level: 'Beginner',
    title: '1. Creating a Realistic Natural Portrait',
    objective: 'Write a clean close-up portrait of an adult subject without using vague beauty words like "pretty" or "gorgeous".',
    targetResult: 'A head-and-shoulders close-up portrait with observable facial geometry, natural skin texture, soft window daylight, and real camera optics.',
    selfCheckItems: [
      'Used zero subjective adjectives ("pretty", "stunning", "nice")',
      'Described face shape, eye shape, brows, and hair length/texture',
      'Included camera framing (collarbones up) and directional lighting',
      'Specified natural skin texture and photorealistic camera aesthetic',
    ],
    instructorExample:
      'Close-up editorial portrait framed from the collarbones up of one solo adult woman in her late twenties with an oval face, warm bronze skin with natural skin texture, almond-shaped dark brown eyes, softly arched eyebrows, and shoulder-grazing black body-wave hair parted down the middle. Wearing a soft blush-pink ribbed cashmere crewneck sweater. Eye-level camera, soft diffused morning window daylight from camera left creating gentle catchlights in her eyes, shot on an 85mm prime lens with shallow depth of field.',
    instructorExplanation:
      'Notice how every phrase is concrete and verifiable: "collarbones up" prevents chin cropping, "natural skin texture" prevents plastic airbrushing, and "window daylight from camera left" gives the face sculptural dimension.',
  },
  {
    id: 'prac-2',
    level: 'Beginner',
    title: '2. Creating a Complete Full-Body Image',
    objective: 'Construct a full-body street-style prompt that protects both the top of the head and the shoes from getting cropped.',
    targetResult: 'A head-to-toe vertical portrait showing full trousers, footwear, headroom above the crown, and pavement beneath the soles.',
    selfCheckItems: [
      'Explicitly requested headroom above the hair and ground surface beneath the shoes',
      'Described the exact footwear style and color',
      'Kept facial details concise so the camera pulls back comfortably',
      'Included a vertical aspect ratio (3:4 or 2:3)',
    ],
    instructorExample:
      'Uncropped full-body vertical fashion photograph (3:4 aspect ratio) showing the entire standing figure from generous headroom above her hair down to stone pavement beneath her shoes. One solo adult woman with middle-part black body-wave hair, wearing a tailored blush-pink linen blazer over an ivory silk camisole, pleated cream wide-leg trousers, and pointed-toe cream leather heels, standing relaxed outside a sunlit limestone storefront. Eye-level 35mm lens, soft overcast natural daylight, clean editorial realism.',
    instructorExplanation:
      'We deliberately kept facial micro-details minimal and instead anchored the full vertical boundaries ("headroom above" + "stone pavement beneath her shoes") plus exact footwear.',
  },
  {
    id: 'prac-3',
    level: 'Beginner',
    title: '3. Creating an AI Influencer Lifestyle Photograph',
    objective: 'Write a warm, candid café lifestyle prompt that looks like an authentic creator post rather than a posed stock image.',
    targetResult: 'A medium shot at a café table with natural hand placement, believable props, warm golden light, and zero extra photobombers.',
    selfCheckItems: [
      'Specified Subject Count ("one solo woman") and quiet background',
      'Gave her hands a simple, natural resting placement',
      'Named 2–3 authentic tabletop materials (marble, ceramic, linen)',
      'Added warm directional lighting and candid gaze/expression',
    ],
    instructorExample:
      'Candid lifestyle medium shot from the waist up of one solo adult woman in her mid-twenties with warm tan skin and loose chestnut waves, wearing a crisp ivory linen button-down shirt and delicate gold hoop earrings, seated at a small round veined marble bistro table on a quiet sunlit patio. One hand rests lightly near a ceramic cappuccino cup and a closed pink notebook while she smiles softly toward the camera. Warm late-afternoon golden-hour side light casting a gentle rim glow along her hair, 50mm lens, natural unretouched film aesthetic.',
    instructorExplanation:
      'Giving her a clear hand anchor ("resting lightly near a ceramic cup and closed notebook") prevents distorted floating hands, while "quiet sunlit patio" keeps background distractions low.',
  },
  {
    id: 'prac-4',
    level: 'Intermediate',
    title: '4. Creating a Luxury Product Campaign',
    objective: 'Direct a minimalist, high-craft product photograph with strict material discipline and controlled lighting.',
    targetResult: 'A clean commercial product shot featuring tactile stone, silk, and glass with zero cluttered props or random text.',
    selfCheckItems: [
      'Named exact bottle/product shape, finish, and cap material',
      'Limited surface materials to 2–3 complementary textures',
      'Specified light direction and specular highlights',
      'Included a clean negative boundary against busy props or garbled text',
    ],
    instructorExample:
      'Minimalist luxury commercial campaign photograph, vertical 3:4 framing. Eye-level medium close-up of a faceted crystal glass perfume bottle with a brushed champagne-gold cylindrical cap resting squarely on porous pale-pink travertine stone beside a softly draped blush silk ribbon. Controlled studio morning window light from camera left casting crisp glass refractions and soft natural shadows across the stone. Clean blurred cream plaster backdrop, no busy props, no floating objects, no extra illegible labels.',
    instructorExplanation:
      'Luxury visuals rely on restraint. Naming travertine, faceted crystal, brushed gold, and silk tells the lighting engine exactly how each surface reflects light.',
  },
  {
    id: 'prac-5',
    level: 'Intermediate',
    title: '5. Creating a Cinematic Restaurant Scene',
    objective: 'Combine motivated practical lighting, atmosphere, and composition for an evening restaurant film still.',
    targetResult: 'A cinematic 16:9 frame lit by a warm table lamp and twilight window, with clear foreground/background separation.',
    selfCheckItems: [
      'Set a widescreen cinematic aspect ratio (16:9)',
      'Named motivated practical light sources (lamp, candlelight, twilight window)',
      'Defined subject positioning and shallow depth of field',
      'Avoided empty buzzwords like "epic" without lighting details',
    ],
    instructorExample:
      '16:9 cinematic 35mm film still inside an intimate evening bistro. Medium shot of one woman in an emerald silk slip dress seated in a velvet booth on the right third of the frame, resting her chin lightly on one hand while looking thoughtfully toward the rain-speckled window on the left. Motivated lighting from a warm shaded brass table lamp casting soft amber glow across her face paired with cool deep-blue twilight light through the glass. Subtle 35mm film grain, rich shadow depth, softly blurred dining room behind her.',
    instructorExplanation:
      'Warm brass lamp key light + cool twilight window fill creates classic cinematic color contrast naturally—no vague "cinematic colors" needed.',
  },
  {
    id: 'prac-6',
    level: 'Intermediate',
    title: '6. Creating a Consistent Recurring Character',
    objective: 'Draft a reusable Character Bible block and drop it into a brand-new setting while protecting permanent traits.',
    targetResult: 'A modular prompt separating Permanent Identity Traits from Temporary Wardrobe & Setting.',
    selfCheckItems: [
      'Separated permanent facial/hair/tattoo traits from temporary clothes',
      'Included exact location and scale of a small identifying mark or accessory',
      'Defined consistent camera framing and neutral lighting for reliable rendering',
    ],
    instructorExample:
      '[PERMANENT CHARACTER BIBLE — MAYA]: Adult Black woman, late 20s, oval face, warm bronze undertones, almond-shaped dark brown eyes, softly arched brows, waist-length black body-wave hair parted cleanly down the middle, small 2cm fine-line floral tattoo on inner left wrist, delicate gold huggie hoops. [SCENE & WARDROBE]: Wearing a structured cream bouclé cardigan and dark denim jeans, seated at a sunlit wooden studio desk writing in an open pink notebook. Medium shot, eye-level, soft natural window light from camera left.',
    instructorExplanation:
      'Structuring prompts into a locked Character Bible block and a swappable Scene/Wardrobe block keeps you from accidentally dropping hair length or wrist tattoos when writing new scenes.',
  },
  {
    id: 'prac-7',
    level: 'Intermediate',
    title: '7. Creating a Scene With Multiple Characters',
    objective: 'Compose two distinct people in one frame without facial blending, wardrobe swapping, or position switching.',
    targetResult: 'Clear left/right spatial anchors with distinct hair, skin tones, and garments assigned cleanly to each person.',
    selfCheckItems: [
      'Opened with explicit subject count ("Exactly two women")',
      'Used strict spatial placement (Left third vs. Right third)',
      'Assigned completely distinct hair, outfits, and actions to each person',
      'Added a safeguard against extra background people or trait blending',
    ],
    instructorExample:
      'Medium wide editorial photograph of exactly two adult women seated across from each other at a small round marble coffee table in a bright studio café. On the LEFT side of the frame, Maya (warm brown skin, middle-part black body-wave hair, blush linen blazer) leans forward holding a ceramic teacup and smiling. On the RIGHT side of the frame, Chloe (fair freckled skin, copper-red curly chin-length bob, ivory ribbed turtleneck) gestures gently with one hand while speaking. Eye-level 35mm lens, soft morning daylight, keep both women’s hair, skin tones, and outfits completely separate, no extra people in frame.',
    instructorExplanation:
      'Physical left/right separation + distinct contrasting wardrobe colors ("blush linen blazer" vs. "ivory turtleneck") drastically cuts down trait bleeding.',
  },
  {
    id: 'prac-8',
    level: 'Advanced',
    title: '8. Writing a Targeted Image-Editing Instruction',
    objective: 'Write a surgical edit instruction to change one garment color and add one small accessory without touching anything else.',
    targetResult: 'A disciplined Change / Preserve / Placement / Restrictions instruction.',
    selfCheckItems: [
      'Clearly named ONLY what should change',
      'Explicitly listed facial identity, hair, pose, lighting, and background under Preserve',
      'Defined exact placement for the new item',
      'Added clear restrictions against unrelated shifts',
    ],
    instructorExample:
      'EDIT INSTRUCTION — CHANGE: Recolor the woman’s blush-pink silk blouse to deep emerald green silk while preserving the exact natural fabric sheen and folds, and add a delicate gold wristwatch to her left wrist. PLACEMENT: Apply the emerald color strictly to the silk blouse and place the watch cleanly on her exposed left wrist below the cuff. PRESERVE: Keep her exact facial identity, smile, middle-part black hair, marble table, espresso cup, camera framing, lighting, and café background 100% identical. RESTRICTIONS: Do not alter her face, skin tone, hair length, pose, or any background furniture.',
    instructorExplanation:
      'Editing prompts fail when they sound like fresh creation prompts. Using explicit Change / Placement / Preserve / Restrictions blocks keeps the model focused only on the requested pixels.',
  },
  {
    id: 'prac-9',
    level: 'Advanced',
    title: '9. Writing a Short Video Prompt',
    objective: 'Write a smooth 5-second motion prompt from a defined starting image with realistic blinking and zero background drift.',
    targetResult: 'One cohesive action beat, clear start and end positions, natural human micro-motion, and locked camera stability.',
    selfCheckItems: [
      'Established the exact starting frame and pose',
      'Limited motion to 1–2 manageable beats for a 5-second clip',
      'Included natural eye blinking and unhurried pacing',
      'Locked camera movement and preserved background permanence',
    ],
    instructorExample:
      'Starting from the uploaded medium portrait of Maya seated at the sunlit marble café table: she blinks naturally, glances gently down toward her ceramic espresso cup, lifts the cup smoothly a few inches with her right hand, and brings it slightly closer while offering a calm warm smile toward the camera. Unhurried natural human pacing, relaxed shoulders, subtle hair sway. Locked-off tripod camera at eye level with zero zoom or pan. Keep the marble table, pink notebook, and sunlit café background completely steady and unchanged throughout the 5-second clip.',
    instructorExplanation:
      'Notice there is no walking, spinning, or outfit changing—just one believable 5-second physical gesture anchored by a locked camera.',
  },
  {
    id: 'prac-10',
    level: 'Advanced',
    title: '10. Correcting an Unsuccessful Prompt',
    objective: 'Diagnose and rewrite this broken prompt: "Pretty girl full outfit cool cafe aesthetic cinematic 8k masterpiece with her bestie waving and holding coffee and shopping bags."',
    targetResult: 'A focused, conflict-free rewrite with clear subject count, observable traits, unified framing, and realistic lighting.',
    selfCheckItems: [
      'Removed vague/CGI buzzwords ("pretty", "aesthetic", "8k masterpiece")',
      'Resolved hand overload ("waving AND holding coffee AND holding shopping bags")',
      'Fixed missing full-body footwear/ground anchors',
      'Clarified both subjects spatially',
    ],
    instructorExample:
      'Uncropped full-body lifestyle photograph (4:5 vertical) outside a sunlit European bakery café showing clear stone pavement below their shoes. Exactly two women stand side by side: on the left, an adult Black woman with oval face and black body-wave hair wearing a blush trench coat, cream trousers, and cream loafers holds one small blush boutique shopping bag in her left hand; on the right, her friend with light olive skin and a sleek dark ponytail wearing a camel knit dress and tan boots holds a ceramic takeaway cup while smiling toward the camera. Soft natural morning daylight, 35mm editorial photography, natural skin texture, no extra bystanders.',
    instructorExplanation:
      'We eliminated hand overload (each woman holds just one item comfortably), replaced "8k masterpiece" with real 35mm daylight optics, and anchored full-body visibility down to the pavement.',
  },
];

export interface RevisionLesson {
  id: string;
  skillFocus: string;
  title: string;
  originalPrompt: string;
  errorHuntHint: string;
  removedWords: string[];
  addedWords: string[];
  revisedPrompt: string;
  teacherNote: string;
}

export const REVISION_LESSONS: RevisionLesson[] = [
  {
    id: 'rev-1',
    skillFocus: 'Remove unnecessary wording',
    title: 'Trimming Fluff & Buzzword Bloat',
    originalPrompt:
      'Ultra-stunning breathtaking 8K hyper-detailed masterpiece photo of a super gorgeous pretty woman in a very nice luxury pink sweater sitting in a cute aesthetic café, trending on social media.',
    errorHuntHint: 'Find 7+ empty praise words or CGI buzzwords that describe zero observable visual facts.',
    removedWords: ['Ultra-stunning', 'breathtaking', '8K', 'hyper-detailed', 'masterpiece', 'super gorgeous pretty', 'very nice luxury', 'cute aesthetic', 'trending on social media'],
    addedWords: ['Editorial close-up photograph', 'adult Black woman with oval face and almond brown eyes', 'blush cashmere crewneck sweater', 'sunlit marble café table', 'soft morning window light'],
    revisedPrompt:
      'Editorial close-up photograph of one solo adult Black woman with an oval face, almond-shaped dark brown eyes, and shoulder-length black body-wave hair wearing a blush cashmere crewneck sweater at a sunlit marble café table, soft morning window light, 85mm lens.',
    teacherNote: 'Deleting empty praise words frees up the model’s attention for real fabric, lighting, and facial structure!',
  },
  {
    id: 'rev-2',
    skillFocus: 'Identify conflicting instructions',
    title: 'Resolving Contradictory Style & Light',
    originalPrompt:
      'Dramatic dark moody low-key night portrait of a woman in bright high-key midday sunshine, 3D cartoon photorealistic oil painting style.',
    errorHuntHint: 'Spot two impossible lighting contradictions and three colliding artistic mediums.',
    removedWords: ['bright high-key midday sunshine', '3D cartoon', 'oil painting style'],
    addedWords: ['single warm brass lamp key light from camera left', 'authentic 35mm photorealistic portrait'],
    revisedPrompt:
      'Dramatic moody low-key night portrait of one adult woman illuminated by a single warm brass lamp key light from camera left against deep charcoal shadows, authentic 35mm photorealistic portrait.',
    teacherNote: 'Models cannot render high-key midday sun and low-key night simultaneously, nor can a face be both 3D cartoon and an oil painting photo.',
  },
  {
    id: 'rev-3',
    skillFocus: 'Correct ambiguous descriptions',
    title: 'Turning Opinions Into Observable Visuals',
    originalPrompt:
      'A stylish woman with nice hair wearing a chic expensive outfit with good makeup.',
    errorHuntHint: 'Which words mean something completely different to every viewer?',
    removedWords: ['stylish', 'nice hair', 'chic expensive outfit', 'good makeup'],
    addedWords: ['sleek waist-length black body-wave hair parted down the middle', 'tailored dusty-rose wool blazer over cream silk trousers', 'softly brushed brows and warm nude lip gloss'],
    revisedPrompt:
      'Medium portrait of an adult woman with sleek waist-length black body-wave hair parted down the middle, softly brushed brows, warm nude lip gloss, wearing a tailored dusty-rose wool blazer over cream silk trousers.',
    teacherNote: 'Every subjective adjective was replaced with cut, color, texture, and placement.',
  },
  {
    id: 'rev-4',
    skillFocus: 'Improve spatial instructions',
    title: 'Anchoring Foreground, Background & Gaze',
    originalPrompt:
      'Woman with a coffee cup and notebook and flowers and window inside a café.',
    errorHuntHint: 'Where is everything placed in relation to each other and the camera?',
    removedWords: ['and coffee cup and notebook and flowers and window'],
    addedWords: ['seated in the right foreground', 'a closed pink notebook and ceramic cup resting on the marble table in front of her', 'softly blurred wildflower vase beside a tall arched window on the left'],
    revisedPrompt:
      'Medium shot of one woman seated in the right foreground at a round marble café table; a closed pink notebook and ceramic latte cup rest directly in front of her, while a small glass bud vase of flowers sits near a tall arched sunlit window softly blurred on the left.',
    teacherNote: 'Spatial words ("foreground", "directly in front of her", "on the left") stop props from floating randomly.',
  },
  {
    id: 'rev-5',
    skillFocus: 'Clarify subject counts',
    title: 'Blocking Accidental Extra People',
    originalPrompt:
      'Fashion blogger standing in a bustling downtown coffee shop smiling at the camera.',
    errorHuntHint: 'Look at the setting word that invites photobombers and missing subject count.',
    removedWords: ['bustling downtown'],
    addedWords: ['One solo', 'quiet sunlit', 'unoccupied tables in the softly blurred background, no other people near her'],
    revisedPrompt:
      'One solo fashion creator standing near the window of a quiet sunlit coffee shop smiling softly at the camera, unoccupied wooden tables in the softly blurred background, no other people near her.',
    teacherNote: 'Always declare "One solo" and soften busy public venues unless you intentionally want a crowd.',
  },
  {
    id: 'rev-6',
    skillFocus: 'Separate multiple characters',
    title: 'Stopping Twin Morphing & Trait Bleed',
    originalPrompt:
      'Two friends with curly red hair and long black braids wearing pink and beige blazers laughing together.',
    errorHuntHint: 'Which friend wears pink? Who has red hair vs. black braids?',
    removedWords: ['with curly red hair and long black braids wearing pink and beige blazers'],
    addedWords: ['On the left, Woman A (warm brown skin, long black box braids, blush-pink blazer). On the right, Woman B (fair freckled skin, copper-red curly bob, beige blazer)'],
    revisedPrompt:
      'Medium shot of exactly two women seated side by side. On the left, Woman A has warm brown skin, long black box braids, and wears a blush-pink linen blazer. On the right, Woman B has fair freckled skin, a copper-red curly bob, and wears a beige tailored blazer, both laughing naturally.',
    teacherNote: 'Never list traits for two people in combined "A and B" pairs—bind every trait to its specific person and side!',
  },
  {
    id: 'rev-7',
    skillFocus: 'Improve movement descriptions',
    title: 'Fixing Overloaded Video Action',
    originalPrompt:
      'She runs into the bakery, grabs three croissants, waves at the barista, spins around joyfully, opens her laptop, and winks at the camera in 5 seconds.',
    errorHuntHint: 'Count how many distinct physical actions are jammed into a 5-second clip.',
    removedWords: ['runs into the bakery, grabs three croissants, waves at the barista, spins around joyfully, opens her laptop, and winks'],
    addedWords: ['Starting frame: seated calmly with an open laptop and croissant already on the marble table. Action: she glances up smoothly from her screen, lifts her teacup an inch, and smiles gently toward the lens'],
    revisedPrompt:
      'Starting frame: seated calmly at a café table with an open laptop and croissant resting steadily in front of her. Over 5 seconds, she glances up smoothly from her screen, blinks naturally, and offers a gentle smile toward the lens while a fixed tripod camera holds steady.',
    teacherNote: 'One calm micro-action looks human; six frantic actions in 5 seconds produce morphing limbs.',
  },
  {
    id: 'rev-8',
    skillFocus: 'Preserve important details',
    title: 'Protecting Identity During Edits',
    originalPrompt:
      'Change her sweater to a red jacket in the snow.',
    errorHuntHint: 'What happens to her face, hair, and pose if you leave out Preservation?',
    removedWords: ['in the snow'],
    addedWords: ['Edit ONLY her sweater: replace the pink knit sweater with a tailored crimson wool coat. Preserve her exact facial features, middle-part hair, pose, and framing'],
    revisedPrompt:
      'Edit ONLY her sweater from the uploaded photo: replace the pink knit sweater with a tailored crimson wool coat. Preserve her exact facial features, skin tone, middle-part black hair, calm expression, and café background 100% unchanged.',
    teacherNote: 'Adding "in the snow" silently deletes the entire original setting. State exactly what stays untouched!',
  },
  {
    id: 'rev-9',
    skillFocus: 'Organize complex instructions',
    title: 'Logical Top-to-Bottom Prompt Order',
    originalPrompt:
      'Golden hour lighting, wearing white heels, 4:5 vertical, smiling woman with brown eyes standing in Paris wearing a silk skirt, 35mm lens, oval face.',
    errorHuntHint: 'Notice how scattered fragments jump from lighting to shoes to ratio to face.',
    removedWords: ['scattered fragments'],
    addedWords: ['Ordered cleanly: Medium & Framing -> Subject & Physical Features -> Full Outfit Top-to-Shoes -> Environment -> Lighting & Camera'],
    revisedPrompt:
      'Uncropped full-body editorial photograph, 4:5 vertical framing. One solo adult woman with an oval face and warm brown eyes, wearing a blush silk blouse, ivory midi silk skirt, and white pointed-toe heels standing on Parisian limestone pavement. Golden-hour side sunlight, 35mm lens, soft background depth.',
    teacherNote: 'Clean sequence—Format -> Subject -> Outfit Top-to-Shoes -> Setting -> Light/Camera—makes errors effortless to spot and edit.',
  },
  {
    id: 'rev-10',
    skillFocus: 'Shorten unnecessarily long prompts',
    title: 'Compressing a 110-Word Ramble Into 48 Sharp Words',
    originalPrompt:
      'I want to create a really lovely photo that looks like it came out of a luxury fashion magazine of a young woman who is standing near a window in her apartment which has white walls and nice curtains and wooden floors and she is holding a pink mug in her hands and wearing pink silk pajamas and looking peaceful and calm in the early morning sunshine coming through the glass.',
    errorHuntHint: 'Cut conversational filler ("I want to create...", "which has...") while keeping every concrete visual detail.',
    removedWords: ['I want to create a really lovely photo that looks like it came out of a', 'who is', 'which has', 'really nice', 'and she is', 'coming through the glass'],
    addedWords: ['Medium editorial photograph', 'soft morning window sunlight'],
    revisedPrompt:
      'Medium editorial photograph of one adult woman in blush silk pajamas standing calmly beside sheer white curtains in a bright apartment with white plaster walls and oak floors, holding a ceramic pink mug in both hands, bathed in soft morning window sunlight.',
    teacherNote: 'Same visual clarity in less than half the words—sharper focus, zero conversational clutter.',
  },
];

export interface PlatformGuideItem {
  id: string;
  platformName: string;
  underlyingModels: string;
  naturalLanguageStyle: string;
  referenceHandling: string;
  negativePrompts: string;
  cameraAndDuration: string;
  bestUseAndCaveat: string;
}

export const PLATFORM_GUIDES: PlatformGuideItem[] = [
  {
    id: 'plat-flow',
    platformName: 'Google Flow',
    underlyingModels: 'Platform workflow wrapping Google Veo video models and Imagen / Gemini image models (varies by selected model tier).',
    naturalLanguageStyle: 'Strongly prefers clear, descriptive full English sentences ordered chronologically (Subject -> Action -> Environment -> Camera/Lighting).',
    referenceHandling: 'Supports Ingredient / Asset references ("Ingredients to Video" & frame anchors) depending on active mode; label what each ingredient controls.',
    negativePrompts: 'Best handled through positive clarity plus natural exclusion sentences ("empty street, no bystanders") rather than keyword tag spam.',
    cameraAndDuration: 'Responds well to explicit camera motion phrases ("slow dolly in", "locked tripod") and short single-beat clips (typically ~5–8s depending on model version).',
    bestUseAndCaveat: 'Ideal for narrative continuity and cohesive visual storytelling. Always verify which Veo/Imagen model version is selected in the workspace.',
  },
  {
    id: 'plat-openart',
    platformName: 'OpenArt',
    underlyingModels: 'Multi-model creative platform hosting Flux variants, SDXL checkpoints, and external video/character pipelines.',
    naturalLanguageStyle: 'Prompt style depends heavily on the chosen underlying model: Flux checkpoints read natural prose best; older SDXL checkpoints respond to concise comma-separated clauses.',
    referenceHandling: 'Offers dedicated Character Consistency, Pose Reference, and Inpainting workflows depending on the chosen tool.',
    negativePrompts: 'Often provides a dedicated Negative Prompt input box on diffusion models—keep negatives short and specific (e.g., "cropped feet, extra people").',
    cameraAndDuration: 'Image-focused first; video workflows depend on whichever third-party video model is selected inside OpenArt.',
    bestUseAndCaveat: 'Because OpenArt hosts dozens of models, always verify the active checkpoint before assuming prompt syntax.',
  },
  {
    id: 'plat-dreamina',
    platformName: 'Dreamina',
    underlyingModels: 'ByteDance creative suite powered by Seedream (image) and Seedance (video) model families (varies by region/version).',
    naturalLanguageStyle: 'Interprets natural English and structured scene descriptions cleanly; strong aesthetic polish when lighting and textures are explicit.',
    referenceHandling: 'Includes image-reference and character-reference modes; still label clearly what must transfer (face vs. garment vs. style).',
    negativePrompts: 'Supports negative exclusion fields on certain image modes and natural-language restrictions in prompt text.',
    cameraAndDuration: 'Video generation supports first-frame / last-frame anchors and camera movement controls; keep single-clip actions simple.',
    bestUseAndCaveat: 'Great for clean editorial polish and video keyframe transitions; watch out for over-smoothing if you skip real skin texture cues.',
  },
  {
    id: 'plat-midjourney',
    platformName: 'Midjourney',
    underlyingModels: 'Proprietary Midjourney diffusion models (v6, v6.1, v7 — behavior varies by active version and `--style raw`).',
    naturalLanguageStyle: 'Prefers concise, vivid visual phrasing without conversational filler ("Please make me a photo of..."). Put aspect ratio in `--ar 3:4` rather than prose.',
    referenceHandling: 'Supports Image Prompts, Character Reference (`--cref` / Omni Reference in newer versions), and Style Reference (`--sref`) with adjustable weights.',
    negativePrompts: 'Uses the `--no` parameter (e.g., `--no text, extra people`) rather than writing "do not include" inside the main sentence.',
    cameraAndDuration: 'Primarily image-first (plus recent image-to-video motion tools); `--style raw` reduces automatic beautification for realistic photos.',
    bestUseAndCaveat: 'Renowned for lighting mood and editorial composition. Avoid natural-language "don’t" phrasing inside Midjourney prompts—use `--no` instead.',
  },
  {
    id: 'plat-kling',
    platformName: 'Kling',
    underlyingModels: 'Kuaishou Kling video & image model family (1.6, 2.x, etc. — varies by version).',
    naturalLanguageStyle: 'Reads direct physical choreography best: Subject + clear verb + motion direction + background stability + camera instruction.',
    referenceHandling: 'Strong image-to-video starting frame adherence and Elements / Multi-reference features on newer versions.',
    negativePrompts: 'Provides an explicit Negative Prompt field in many interfaces for blocking morphing, blur, or extra limbs.',
    cameraAndDuration: 'Typically 5s or 10s clips with dedicated Camera Movement presets or start/end frame interpolation. Stick to 1–2 beats per 5s.',
    bestUseAndCaveat: 'Very capable with human body motion and garment physics when the starting frame already matches your lighting and proportions.',
  },
  {
    id: 'plat-runway',
    platformName: 'Runway',
    underlyingModels: 'Runway Gen-3 Alpha / Gen-4 video & reference model family (varies by selected model).',
    naturalLanguageStyle: 'Follows crisp cinematography terminology ("static locked camera", "slow push-in", "subtle wind") paired with clear subject actions.',
    referenceHandling: 'Supports image-to-video, Act-One performance transfer, and Reference Images in newer Gen-4 workflows for preserving world/character look.',
    negativePrompts: 'Focuses on positive motion clarity rather than negative-word lists ("no" can sometimes accidentally trigger the forbidden noun in video models).',
    cameraAndDuration: '5s–10s clips with explicit Camera Control sliders and motion-brush capabilities in supported tiers.',
    bestUseAndCaveat: 'Avoid writing "do not change background" with negative words alone—describe the background steadily remaining still.',
  },
  {
    id: 'plat-chatgpt',
    platformName: 'ChatGPT Image Generation',
    underlyingModels: 'OpenAI GPT-4o / GPT Image native multimodal generation (distinct from older DALL-E 3 behavior).',
    naturalLanguageStyle: 'Excels at rich conversational natural language, multi-turn iterative edits, spatial left/right relationships, and clean typography rendering.',
    referenceHandling: 'Accepts uploaded reference images directly inside chat—ideal for conversational "keep her face and background from Image 1, swap only the blazer" edits.',
    negativePrompts: 'Understands explicit negative instructions ("no extra people, do not alter her hairstyle") reliably in plain English.',
    cameraAndDuration: 'Still images and multi-turn edits only (not a dedicated video duration engine).',
    bestUseAndCaveat: 'Watch for subtle warm color grading shifts across consecutive multi-turn edits—re-anchor "preserve original daylight color balance" when iterating.',
  },
];

export interface ExamMcqItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamTfItem {
  id: string;
  statement: string;
  correctAnswer: boolean;
  explanation: string;
}

export interface ExamErrorItem {
  id: string;
  promptSnippet: string;
  goal: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamVocabMatchItem {
  id: string;
  scenario: string;
  options: string[];
  correctTerm: string;
  explanation: string;
}

export const EXAM_MCQS: ExamMcqItem[] = [
  {
    id: 'mcq-1',
    question: 'Why do prompts relying on words like "pretty", "aesthetic", and "luxurious" produce unpredictable results?',
    options: [
      'AI models reject prompts shorter than 100 words.',
      'Subjective adjectives represent personal opinions rather than observable visual traits like face shape, fabric, and light.',
      'Those words automatically switch the model into 3D cartoon mode.',
      'Aspect ratios cannot work alongside descriptive adjectives.',
    ],
    correctIndex: 1,
    explanation: 'Observable visual facts (oval face, porous travertine, soft left window light) guide pixels directly; subjective opinions vary wildly.',
  },
  {
    id: 'mcq-2',
    question: 'What is the most reliable way to prevent a "full-body" image from cropping off your character’s feet?',
    options: [
      'Write "FULL BODY!!!" in all capital letters three times.',
      'Add five detailed sentences describing her eye makeup and eyelashes.',
      'Explicitly state uncropped head-to-toe framing, name her shoes, and describe the floor/pavement visible beneath them.',
      'Always use a 1:1 square aspect ratio.',
    ],
    correctIndex: 2,
    explanation: 'Naming the shoes AND the ground plane below them gives the composition engine clear vertical bottom clearance.',
  },
  {
    id: 'mcq-3',
    question: 'When uploading 2 reference images (Ref 1: your character; Ref 2: a blazer worn by another model), how do you prevent facial blending?',
    options: [
      'Write "blend both photos nicely" and trust the model.',
      'Explicitly assign Ref 1 to facial identity ONLY and Ref 2 to the blazer ONLY while instructing the model to ignore Ref 2’s face.',
      'Remove all clothing descriptions from your prompt.',
      'Increase the clip duration to 10 seconds.',
    ],
    correctIndex: 1,
    explanation: 'Strict role labeling and excluding the unintended face prevents identity averaging.',
  },
  {
    id: 'mcq-4',
    question: 'In the 4-part Image Editing structure, what are the four core elements?',
    options: [
      'Brainstorm, Generate, Upscale, Post',
      'Change, Preserve, Placement, Restrictions',
      'Subject, Hashtags, Aspect Ratio, Filter',
      'Objective, Dialogue, Song, Duration',
    ],
    correctIndex: 1,
    explanation: 'Targeted editing requires specifying Change, Preserve, Placement, and Restrictions so unrelated pixels stay intact.',
  },
  {
    id: 'mcq-5',
    question: 'Why should a single 5-second video prompt avoid listing five consecutive physical actions?',
    options: [
      'Video models charge extra tokens for verbs.',
      'Too many stacked beats in a short clip cause rushed robotic movement, morphing limbs, and broken object permanence.',
      'Camera angles only work on static images.',
      'Blinking instructions cannot coexist with dialogue.',
    ],
    correctIndex: 1,
    explanation: 'Limiting a 5-second clip to 1–2 continuous, sequential beats produces natural pacing and steady object permanence.',
  },
];

export const EXAM_TF: ExamTfItem[] = [
  {
    id: 'tf-1',
    statement: 'Longer prompts are automatically better and guarantee higher-quality AI outputs.',
    correctAnswer: false,
    explanation: 'False! Bloated prompts with repetitive filler or conflicting aesthetics dilute attention and confuse models.',
  },
  {
    id: 'tf-2',
    statement: 'Permanent physical traits (like face shape and tattoos) should be separated from temporary wardrobe in a Character Bible.',
    correctAnswer: true,
    explanation: 'True! Separating permanent identity from swappable outfits stops accidental trait loss between scenes.',
  },
  {
    id: 'tf-3',
    statement: 'Writing "Midjourney `--no` parameters" works identically inside conversational natural-language models like ChatGPT.',
    correctAnswer: false,
    explanation: 'False! `--no` is Midjourney-specific flag syntax; conversational models prefer plain-English restrictions.',
  },
  {
    id: 'tf-4',
    statement: 'Prompting alone can 100% eliminate every possible anatomical or consistency quirk across every platform and seed.',
    correctAnswer: false,
    explanation: 'False! Good prompting dramatically improves control, but models still have real limitations requiring references, edits, or re-rolls.',
  },
];

export const EXAM_ERROR_ITEMS: ExamErrorItem[] = [
  {
    id: 'err-1',
    promptSnippet:
      'Dramatic dark moody low-key midnight portrait of Maya illuminated by bright high-key noon sunlight.',
    goal: 'Create a dramatic, shadowy evening portrait.',
    options: [
      'Missing subject count',
      'Direct lighting contradiction (low-key midnight vs. bright high-key noon)',
      'Missing footwear description',
      'Too short to process',
    ],
    correctIndex: 1,
    explanation: 'Low-key midnight and bright high-key noon light are exact opposites.',
  },
  {
    id: 'err-2',
    promptSnippet:
      'Using the uploaded photo of Maya, change her blouse to ivory silk and place her in a snowy forest.',
    goal: 'Swap ONLY her blouse color without altering the café setting.',
    options: [
      'Added an unwanted environment change ("snowy forest") and omitted Preservation instructions',
      'Included too many aspect ratios',
      'Used a Cowboy shot instead of Close-up',
      'Forgot to specify her eye shape',
    ],
    correctIndex: 0,
    explanation: 'Changing the environment destroys the original café background; an edit prompt must preserve unrelated elements.',
  },
];

export const EXAM_VOCAB_MATCHES: ExamVocabMatchItem[] = [
  {
    id: 'vm-1',
    scenario: 'A camera angle looking straight down 90 degrees onto flat-lay stationery and a latte cup.',
    options: ["Bird's-Eye View", "Worm's-Eye View", 'Dutch Angle', 'Cowboy Shot'],
    correctTerm: "Bird's-Eye View",
    explanation: "Bird's-eye view is a direct 90° overhead flat-lay perspective.",
  },
  {
    id: 'vm-2',
    scenario: 'Framing from mid-thigh up, ideal for showcasing handbags, belts, and jacket length.',
    options: ['Extreme Close-Up', 'Cowboy Shot', 'Extreme Wide Shot', 'Silhouette Lighting'],
    correctTerm: 'Cowboy Shot',
    explanation: 'The Cowboy (American) shot frames the subject from mid-thigh up.',
  },
  {
    id: 'vm-3',
    scenario: 'Dramatic single key light against deep dark shadows with minimal fill light.',
    options: ['High-Key Lighting', 'Low-Key Lighting', 'Over-the-Shoulder', 'Soft Diffused Daylight'],
    correctTerm: 'Low-Key Lighting',
    explanation: 'Low-key lighting emphasizes rich shadow contrast and one strong directional key light.',
  },
];

export const EXAM_WRITTEN_PROMPTS = [
  {
    id: 'exam-write-1',
    title: 'Written Practical A — Uncropped Full-Body Editorial Prompt',
    instructions:
      'Write a complete prompt for an uncropped full-body lifestyle photograph of one recurring character outside a sunlit bakery café, ensuring her head, outfit, shoes, and pavement are clearly protected.',
    rubric: [
      'Includes Objective + Explicit Subject Count ("one solo...")',
      'Uses observable physical features (no vague "pretty/gorgeous")',
      'Names specific garments + footwear + ground surface',
      'Includes headroom & uncropped full-body framing + lighting direction',
    ],
    sampleSolution:
      'Uncropped full-body editorial lifestyle photograph, 3:4 vertical framing. One solo adult Black woman with an oval face, almond dark brown eyes, and waist-length black body-wave hair parted down the middle, wearing a tailored blush-pink linen blazer, cream wide-leg trousers, and pointed-toe cream leather heels standing on pale stone pavement outside a quiet sunlit bakery café. Generous headroom above her hair and visible pavement beneath her shoes. Soft morning daylight from camera left, 35mm lens, natural skin texture, no extra bystanders near her.',
  },
  {
    id: 'exam-write-2',
    title: 'Written Practical B — Targeted Edit Instruction',
    instructions:
      'Write a 4-part editing prompt to replace only a character’s handbag with a woven straw tote while keeping her face, blazer, pose, and café background completely unchanged.',
    rubric: [
      'States exact Change (swap handbag to woven straw tote)',
      'Specifies exact Placement (hanging on her forearm/shoulder)',
      'Explicitly Preserves face, hair, blazer, pose, lighting, and café',
      'Adds clear Restrictions against unrelated alterations',
    ],
    sampleSolution:
      'EDIT INSTRUCTION — CHANGE: Replace only the cream leather crossbody bag with a structured natural woven straw tote featuring tan leather straps. PLACEMENT: Place the straw tote resting in the exact same position beside her right hip/arm. PRESERVE: Keep her exact facial identity, hairstyle, blush linen blazer, cream trousers, posture, lighting, and sunlit café exterior 100% identical. RESTRICTIONS: Do not change her face, pose, clothing colors, camera framing, or background architecture.',
  },
];
