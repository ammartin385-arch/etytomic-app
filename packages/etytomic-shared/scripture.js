// Original King James Version text, Matthew 5:3–10.
// Source: https://ebible.org/eng-kjv/MAT05.htm (public domain in the U.S.).
// UK Crown rights require a separate review before UK distribution.
export const SCRIPTURE_TRANSLATION = 'King James Version (KJV)';
export const beatitudeScriptures = Object.freeze({
  'Poor in spirit': {reference: 'Matthew 5:3', text: 'Blessed are the poor in spirit: for theirs is the kingdom of heaven.'},
  'Those who mourn': {reference: 'Matthew 5:4', text: 'Blessed are they that mourn: for they shall be comforted.'},
  Meekness: {reference: 'Matthew 5:5', text: 'Blessed are the meek: for they shall inherit the earth.'},
  'Hunger and thirst for righteousness': {reference: 'Matthew 5:6', text: 'Blessed are they which do hunger and thirst after righteousness: for they shall be filled.'},
  Merciful: {reference: 'Matthew 5:7', text: 'Blessed are the merciful: for they shall obtain mercy.'},
  'Pure in heart': {reference: 'Matthew 5:8', text: 'Blessed are the pure in heart: for they shall see God.'},
  Peacemakers: {reference: 'Matthew 5:9', text: 'Blessed are the peacemakers: for they shall be called the children of God.'},
  'Perseverance under resistance': {reference: 'Matthew 5:10', text: 'Blessed are they which are persecuted for righteousness’ sake: for theirs is the kingdom of heaven.'},
});

export function formatBeatitudeScripture(theme) {
  const verse = beatitudeScriptures[theme];
  if (!verse) throw new Error('Unknown Beatitude Scripture theme.');
  return `${verse.text} (${verse.reference}, KJV)`;
}
