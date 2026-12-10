const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`

export const story = {
  title: 'My Favorite Girl',
  subtitle: 'A little surprise for my baby girl.',
  nickname: 'Baby Girl',
  intro: ['A little something made just for you...', 'To my favorite girl.'],
  chapters: ['Special Delivery', 'A Little Surprise', 'Across the Distance', 'Our Little Moments', 'A Letter for You', 'One Little Question', 'Your Answer'],
  buttons: {
    openGift: 'Open Your Surprise ♡',
    openBlind: 'Open the blind box',
    blind: "There's More ♡",
    distance: 'Closer Than You Think ♡',
    photos: 'One More Thing ♡',
    openLetter: 'Open the letter',
    letter: 'I Have Something to Ask You ♡',
    yes: 'Yours ♡',
    wait: 'I need more time',
    save: 'Save Our Little Memory ♡',
    keep: 'Keep This Little Memory ♡',
    share: 'Send Him Your Answer',
    replay: 'Replay Our Story',
  },
  gift: {
    to: 'To: My',
    from: 'Someone who misses you a little extra today.',
    edition: 'Limited Edition — 1 of 1',
  },
  blind: {
    heading: 'A little something for someone who loves surprises.',
    edition: 'Mystery Edition',
    rarity: 'Only One in the World',
    reveal: 'Some things are rare, but meeting you was something even more special.',
  },
  distance: {
    heading: 'Different places. Same feelings.',
    lead: "Even with the distance between us, you've become one of the sweetest parts of my days.",
    message: "Different places, different routines, and yet somehow, you're always on my mind. Every conversation, every little update, and every moment we share makes me look forward to the day we can be together again.",
    places: [
      { label: 'Philippines', zone: 'Asia/Manila' },
      { label: 'Japan', zone: 'Asia/Tokyo' },
    ],
  },
  scrapbook: {
    heading: 'Some of my favorite things...',
    lead: 'And somehow, they all lead back to you.',
  },
  letter: {
    heading: "Something I've been wanting to tell you...",
    greeting: 'Hi, baby girl.',
    body: [
      "I know life in Japan can get busy, and there are days when you're probably tired from work and everything else going on around you.",
      "I just want you to know that somewhere, there's someone who thinks about you, looks forward to talking to you, and genuinely wants to be part of your life.",
      'Even with the distance between us, I want to keep getting to know you, make you smile, listen to your stories, and be someone you can count on.',
      "I don't expect everything to be perfect. I just want something real, something we can build together, one day at a time.",
      'You deserve to feel appreciated, cared for, and loved, even on the most ordinary days.',
      "And if you'll let me, I'd love to be the person who reminds you of that.",
      'I want to be there for the good days, the difficult days, and even the days when nothing particularly special happens.',
      "Because sometimes, the most meaningful moments aren't the extraordinary ones. They're the ordinary moments you get to share with someone special.",
      'And for me, that someone is you.',
    ],
    signoff: 'With love, always.',
  },
  proposal: {
    lead: 'So, baby girl...',
    question: 'Will you officially be mine?',
    message: 'Not just for the sweet moments, but for the ordinary days, the distance, and everything in between.',
    escapeNotes: ['Oopsie! ♡', 'Hehe, not so fast!', 'Catch me if you can!', "I'm a shy little button!"],
    landingNote: "Okay, okay! I'll behave now. ♡",
  },
  yes: {
    heading: "IT'S OFFICIAL!",
    lead: 'My favorite girl is officially my girlfriend.',
    body: [
      'Thank you for choosing me, baby girl.',
      "I can't promise that every day will be perfect, but I can promise to keep showing up, choosing you, and making the little things count.",
      "Here's to more conversations, more laughter, more memories, and the day when the distance between us becomes a little smaller.",
      "I'm so happy it's you.",
    ],
    share: "I'm officially yours, baby. ♡",
  },
  wait: {
    heading: "That's okay, baby girl. ♡",
    body: [
      'Take all the time you need.',
      "There's no rush, and you don't have to decide today.",
      'I just wanted you to know how much you mean to me.',
      'No matter what, I hope this little surprise made you smile.',
    ],
    share: 'Thank you for the surprise, baby. I just need a little more time. ♡',
  },
  cards: {
    blind: { title: 'My Favorite Girl Collection', edition: 'One of One', rarity: 'Irreplaceable', status: "Someone's Favorite Person" },
    yes: { title: 'The Official Girlfriend Collection', edition: '001', rarity: 'One of a Kind', status: 'Officially Together' },
    wait: { title: 'A Little Memory', edition: 'One of One', rarity: 'Irreplaceable', status: 'Made especially for you' },
  },
  photos: [
    { src: asset('images/her.webp'), alt: 'Baby Girl in a black outfit, sitting at work', caption: 'Her — my favorite girl.', position: '50% 50%' },
    { src: asset('images/him.webp'), alt: 'The sender wearing glasses and a black shirt', caption: 'Him — the lucky one.', position: '50% 68%' },
    { src: asset('images/together-new.webp'), alt: 'The couple sitting side by side', caption: 'Us — my favorite kind of moment.', position: 'center' },
  ],
  collectible: { src: asset('images/collectible-reference.webp'), alt: 'A pink and white collectible bunny doll with ribbons and lace' },
  music: {
    title: 'Favorite Girl',
    artist: 'Justin Bieber',
    // Use a deployment-cleared file here, or set source to null for the silent edition.
    source: __HAS_STORY_AUDIO__ ? asset('audio/favorite-girl.mp3') : null,
    volume: 0.45,
  },
  easterEggs: [
    "You're my favorite notification.",
    "Someone's thinking about you right now.",
    "Distance doesn't make you any less special.",
    'One of one. Always.',
    'Made especially for my baby girl.',
  ],
  theme: {
    babyPink: '#FCE4EC',
    blush: '#F8BBD0',
    cream: '#FFF5F7',
    rose: '#D86C94',
    cocoa: '#79515E',
    pearl: '#FFFCFD',
    deepRose: '#B94F78',
  },
}

export type Photo = (typeof story.photos)[number]
export type CardDetails = (typeof story.cards)[keyof typeof story.cards]

export function cardFields(card: CardDetails, since?: string) {
  const fields = [
    ['Edition', card.edition],
    ['Collection', story.title],
    ['Rarity', card.rarity],
    ['Owner', story.nickname],
    ['Status', card.status],
  ]
  if (since) fields.push(['Since', since])
  return fields
}
