/**
 * All site copy lives here.
 *
 * The wording comes from the centre's own content (see ../../../first), which
 * describes a full coaching centre — tuition for Grades 1 to 7, Jolly Phonics,
 * English grammar and three more programmes — not a phonics-only centre.
 *
 * Centre name and phone number follow the flyer (plural "Sparks",
 * 8169132030), which is the more recent source.
 *
 * Anything not confirmed is marked TODO and rendered as a visible placeholder
 * rather than invented. Fees, level durations, age ranges, exact batch
 * timings, the street address and any testimonials are all unknown — do not
 * fill them in with plausible guesses.
 */

export const TODO = 'TODO — confirm with the centre'

export const centre = {
  name: 'Lumina Sparks Learning Centre',
  shortName: 'Lumina Sparks',
  tagline: 'Sparks today, shine tomorrow',
  phone: '8169132030',
  phoneDisplay: '+91 81691 32030',
  phoneHref: 'tel:+918169132030',
  whatsappNumber: '918169132030',
  city: 'Bengaluru, Karnataka',
  addressLines: [TODO], // street address not confirmed
  email: '', // guarded everywhere — rows disappear while empty
  modes: 'Online and offline classes',
  batchCap: 8,
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Programmes', to: '/programmes' },
  { label: 'About', to: '/about' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact', to: '/contact' },
]

/** The three figures that answer "who is this for" fastest. */
export const heroStats = [
  { value: '1–7', label: 'Tuition grades' },
  { value: '1–7', label: 'Phonics levels' },
  { value: '8', label: 'Children per batch' },
]

/**
 * The six programmes the centre teaches. `icon` maps to Icon.jsx; an unknown
 * name falls back to the book icon rather than breaking.
 */
export const programmes = [
  {
    id: 'tuition',
    name: 'Tuition Classes',
    level: 'Grades 1 to 7',
    icon: 'book',
    summary:
      'Academic support from the early primary years through to upper primary, keeping pace with school and closing the gaps homework alone never fixes.',
    points: [
      'Weekly concept sessions mapped to the school syllabus',
      'Guided practice, revision cycles and exam preparation',
      'A written progress note for parents each month',
    ],
  },
  {
    id: 'phonics',
    name: 'Jolly Phonics',
    level: 'Levels 1 to 7',
    icon: 'sound',
    summary:
      'The full synthetic-phonics sequence, taught in the order children actually decode. Sounds first, then blending, then reading.',
    points: [
      '42 letter sounds taught with actions and stories',
      'Blending, segmenting and tricky-word progression',
      'Fluency checks at the end of every level',
    ],
  },
  {
    id: 'grammar',
    name: 'English Grammar',
    level: 'Foundation skills',
    icon: 'pen',
    summary:
      'Grammar as a tool for expression rather than a list of rules to recite. Sentence building, vocabulary, and the confidence to speak without hesitating.',
    points: [
      'Parts of speech, tenses and sentence construction',
      'Vocabulary built through reading and discussion',
      'Speaking practice and structured writing tasks',
    ],
  },
  {
    id: 'activity',
    name: 'Activity-Based Learning',
    level: 'Interactive',
    icon: 'puzzle',
    summary:
      'Games, flashcards and hands-on tasks that turn revision into something children ask to do again.',
    points: [
      'Concept games that reinforce the week’s lessons',
      'Hands-on science and maths activities',
      'Group tasks that build participation',
    ],
  },
  {
    id: 'support',
    name: 'Individual Study Support',
    level: 'One to one',
    icon: 'compass',
    summary:
      'For a learner who needs a different pace, a second explanation, or a way back to believing they can do it at all.',
    points: [
      'A diagnostic session before the first class',
      'A study plan built around one child, not a batch',
      'Fortnightly review with the parent',
    ],
  },
  {
    id: 'readiness',
    name: 'School Readiness',
    level: 'Early years',
    icon: 'sprout',
    summary:
      'Pre-writing, listening and classroom habits for children about to start formal schooling.',
    points: [
      'Pencil grip, pre-writing patterns, letter formation',
      'Listening, sequencing and following instructions',
      'Routines that make the first school term easier',
    ],
  },
]

/**
 * How the centre works, in the order it happens. A genuine sequence, which is
 * why these are the one place besides enrolment that carries numbering.
 */
export const approach = [
  {
    number: '01',
    title: 'We start by finding the gap',
    body: 'Every child begins with a short diagnostic session. It tells us which concepts are secure, which are shaky, and where the confidence actually broke. The first class then starts at the right place instead of at the beginning of the textbook.',
  },
  {
    number: '02',
    title: 'Small batches, so nobody hides',
    body: 'Batches are capped at eight. That is small enough that a child who has not understood cannot quietly sit through the hour, and small enough that the educator notices on the day it happens rather than at the term test.',
  },
  {
    number: '03',
    title: 'Practice is guided, not assigned',
    body: 'Children work through problems while the educator watches the method, not just the answer. Wrong steps get corrected as they happen, which is the only point at which correction is cheap.',
  },
  {
    number: '04',
    title: 'Parents are told the truth, monthly',
    body: 'You get a written note each month: what was taught, what your child has secured, and what still needs work at home. No grades inflated to keep anyone comfortable.',
  },
]

export const educator = {
  name: 'Ujwala More',
  role: 'Founder & Lead Educator',
  bio: [
    'Ujwala founded Lumina Sparks after years of teaching children through the primary and middle-school years and watching bright children quietly fall behind. Not because they could not follow, but because nobody had the time to notice which step they had missed.',
    'She teaches every batch herself. Her work centres on early literacy through the Jolly Phonics sequence, and on rebuilding the confidence of children who have started to believe they are simply not good at a subject.',
  ],
  credentials: [
    'Jolly Phonics trained practitioner',
    'Primary and middle-school teaching specialisation',
    'Early literacy and remedial reading',
  ],
}

/**
 * The Jolly Phonics sequence, level by level. Kept because the programme is
 * genuinely ordered — Level 4 depends on Level 3 — and it is the detail
 * parents ask about most. Durations and age ranges are not published.
 */
export const levels = [
  {
    number: 1,
    title: 'The first sounds',
    focus: 's, a, t, i, p, n — the six sounds that make the most words',
    outcome: 'Blends and reads the first simple words.',
    duration: TODO,
    ageRange: TODO,
  },
  {
    number: 2,
    title: 'Building the sound set',
    focus: 'The remaining single letter sounds, with actions for each',
    outcome: 'Recognises every letter sound out of order.',
    duration: TODO,
    ageRange: TODO,
  },
  {
    number: 3,
    title: 'Digraphs',
    focus: 'sh, ch, th, ng, ai, ee, oa and the rest of the 42 sounds',
    outcome: 'Reads two-letter sounds without sounding out each letter.',
    duration: TODO,
    ageRange: TODO,
  },
  {
    number: 4,
    title: 'Blending and segmenting',
    focus: 'Hearing sounds inside a word, and building words from sounds',
    outcome: 'Spells simple words by listening for the sounds in them.',
    duration: TODO,
    ageRange: TODO,
  },
  {
    number: 5,
    title: 'Tricky words',
    focus: 'The common words that do not follow the rules, taught separately',
    outcome: 'Reads a simple sentence without stopping.',
    duration: TODO,
    ageRange: TODO,
  },
  {
    number: 6,
    title: 'Alternative spellings',
    focus: 'The different ways one sound can be written',
    outcome: 'Chooses the likely spelling of an unfamiliar word.',
    duration: TODO,
    ageRange: TODO,
  },
  {
    number: 7,
    title: 'Reading fluently',
    focus: 'Longer words, punctuation and reading with expression',
    outcome: 'Reads independently, and understands what was read.',
    duration: TODO,
    ageRange: TODO,
  },
]

/**
 * The phonics rules children take away, each with a plain-English "your child
 * can" line — the only thing a parent can actually verify at home.
 *
 * `mark` is set large in the display serif and does the illustrative work.
 */
export const learningBlocks = [
  {
    id: 'short-vowels',
    mark: 'a e i o u',
    title: 'Short vowels',
    outcome: 'Your child can sound out the five short vowels and hear them inside a word.',
    detail:
      'The first sounds taught, and the ones every later rule depends on. Learned with actions and stories rather than by reciting the alphabet.',
  },
  {
    id: 'long-vowels',
    mark: 'ai ee igh',
    title: 'Long vowels',
    outcome: 'Your child can read the long vowel sounds that two letters make together.',
    detail:
      'Where a vowel says its own name. This is the step that unlocks most of the words in a first reading book.',
  },
  {
    id: 'magic-e',
    mark: 'kit → kite',
    title: 'Silent E (Magic E)',
    outcome: 'Your child can see why one letter at the end changes the word entirely.',
    detail:
      'The rule that reliably confuses children who were taught to memorise whole words. Taught as a pattern they can apply, not a list.',
  },
  {
    id: 'digraphs',
    mark: 'sh ch th',
    title: 'Digraphs',
    outcome: 'Your child can treat two letters as one sound instead of guessing.',
    detail:
      'Consonant pairs that make a single new sound. Recognising them is the difference between reading a word and stalling on it.',
  },
  {
    id: 'cvc',
    mark: 'c · a · t',
    title: 'CVC words',
    outcome: 'Your child can blend three sounds into a whole word, out loud.',
    detail:
      'Consonant–vowel–consonant. The first real reading a child does independently, and the moment most parents notice the change.',
  },
]

/** What a parent gets, drawn from the centre's own list. */
export const promises = [
  {
    title: 'Eight children per batch',
    body: 'The ceiling, and we hold to it. Small enough that a child who has not understood cannot quietly sit through the hour.',
  },
  {
    title: 'One educator, every batch',
    body: 'Ujwala teaches each batch herself. No assistant tutors, and nobody handed to a substitute halfway through the year.',
  },
  {
    title: 'Activity-based learning',
    body: 'Games, flashcards and hands-on tasks. Children this age learn by doing, not by listening.',
  },
  {
    title: 'A diagnostic before you commit',
    body: 'A short first session, free of charge, so the first class starts where your child actually is.',
  },
  {
    title: 'A written note every month',
    body: 'What was taught, what your child has secured, and what still needs work at home. No grades inflated to keep anyone comfortable.',
  },
  {
    title: 'Online or at the centre',
    body: 'Every programme runs both ways, with the same batch cap and the same monthly note.',
  },
]

/** Admissions: a genuine ordered sequence, so numbering is meaningful. */
export const enrolmentSteps = [
  {
    title: 'Send an enquiry',
    body: 'Use the form, WhatsApp or a phone call. Tell us your child’s grade or age, which programme interests you, and whether you want online or offline classes.',
  },
  {
    title: 'Book the free demo session',
    body: 'We agree a time that suits you. The session is free and there is no obligation to enrol afterwards.',
  },
  {
    title: 'Your child sits a short diagnostic',
    body: 'Twenty minutes or so of working through a few things, to see which concepts are secure and where the understanding stops.',
  },
  {
    title: 'We recommend a programme and batch',
    body: 'An honest recommendation based on what we saw — including telling you that no tuition is needed, if that is the answer.',
  },
  {
    title: 'Confirm the seat',
    body: 'Once you are happy, we confirm the batch and share the start date and materials list.',
  },
]

export const about = {
  story: [
    'Lumina Sparks is a coaching centre in Bengaluru for children in Grades 1 to 7, teaching school tuition, the full Jolly Phonics sequence and English grammar — online and at the centre.',
    'It exists because of a pattern that repeats: a bright child quietly falls behind. Not because they could not follow, but because nobody had the time to notice which step they had missed.',
  ],
  approachIntro:
    'Not more hours. The right starting point, a room small enough to notice, and honesty with parents.',
  whyJollyPhonics: [
    'Jolly Phonics is a structured synthetic-phonics programme used in schools worldwide. It covers 42 letter sounds with actions and stories, then blending, segmenting and tricky words across seven levels.',
    'It matters because it teaches decoding. A child who can decode can read a word they have never seen before, which is something no amount of whole-word memorisation gives them.',
    'The seven levels build on each other, which is why we teach them in sequence rather than jumping to whatever a child finds hard.',
  ],
}

export const faqs = [
  {
    q: 'How do I enrol my child?',
    a: 'Send an enquiry through the form, or call the centre. We arrange a short diagnostic session, free of charge, and then recommend the batch and programme that fit. You decide after that conversation, not before it.',
  },
  {
    q: 'How large are the batches?',
    a: 'Eight children per batch is the ceiling and we hold to it. Individual study support is one to one.',
  },
  {
    q: 'Which grades do you teach?',
    a: 'Tuition runs from Grade 1 through Grade 7. Younger children are grouped with others at a similar stage, and the upper-primary batches are kept separate so the pace suits the syllabus they are actually working through.',
  },
  {
    q: 'Do you teach online as well as at the centre?',
    a: 'Both. Every programme is available online and offline, with the same batch cap, the same materials and the same monthly progress note.',
  },
  {
    q: 'When do classes run?',
    a: 'Batches run through the week, after school hours and on Saturday mornings. Exact days and timings depend on the programme and on which batch has room, so we confirm them when you call rather than publishing a timetable that keeps changing.',
  },
  {
    q: 'Which boards and syllabuses do you support?',
    a: 'Tuition follows your child’s school syllabus directly, across the common state and central boards. Phonics and grammar are taught as standalone programmes and work alongside any board.',
  },
  {
    q: 'What exactly is Jolly Phonics?',
    a: 'A structured synthetic-phonics programme. It covers 42 letter sounds with actions and stories, then blending, segmenting and tricky words across seven levels. The point is that children learn to decode unfamiliar words rather than memorise whole words by sight.',
  },
  {
    q: 'What if my child joins partway through the year?',
    a: 'That is common and not a problem. The diagnostic session establishes the starting point and the study plan is built from there, not from the calendar.',
  },
  {
    q: 'My child is coping at school. Is tuition still worth it?',
    a: 'Often not, and we will say so. If the diagnostic session suggests your child is managing well enough, the honest recommendation is to leave things alone and come back if that changes.',
  },
  {
    q: 'How will I know whether it is working?',
    a: 'A written progress note every month, plus a fortnightly review for children on individual support. You are welcome to ask for a conversation at any point in between.',
  },
  {
    q: 'What do the classes cost?',
    a: `${TODO}. Fees are shared on the call — we would rather quote you the correct figure for the programme and mode you choose than publish one that does not apply.`,
  },
]
