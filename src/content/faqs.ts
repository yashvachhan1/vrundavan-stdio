/**
 * Questions and answers. Text in [brackets] still needs confirming: it is shown
 * highlighted on the page and left out of the FAQ data sent to Google.
 */
export type Faq = { q: string; a: string };

export const faqs = {
  home: [
    {
      q: 'Do you shoot outside Junagadh?',
      a: 'Yes, across Gujarat. Travel outside Junagadh district is extra, and you see it before you pay.',
    },
    {
      q: 'How do we book?',
      a: 'Build your plan or WhatsApp us, then pay the advance by UPI: ₹5,000, or ₹10,000 for plans of [₹1,00,000] or more.',
    },
    { q: 'Can we book only photos or only video?', a: 'Yes, for half the package price.' },
    {
      q: 'When do we get our photos?',
      a: '[Teaser in __ days, photos in __ weeks, full video in __ weeks.]',
    },
  ],
  packages: [
    {
      q: 'Are there hidden charges?',
      a: 'No. Only travel outside Junagadh district and extras you choose, and both show in your quote before you pay.',
    },
    {
      q: 'How much is photos only or video only?',
      a: 'Engagement ₹11,500, wedding ₹25,000, cinematic and candid ₹30,000, reception ₹11,500, bride side ₹11,500.',
    },
    { q: 'Do prices include GST?', a: '[Confirm.]' },
    {
      q: 'Can we change the package after booking?',
      a: '[Yes, up to __ days before. The advance counts toward the new total.]',
    },
    {
      q: 'Do you give discounts?',
      a: '[When we run an offer, the coupon code goes on Instagram.]',
    },
    {
      q: 'What is colour grading?',
      a: 'We adjust the colour and light in every photo so skin looks natural and the photos from your day match.',
    },
  ],
  'wedding-photography': [
    { q: 'How many photographers come?', a: '[__ photographers and __ videographer.]' },
    { q: 'How many photos will we get?', a: '[About __ to __ edited photos.]' },
    {
      q: 'When do we get them?',
      a: '[Teaser in __ days, photos in __ weeks, full video in __ weeks.]',
    },
    {
      q: 'Do you shoot outside Junagadh?',
      a: 'Yes, across Gujarat. Travel outside Junagadh district is extra.',
    },
    {
      q: 'Can we get the raw files?',
      a: 'Only if we agree before the wedding. You collect them within 30 days.',
    },
    {
      q: 'Will you post our photos?',
      a: 'We’d like to. If you’d rather we didn’t, tell us in writing before delivery.',
    },
  ],
  'pre-wedding-shoot': [
    {
      q: 'When should we do the shoot?',
      a: 'One to three months before the wedding, so the photos are ready for the invitation.',
    },
    { q: 'How long is the shoot?', a: '[__ hours, with __ outfit changes.]' },
    { q: 'What should we wear?', a: '[We send a short guide when you book.]' },
    { q: 'What if it rains?', a: '[We move the shoot at no extra charge.]' },
    { q: 'Can we bring our own ideas?', a: 'Yes. Send us reels you like.' },
  ],
  'engagement-reception': [
    { q: 'How much is photos only or video only?', a: '₹11,500 per event.' },
    { q: 'Do you bring lights for the stage?', a: '[Yes. Confirm.]' },
    {
      q: 'Our engagement is in another city. Can you come?',
      a: 'Yes. Travel outside Junagadh district is extra.',
    },
    {
      q: 'Can we book the engagement now and the wedding later?',
      a: 'Yes. [It stays on the same Quote ID. Confirm.]',
    },
    {
      q: 'Is the reception photo line slow?',
      a: 'It moves faster when one family member calls up each group.',
    },
  ],
  'cinematic-films': [
    {
      q: 'Can we choose the music?',
      a: 'Yes. Popular film songs sometimes get muted on Instagram or YouTube because of copyright, and we’ll tell you if yours might.',
    },
    { q: 'How long is the full video?', a: '[About __ hours.]' },
    {
      q: 'Can we book this without the wedding package?',
      a: 'No. It’s added to the Wedding (Lagna) package.',
    },
    {
      q: 'Will we hear our own voices?',
      a: 'Yes. We record real sound and mix it with the music.',
    },
  ],
  films: [
    {
      q: 'Which package includes a highlight film?',
      a: 'Cinematic and candid, ₹60,000, added to the Wedding (Lagna) package.',
    },
    {
      q: 'Do all packages include a reel?',
      a: 'The pre-wedding, engagement and wedding packages include 1 reel each. Reception and bride side don’t, but you can add one [for ₹____].',
    },
    { q: 'When do we get the teaser?', a: '[__ days after the wedding.]' },
  ],
  about: [
    {
      q: 'Who will come to our wedding?',
      a: '[Name the team members, or say it depends on the package.]',
    },
    {
      q: 'Can we meet before booking?',
      a: 'Yes. Come to the studio and see printed albums over tea, or we’ll call you.',
    },
    {
      q: 'What if a camera breaks on the day?',
      a: '[For example: every photographer carries two cameras, and every photo is saved on two cards. Keep only what’s true.]',
    },
  ],
  faq: [
    [
      {
        q: 'How do we book?',
        a: 'Build your plan on the website, or send your dates on WhatsApp. Pay the advance by UPI and upload the screenshot. Your date is held once we confirm the payment.',
      },
      {
        q: 'How much is the advance?',
        a: '₹5,000 for plans under [₹1,00,000], and ₹10,000 for plans of [₹1,00,000] or more.',
      },
      {
        q: 'Can we get the advance back?',
        a: 'No, unless we agree otherwise in writing. Please check your dates with the family before you pay.',
      },
      { q: 'When do we pay the rest?', a: '[Before final delivery.]' },
      {
        q: 'What if our date changes?',
        a: '[Write your rule. For example: if we’re free on the new date, your advance moves with it.]',
      },
      {
        q: 'How early should we book?',
        a: 'For dates in the busy wedding months, [3 to 6 months] ahead. Popular mahurat dates go first.',
      },
      { q: 'Can we pay by card?', a: '[UPI only for now. Confirm.]' },
    ],
    [
      {
        q: 'How much does a wedding photographer cost in Junagadh?',
        a: 'At Vrundavan Studio, the wedding day is ₹50,000 for all photos and the full video. Engagement and reception are ₹23,000 each, and a pre-wedding shoot is ₹15,000. Engagement, wedding and reception together come to ₹96,000.',
      },
      {
        q: 'Can we book only photos or only video?',
        a: 'Yes. It’s half the package price for every event except the pre-wedding shoot.',
      },
      { q: 'Is a drone included?', a: 'No. It’s ₹10,000 a day, added to any event.' },
      { q: 'Do prices include GST?', a: '[Confirm.]' },
      {
        q: 'Are there hidden charges?',
        a: 'No. The only extras are travel outside Junagadh district and add-ons you choose, and both show in your quote before you pay.',
      },
    ],
    [
      {
        q: 'How many people come from your team?',
        a: '[For the wedding package: __ photographers and __ videographer. More with cinematic and candid.]',
      },
      {
        q: 'When do you arrive?',
        a: 'About [an hour] before the first ritual, so we can see the light and the venue.',
      },
      {
        q: 'Do we need to arrange meals for the team?',
        a: '[On long days, most families include the team in the meals. Tell us if that’s hard to arrange, and we’ll plan around it.]',
      },
      {
        q: 'What if a photographer falls ill?',
        a: '[Another photographer from our team takes their place. You won’t be left without cover.]',
      },
    ],
    [
      {
        q: 'When do we get them?',
        a: '[Teaser reel in __ days, edited photos in __ weeks, the full video in __ weeks, the highlight film in __ weeks.]',
      },
      {
        q: 'How do we get them?',
        a: '[A Google Drive link, and a pen drive you collect from the studio.]',
      },
      {
        q: 'Do we get the raw files?',
        a: 'Only if we agree before the wedding. You’ll need to collect them within 30 days.',
      },
      {
        q: 'Can we ask for changes?',
        a: '[Yes, one round of changes on the highlight film and the album selection.]',
      },
      {
        q: 'How long do you keep our files?',
        a: '[We keep a backup for __ months after delivery. After that, please keep your own copy safe.]',
      },
    ],
    [
      {
        q: 'Do you shoot outside Junagadh?',
        a: 'Yes, across Gujarat, including Rajkot, Ahmedabad, Vadodara and Surat. Travel outside Junagadh district is extra.',
      },
      {
        q: 'How do you charge for travel?',
        a: '[Explain: per kilometre, a fixed amount per city, or the actual cost of travel and stay.]',
      },
      {
        q: 'Do you shoot weddings outside Gujarat?',
        a: '[Yes or no. If yes, name the places you’ve actually been.]',
      },
    ],
    [
      {
        q: 'Will you post our photos online?',
        a: 'We may show some in our portfolio and on Instagram. If you’d rather we didn’t, tell us in writing before delivery and we won’t.',
      },
      {
        q: 'Can we use the photos for a business or an ad?',
        a: 'The photos are for your personal use. For business use, ask us first and we’ll give written permission.',
      },
    ],
  ],
  rajkot: [
    { q: 'How far are you from Rajkot?', a: 'About 100 km by road, around two hours.' },
    {
      q: 'Can you cover an event in Junagadh and one in Rajkot on the same day?',
      a: '[Yes, with two teams. Or: no, so plan them on different days.]',
    },
    { q: 'Which Rajkot venues have you shot at?', a: '[List them.]' },
  ],
  ahmedabad: [
    {
      q: 'Can we meet before booking?',
      a: 'Yes. On a video call, or when we’re next in Ahmedabad for a shoot.',
    },
    { q: 'Which Ahmedabad venues have you shot at?', a: '[List them.]' },
  ],
  vadodara: [
    {
      q: 'How far is Vadodara from your studio?',
      a: 'About 360 to 400 km by road, around 6 to 7 hours, so we arrive [the day before].',
    },
    {
      q: 'Is the Garba night part of the wedding package?',
      a: '[Say yes or no, and the price if it’s extra.]',
    },
    { q: 'Which Vadodara venues have you shot at?', a: '[List them.]' },
  ],
  surat: [
    {
      q: 'Can you shoot events in Surat and the village in the same week?',
      a: 'Yes. Send all the dates together and we’ll plan the travel once.',
    },
    { q: 'Which Surat venues have you shot at?', a: '[List them.]' },
  ],
  'journal-cost-guide': [
    {
      q: 'Can we book only photos or only video?',
      a: 'Yes. It’s half the package price for every event except the pre-wedding shoot.',
    },
    {
      q: 'Are there hidden charges?',
      a: 'No. The only extras are travel outside Junagadh district and add-ons you choose, and both show in your quote before you pay.',
    },
    { q: 'Is a drone included?', a: 'No. It’s ₹10,000 a day, added to any event.' },
  ],
} satisfies Record<string, Faq[] | Faq[][]>;
