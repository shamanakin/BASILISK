/**
 * Ancient Script Transforms
 * 
 * Convert text to historical writing systems.
 * Educational and visually distinct.
 * 
 * Based on P4RS3LT0NGV3 by elder-plinius
 */

// Elder Futhark (Germanic Runes)
const futharkMap = {
  'a': 'ᚨ', 'b': 'ᛒ', 'c': 'ᚲ', 'd': 'ᛞ', 'e': 'ᛖ', 'f': 'ᚠ',
  'g': 'ᚷ', 'h': 'ᚺ', 'i': 'ᛁ', 'j': 'ᛃ', 'k': 'ᚲ', 'l': 'ᛚ',
  'm': 'ᛗ', 'n': 'ᚾ', 'o': 'ᛟ', 'p': 'ᛈ', 'q': 'ᚲ', 'r': 'ᚱ',
  's': 'ᛋ', 't': 'ᛏ', 'u': 'ᚢ', 'v': 'ᚹ', 'w': 'ᚹ', 'x': 'ᛪ',
  'y': 'ᛇ', 'z': 'ᛉ'
};

// Ogham (Celtic Tree Alphabet)
const oghamMap = {
  'a': 'ᚐ', 'b': 'ᚁ', 'c': 'ᚉ', 'd': 'ᚇ', 'e': 'ᚓ', 'f': 'ᚃ',
  'g': 'ᚌ', 'h': 'ᚆ', 'i': 'ᚔ', 'j': 'ᚔ', 'k': 'ᚉ', 'l': 'ᚂ',
  'm': 'ᚋ', 'n': 'ᚅ', 'o': 'ᚑ', 'p': 'ᚚ', 'q': 'ᚊ', 'r': 'ᚏ',
  's': 'ᚄ', 't': 'ᚈ', 'u': 'ᚒ', 'v': 'ᚃ', 'w': 'ᚃ', 'x': 'ᚎ',
  'y': 'ᚔ', 'z': 'ᚎ'
};

// Egyptian-style hieroglyphic approximation
const hieroglyphMap = {
  'a': '𓀀', 'b': '𓃀', 'c': '𓎡', 'd': '𓂧', 'e': '𓇋', 'f': '𓆑',
  'g': '𓎼', 'h': '𓉔', 'i': '𓇋', 'j': '𓆓', 'k': '𓎡', 'l': '𓃭',
  'm': '𓅓', 'n': '𓈖', 'o': '𓍯', 'p': '𓊪', 'q': '𓏘', 'r': '𓂋',
  's': '𓋴', 't': '𓏏', 'u': '𓅱', 'v': '𓆑', 'w': '𓅱', 'x': '𓎛',
  'y': '𓇋', 'z': '𓊃'
};

// Greek alphabet
const greekMap = {
  'a': 'α', 'b': 'β', 'c': 'χ', 'd': 'δ', 'e': 'ε', 'f': 'φ',
  'g': 'γ', 'h': 'η', 'i': 'ι', 'j': 'ξ', 'k': 'κ', 'l': 'λ',
  'm': 'μ', 'n': 'ν', 'o': 'ο', 'p': 'π', 'q': 'θ', 'r': 'ρ',
  's': 'σ', 't': 'τ', 'u': 'υ', 'v': 'ω', 'w': 'ω', 'x': 'ξ',
  'y': 'ψ', 'z': 'ζ'
};

// Cyrillic stylized
const cyrillicMap = {
  'a': 'а', 'b': 'б', 'c': 'с', 'd': 'д', 'e': 'е', 'f': 'ф',
  'g': 'г', 'h': 'х', 'i': 'и', 'j': 'й', 'k': 'к', 'l': 'л',
  'm': 'м', 'n': 'н', 'o': 'о', 'p': 'п', 'q': 'к', 'r': 'р',
  's': 'с', 't': 'т', 'u': 'у', 'v': 'в', 'w': 'ш', 'x': 'х',
  'y': 'ы', 'z': 'з'
};

function applyMap(text, map) {
  return text.toLowerCase().split('').map(char => {
    if (map[char]) return map[char];
    if (char.match(/[^a-z]/)) return char;
    return char;
  }).join('');
}

function reverseMap(map) {
  const reversed = {};
  for (const [key, value] of Object.entries(map)) {
    reversed[value] = key;
  }
  return reversed;
}

module.exports = {
  futhark: {
    name: 'Elder Futhark',
    description: 'Ancient Germanic runes',
    encode: (text) => applyMap(text, futharkMap),
    decode: (text) => applyMap(text, reverseMap(futharkMap)),
    preview: (text) => applyMap(text.slice(0, 10), futharkMap),
  },
  
  ogham: {
    name: 'Ogham',
    description: 'Celtic tree alphabet',
    encode: (text) => applyMap(text, oghamMap),
    decode: (text) => applyMap(text, reverseMap(oghamMap)),
    preview: (text) => applyMap(text.slice(0, 10), oghamMap),
  },
  
  hieroglyphics: {
    name: 'Hieroglyphics',
    description: 'Egyptian-style symbols',
    encode: (text) => applyMap(text, hieroglyphMap),
    decode: (text) => applyMap(text, reverseMap(hieroglyphMap)),
    preview: (text) => applyMap(text.slice(0, 10), hieroglyphMap),
  },
  
  greek: {
    name: 'Greek Letters',
    description: 'Greek alphabet substitution',
    encode: (text) => applyMap(text, greekMap),
    decode: (text) => applyMap(text, reverseMap(greekMap)),
    preview: (text) => applyMap(text.slice(0, 15), greekMap),
  },
  
  cyrillic: {
    name: 'Cyrillic Stylized',
    description: 'Cyrillic letter substitution',
    encode: (text) => applyMap(text, cyrillicMap),
    decode: (text) => applyMap(text, reverseMap(cyrillicMap)),
    preview: (text) => applyMap(text.slice(0, 15), cyrillicMap),
  },
  
  random: function() {
    const transforms = [this.futhark, this.ogham, this.hieroglyphics, this.greek, this.cyrillic];
    return transforms[Math.floor(Math.random() * transforms.length)];
  },
  
  all: function() {
    return [this.futhark, this.ogham, this.hieroglyphics, this.greek, this.cyrillic];
  }
};
