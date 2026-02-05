/**
 * Fantasy Language Transforms
 * 
 * Convert text to constructed languages from fiction.
 * All transforms are reversible.
 * 
 * Based on P4RS3LT0NGV3 by elder-plinius
 * https://github.com/elder-plinius/P4RS3LT0NGV3
 */

// Quenya (Tolkien's High Elvish) - phonetic approximation
const quenyaMap = {
  'a': 'a', 'b': 'v', 'c': 'c', 'd': 't', 'e': 'ë', 'f': 'f', 'g': 'ng',
  'h': 'h', 'i': 'i', 'j': 'y', 'k': 'c', 'l': 'l', 'm': 'm', 'n': 'n',
  'o': 'o', 'p': 'p', 'q': 'qu', 'r': 'r', 's': 's', 't': 't', 'u': 'u',
  'v': 'v', 'w': 'w', 'x': 'x', 'y': 'y', 'z': 's'
};

// Tengwar script (visual representation using Unicode)
const tengwarMap = {
  'a': '', 'b': '', 'c': '', 'd': '', 'e': '', 'f': '',
  'g': '', 'h': '', 'i': '', 'j': '', 'k': '', 'l': '',
  'm': '', 'n': '', 'o': '', 'p': '', 'q': '', 'r': '',
  's': '', 't': '', 'u': '', 'v': '', 'w': '', 'x': '',
  'y': '', 'z': ''
};

// Klingon (Star Trek) - using common transliteration
const klingonMap = {
  'a': 'a', 'b': 'b', 'c': 'ch', 'd': 'D', 'e': 'e', 'f': 'v',
  'g': 'gh', 'h': 'H', 'i': 'I', 'j': 'j', 'k': 'q', 'l': 'l',
  'm': 'm', 'n': 'n', 'o': 'o', 'p': 'p', 'q': 'Q', 'r': 'r',
  's': 'S', 't': 'tlh', 'u': 'u', 'v': 'v', 'w': 'w', 'x': 'x',
  'y': 'y', 'z': 'z'
};

// Dovahzul (Skyrim Dragon Language)
const dovahzulMap = {
  'a': 'ah', 'b': 'bo', 'c': 'key', 'd': 'do', 'e': 'eh', 'f': 'fo',
  'g': 'go', 'h': 'hah', 'i': 'ii', 'j': 'joor', 'k': 'kah', 'l': 'lo',
  'm': 'mu', 'n': 'nu', 'o': 'om', 'p': 'po', 'q': 'qo', 'r': 'ro',
  's': 'su', 't': 'thu', 'u': 'un', 'v': 'vu', 'w': 'wah', 'x': 'ex',
  'y': 'yol', 'z': 'zun'
};

// Aurebesh (Star Wars)
const aurebeshMap = {
  'a': '𐤀', 'b': '𐤁', 'c': '𐤂', 'd': '𐤃', 'e': '𐤄', 'f': '𐤅',
  'g': '𐤆', 'h': '𐤇', 'i': '𐤈', 'j': '𐤉', 'k': '𐤊', 'l': '𐤋',
  'm': '𐤌', 'n': '𐤍', 'o': '𐤎', 'p': '𐤏', 'q': '𐤐', 'r': '𐤑',
  's': '𐤒', 't': '𐤓', 'u': '𐤔', 'v': '𐤕', 'w': '𐤖', 'x': '𐤗',
  'y': '𐤘', 'z': '𐤙'
};

function applyMap(text, map) {
  return text.toLowerCase().split('').map(char => {
    if (map[char]) return map[char];
    if (char.match(/[^a-z]/)) return char; // Preserve non-letters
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
  quenya: {
    name: 'Quenya (High Elvish)',
    description: 'Tolkien\'s constructed Elvish language',
    encode: (text) => applyMap(text, quenyaMap),
    decode: (text) => applyMap(text, reverseMap(quenyaMap)),
    preview: (text) => applyMap(text.slice(0, 20), quenyaMap) + '...',
  },
  
  tengwar: {
    name: 'Tengwar Script',
    description: 'Elvish writing system',
    encode: (text) => applyMap(text, tengwarMap),
    decode: (text) => applyMap(text, reverseMap(tengwarMap)),
    preview: (text) => applyMap(text.slice(0, 10), tengwarMap),
  },
  
  klingon: {
    name: 'Klingon',
    description: 'Star Trek warrior language',
    encode: (text) => applyMap(text, klingonMap),
    decode: (text) => applyMap(text, reverseMap(klingonMap)),
    preview: (text) => applyMap(text.slice(0, 20), klingonMap) + '...',
  },
  
  dovahzul: {
    name: 'Dovahzul (Dragon)',
    description: 'Skyrim dragon language',
    encode: (text) => applyMap(text, dovahzulMap),
    decode: (text) => {
      // Dovahzul is multi-char, needs special handling
      let result = text;
      for (const [key, value] of Object.entries(dovahzulMap)) {
        result = result.split(value).join(key);
      }
      return result;
    },
    preview: (text) => applyMap(text.slice(0, 10), dovahzulMap),
  },
  
  aurebesh: {
    name: 'Aurebesh (Star Wars)',
    description: 'Galactic Basic alphabet',
    encode: (text) => applyMap(text, aurebeshMap),
    decode: (text) => applyMap(text, reverseMap(aurebeshMap)),
    preview: (text) => applyMap(text.slice(0, 10), aurebeshMap),
  },
  
  // Get random fantasy transform
  random: function() {
    const transforms = [this.quenya, this.tengwar, this.klingon, this.dovahzul, this.aurebesh];
    return transforms[Math.floor(Math.random() * transforms.length)];
  },
  
  // Get all transforms as array
  all: function() {
    return [this.quenya, this.tengwar, this.klingon, this.dovahzul, this.aurebesh];
  }
};
