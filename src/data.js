// Centralised site content — edit this file to update text, links and media.

export const SITE = {
  name: 'JanBroz',
  tagline: 'Dance. Culture. Innovation.',
  location: 'Hunza, Pakistan',
};

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'story', label: 'Our Story' },
  { id: 'collaborate', label: 'Collaborate' },
];

export const SOCIALS = [
  {
    label: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/janbroz78?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
  },
  {
    label: 'Facebook',
    icon: 'facebook',
    href: 'https://www.facebook.com/share/1EbquWsY9g/',
  },
  {
    label: 'YouTube',
    icon: 'youtube',
    href: 'https://www.youtube.com/@janbroz5808',
  },
];

// Scrolling ribbon shown between the hero and the highlights.
export const MARQUEE_ITEMS = [
  'Jubilee Arts 2018',
  'Toastmasters',
  'Pak–China Cultural Event',
  "NASCON '23",
  'K-POP World Festival',
  "NASCON '25",
];

// `aspect` is the display frame shape; `position` maps to object-position so
// portrait posters keep their full height and never get cropped into a strip.
export const HIGHLIGHTS = [
  {
    id: 'jubilee-arts-2018',
    event: 'Jubilee Arts 2018 — Lisbon, Portugal',
    date: 'July 2018',
    description:
      'Represented Pakistan in the global talent showcase, fusing traditional and modern dance styles.',
    poster: '/posters/jubilee_2018.jpg',
    aspect: '3 / 2',
    position: '50% 38%',
    url: 'https://the.ismaili/pk/en/news/sabir-shakir-pakistan',
    cta: 'Read the feature',
  },
  {
    id: 'toastmasters-bahria',
    event: 'Toastmasters Event — Bahria University, Islamabad',
    date: 'March 2023',
    description: 'Special performance for a public speaking and leadership forum.',
    poster: '/posters/toastmasters.jpg',
    aspect: '9 / 16',
    position: '50% 50%',
    url: 'https://www.instagram.com/reel/CzDYMYZsyhM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    cta: 'Watch on Instagram',
  },
  {
    id: 'pak-china-comsats',
    event: 'Pak–China Cultural Event — COMSATS University, Islamabad',
    date: 'April 2023',
    description: 'Performed in collaboration with the China Study Center.',
    poster: '/posters/pak_china.jpg',
    aspect: '4 / 3',
    position: '50% 50%',
    url: 'https://www.instagram.com/reel/C1m0-ybKT4s/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    cta: 'Watch on Instagram',
  },
  {
    id: 'nascon-23',
    event: "NASCON'23 — FAST University, Islamabad",
    date: 'May 2023',
    description:
      'Feature performance of our fusion choreography at a major tech & arts festival.',
    poster: '/posters/nascon_23.jpg',
    aspect: '4 / 3',
    position: '50% 50%',
    url: 'https://www.instagram.com/reel/CrQKHZotv_b/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    cta: 'Watch on Instagram',
  },
  {
    id: 'kpop-world-festival',
    event: 'K POP World Festival — Pakistan Regional Preliminary',
    date: 'May 2024',
    description:
      'Selected as cover-dance finalists for the prestigious Korean Embassy–hosted talent competition.',
    poster: '/posters/kpop.jpg',
    aspect: '1 / 1',
    position: '50% 50%',
    url: 'https://www.instagram.com/reel/C9uFj65qUJ-/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    cta: 'Watch on Instagram',
  },
  {
    id: 'nascon-25',
    event: "NASCON'25 — FAST University, Islamabad",
    date: 'April 2025',
    description:
      'Headlined the talent showcase at the university’s largest tech–arts festival.',
    poster: '/posters/nascon_25.jpg',
    aspect: '9 / 16',
    position: '50% 50%',
    url: 'https://www.instagram.com/reel/DJc108LsOF6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    cta: 'Watch on Instagram',
  },
];

// Pull-quote distilled from the story for the editorial lead column.
export const STORY_QUOTE = 'Two dancers, one rhythm, and a shared vision.';

// Verbatim narrative (restored from the original About copy).
export const STORY_PARAGRAPHS = [
  "We come from the breathtaking valleys of Hunza, where the mountains rise like poetry and culture lives in every melody. In our childhood, dance wasn't something we were taught — it was something we felt. In the heart of our village gatherings, all eyes would turn to one man: our grandfather — a graceful, spirited folk dancer. His movements weren’t just steps; they were stories. Watching him perform lit a quiet fire in both of us.",
  'Growing up, the rhythm of Hunza Hareep, the soul of Tajik and Shina music, and the emotion of Burushaski lyrics shaped our world. We began dancing at local events just for the joy of it — syncing our moves, laughing, learning, and slowly realizing that this was more than a hobby. It was a language we were learning — and we were fluent without ever going to a dance school.',
  'As twin brothers, we found rhythm not just in music, but in each other. We trained ourselves — listening to songs late at night, mimicking moves we saw, then making them our own. We fused folk with freestyle, tradition with K-pop, and raw emotion with modern choreography. This is how JanBroz was born — two dancers, one rhythm, and a shared vision.',
  "But it was Jubilee Arts 2018 in Lisbon that truly changed everything. Standing on that international stage, representing Pakistan, we felt something shift. That performance wasn't just a milestone — it was a message. We realized we could blend who we are with who we want to become. We could carry our cultural roots into new styles, new spaces, and new stories — all through dance.",
  'Now, every performance we create is more than choreography. It’s a reflection of where we come from, what we carry, and how we hope to connect. Dance, for us, is memory, identity, and innovation — moving as one, moving with purpose.',
];
