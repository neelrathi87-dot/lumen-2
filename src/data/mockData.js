export const HERO_PAIRS = [
  {
    tag: 'Team Slack',
    raw: 'mtg moved thurs 3pm, need slides done, john wants budget nums, pls confirm thx',
    clean:
      "Hi team — quick heads-up that Thursday's meeting moved to 3 PM. Please wrap up your slides beforehand and drop in the budget figures John asked for. Let me know once you've seen this.",
  },
  {
    tag: 'Biology Notes',
    raw: 'osmosis = water moves low to high conc thru membrane, zero energy needed, imp for cells',
    clean:
      "Osmosis is water moving across a semipermeable membrane toward the higher solute concentration. It doesn't require energy and helps cells keep their fluid balanced.",
  },
];

export const CHAT_REPLIES = {
  'Summarize meeting notes':
    'Summary: The team agreed to launch the beta on March 4. Design will finish onboarding by Friday, engineering will fix the two sync bugs, and marketing will prepare the announcement. Next check-in is Monday.',
  'Write a polite follow-up':
    "Hey Sam — hope your week is going well. I'm following up on my earlier note about the project timeline. Whenever you have a moment, could you share a quick update? Happy to jump on a call if that's easier.",
  'Explain photosynthesis simply':
    'Plants make food from sunlight. Leaves absorb light, take in carbon dioxide and water, and turn them into sugar for energy — releasing the oxygen we breathe.',
  'Translate to Spanish':
    '“Thank you for your help. I’ll send the report tomorrow morning.” → «Gracias por tu ayuda. Te enviaré el informe mañana por la mañana.»',
};

export const FEATURES = [
  {
    icon: '📝',
    title: 'Summarize',
    description: 'Long threads and lecture scribbles boiled down to what actually matters.',
    colorClass: 'bg-yellow',
  },
  {
    icon: '✍️',
    title: 'Rewrite',
    description: 'Fix tone, tighten phrasing, and keep your personality intact.',
    colorClass: 'bg-coral',
  },
  {
    icon: '🌐',
    title: 'Translate',
    description: 'Natural translations across 40+ languages that preserve meaning and warmth.',
    colorClass: 'bg-mint',
  },
  {
    icon: '💡',
    title: 'Brainstorm',
    description: 'Get unstuck fast with fresh angles, quick outlines, and thoughtful openings.',
    colorClass: 'bg-lilac',
  },
];

export const STEPS = [
  {
    num: '1',
    title: 'Paste',
    description: 'Drop in messy notes, voice-to-text rambles, or half-written drafts.',
  },
  {
    num: '2',
    title: 'Choose a tone',
    description: 'Pick friendly, direct, formal, or study-ready to match who you are writing to.',
  },
  {
    num: '3',
    title: 'Get the result',
    description: 'Review a clean version that still sounds like you, copy it, and hit send.',
  },
];

export const PLANS = [
  {
    name: 'Free',
    monthly: 0,
    yearly: 0,
    unit: '/mo',
    features: ['20 rewrites a day', 'Basic tones', 'Community support'],
    cta: 'Start free',
    popular: false,
  },
  {
    name: 'Pro',
    monthly: 12,
    yearly: 10,
    unit: '/mo',
    features: ['Unlimited writing', 'All tones and 40+ languages', 'Priority speed'],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Team',
    monthly: 29,
    yearly: 24,
    unit: '/user/mo',
    features: ['Shared style guides', 'Admin controls', 'Dedicated support'],
    cta: 'Contact us',
    popular: false,
  },
];

export const QUOTES = [
  {
    text: 'Lumen cut my morning email time in half. It still sounds like me, just clearer.',
    author: 'Priya, Product Manager',
  },
  {
    text: 'My biology study notes finally make sense before exams. Zero filler.',
    author: 'Arjun, Engineering Student',
  },
  {
    text: 'The tone options are spot-on. Our small team writes consistently without sounding robotic.',
    author: 'Maria, Marketing Lead',
  },
];

export const FAQS = [
  {
    q: 'Is Lumen free to try?',
    a: 'Yes. The Free plan needs no card and gives you 20 daily rewrites right away.',
  },
  {
    q: 'Which languages are supported?',
    a: 'Over 40 languages for translation and natural-sounding rewriting.',
  },
  {
    q: 'Is my text private?',
    a: 'Your notes are never used to train models, and you can delete drafts anytime.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel in one click and keep access until the end of your billing period.',
  },
];
