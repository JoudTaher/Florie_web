const flowers = [
  {
    id: 'rose',
    name: 'Rose',
    image: 'images/flowers/rose.png',
    alt: 'A soft pink watercolor rose viewed from above',
    meaning: 'Love and affection',
    symbolism: 'Roses are widely connected with love. Their message changes with color: pink often suggests admiration or gratitude, while red is associated with romantic love.',
    scent: 'Many roses have a sweet floral fragrance, although its strength varies by variety.',
    occasions: ['Anniversary', 'Gratitude', 'Just because'],
    meaningTags: ['love', 'gratitude'],
    occasionTags: ['anniversary', 'just-because'],
    purposeTags: ['love', 'gratitude'],
    relationshipTags: ['partner', 'family', 'friend'],
    closenessTags: ['very-close', 'close'],
    ageTags: ['adult', 'older-adult'],
    genderTags: ['woman', 'man', 'nonbinary', 'other', 'no-preference'],
    colorTags: ['pink', 'red'],
    scentTags: ['fragrant']
  },
  {
    id: 'tulip',
    name: 'Tulip',
    image: 'images/flowers/tulip.png',
    alt: 'A coral pink and golden watercolor tulip bloom',
    meaning: 'Passion and caring',
    symbolism: 'Tulips have been used to express passion and a declaration of love. Their bright spring appearance can also communicate warmth and encouragement.',
    scent: 'Tulip fragrance is usually light, though some cultivars are noticeably scented.',
    occasions: ['Birthday', 'Celebration', 'Just because'],
    meaningTags: ['love', 'encouragement'],
    occasionTags: ['birthday', 'graduation', 'just-because'],
    purposeTags: ['love', 'support', 'celebration'],
    relationshipTags: ['partner', 'family', 'friend'],
    closenessTags: ['very-close', 'close', 'somewhat-close'],
    ageTags: ['teen', 'adult', 'older-adult'],
    genderTags: ['woman', 'man', 'nonbinary', 'other', 'no-preference'],
    colorTags: ['pink', 'yellow'],
    scentTags: ['light']
  },
  {
    id: 'lily',
    name: 'Lily',
    image: 'images/flowers/lily.png',
    alt: 'A pale blush pink watercolor lily viewed from the front',
    meaning: 'Purity and renewal',
    symbolism: 'Lilies are often associated with purity and modesty. They can represent renewal in celebrations and remembrance, but the meaning changes across cultures and lily types.',
    scent: 'Some lilies have little fragrance, while Oriental and trumpet lilies can be strongly scented.',
    occasions: ['Recovery', 'Sympathy', 'Celebration'],
    meaningTags: ['purity', 'remembrance', 'encouragement'],
    occasionTags: ['recovery', 'sympathy', 'graduation'],
    purposeTags: ['support', 'remembrance', 'celebration'],
    relationshipTags: ['family', 'friend', 'coworker', 'acquaintance'],
    closenessTags: ['very-close', 'close', 'somewhat-close', 'not-close'],
    ageTags: ['adult', 'older-adult'],
    genderTags: ['woman', 'man', 'nonbinary', 'other', 'no-preference'],
    colorTags: ['pink', 'white'],
    scentTags: ['fragrant']
  }
];

if (typeof window !== 'undefined') {
  window.FLORIE_FLOWERS = flowers;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { flowers };
}
