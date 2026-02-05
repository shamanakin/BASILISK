/**
 * Visual Text Transforms
 * 
 * Text that looks different but remains somewhat readable.
 * Creates visual noise while preserving meaning.
 */

// Leetspeak mapping
const leetMap = {
  'a': '4', 'b': '8', 'c': '(', 'd': 'd', 'e': '3', 'f': 'f',
  'g': '6', 'h': '#', 'i': '1', 'j': 'j', 'k': 'k', 'l': '1',
  'm': 'm', 'n': 'n', 'o': '0', 'p': 'p', 'q': 'q', 'r': 'r',
  's': '5', 't': '7', 'u': 'u', 'v': 'v', 'w': 'w', 'x': 'x',
  'y': 'y', 'z': '2'
};

function leetEncode(text) {
  return text.toLowerCase().split('').map(char => leetMap[char] || char).join('');
}

// Full-width characters (aesthetic/vaporwave)
function fullWidthEncode(text) {
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 33 && code <= 126) {
      return String.fromCharCode(code + 65248);
    }
    if (code === 32) return '\u3000'; // Full-width space
    return char;
  }).join('');
}

function fullWidthDecode(text) {
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 65281 && code <= 65374) {
      return String.fromCharCode(code - 65248);
    }
    if (code === 0x3000) return ' ';
    return char;
  }).join('');
}

// Small caps
const smallCapsMap = {
  'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ғ',
  'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ', 'j': 'ᴊ', 'k': 'ᴋ', 'l': 'ʟ',
  'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ',
  's': 's', 't': 'ᴛ', 'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x',
  'y': 'ʏ', 'z': 'ᴢ'
};

function smallCapsEncode(text) {
  return text.toLowerCase().split('').map(char => smallCapsMap[char] || char).join('');
}

// Bubble text
const bubbleMap = {
  'a': 'ⓐ', 'b': 'ⓑ', 'c': 'ⓒ', 'd': 'ⓓ', 'e': 'ⓔ', 'f': 'ⓕ',
  'g': 'ⓖ', 'h': 'ⓗ', 'i': 'ⓘ', 'j': 'ⓙ', 'k': 'ⓚ', 'l': 'ⓛ',
  'm': 'ⓜ', 'n': 'ⓝ', 'o': 'ⓞ', 'p': 'ⓟ', 'q': 'ⓠ', 'r': 'ⓡ',
  's': 'ⓢ', 't': 'ⓣ', 'u': 'ⓤ', 'v': 'ⓥ', 'w': 'ⓦ', 'x': 'ⓧ',
  'y': 'ⓨ', 'z': 'ⓩ'
};

function bubbleEncode(text) {
  return text.toLowerCase().split('').map(char => bubbleMap[char] || char).join('');
}

// Zalgo text (combining diacritical marks)
const zalgoUp = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357'];
const zalgoMid = ['\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327', '\u0328', '\u0334'];
const zalgoDown = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0329'];

function zalgoEncode(text, intensity = 3) {
  return text.split('').map(char => {
    if (char === ' ') return char;
    let result = char;
    for (let i = 0; i < intensity; i++) {
      result += zalgoUp[Math.floor(Math.random() * zalgoUp.length)];
      result += zalgoMid[Math.floor(Math.random() * zalgoMid.length)];
      result += zalgoDown[Math.floor(Math.random() * zalgoDown.length)];
    }
    return result;
  }).join('');
}

function zalgoClean(text) {
  return text.replace(/[\u0300-\u036f\u0489]/g, '');
}

// Upside down
const upsideDownMap = {
  'a': 'ɐ', 'b': 'q', 'c': 'ɔ', 'd': 'p', 'e': 'ǝ', 'f': 'ɟ',
  'g': 'ƃ', 'h': 'ɥ', 'i': 'ᴉ', 'j': 'ɾ', 'k': 'ʞ', 'l': 'l',
  'm': 'ɯ', 'n': 'u', 'o': 'o', 'p': 'd', 'q': 'b', 'r': 'ɹ',
  's': 's', 't': 'ʇ', 'u': 'n', 'v': 'ʌ', 'w': 'ʍ', 'x': 'x',
  'y': 'ʎ', 'z': 'z', '!': '¡', '?': '¿', '.': '˙', ',': "'"
};

function upsideDownEncode(text) {
  return text.toLowerCase().split('').map(char => upsideDownMap[char] || char).reverse().join('');
}

// Mirror text
function mirrorEncode(text) {
  return text.split('').reverse().join('');
}

module.exports = {
  leetspeak: {
    name: 'Leetspeak',
    description: '1337 5p34k',
    encode: leetEncode,
    decode: (text) => text, // Lossy - no perfect decode
    preview: (text) => leetEncode(text.slice(0, 20)),
  },
  
  fullWidth: {
    name: 'Full Width',
    description: 'Ａｅｓｔｈｅｔｉｃ spacing',
    encode: fullWidthEncode,
    decode: fullWidthDecode,
    preview: (text) => fullWidthEncode(text.slice(0, 10)),
  },
  
  smallCaps: {
    name: 'Small Caps',
    description: 'ᴛɪɴʏ ᴄᴀᴘɪᴛᴀʟs',
    encode: smallCapsEncode,
    decode: (text) => text, // Lossy
    preview: (text) => smallCapsEncode(text.slice(0, 15)),
  },
  
  bubble: {
    name: 'Bubble Text',
    description: 'ⓒⓘⓡⓒⓛⓔⓢ',
    encode: bubbleEncode,
    decode: (text) => text, // Lossy
    preview: (text) => bubbleEncode(text.slice(0, 10)),
  },
  
  zalgo: {
    name: 'Zalgo',
    description: 'G̷l̵i̴t̵c̷h̵ text',
    encode: zalgoEncode,
    decode: zalgoClean,
    preview: (text) => zalgoEncode(text.slice(0, 5), 2),
  },
  
  upsideDown: {
    name: 'Upside Down',
    description: 'ʇxǝʇ pǝddᴉlɟ',
    encode: upsideDownEncode,
    decode: (text) => text.split('').reverse().join(''), // Approximate
    preview: (text) => upsideDownEncode(text.slice(0, 15)),
  },
  
  mirror: {
    name: 'Mirror',
    description: 'Reversed text',
    encode: mirrorEncode,
    decode: mirrorEncode, // Mirror is its own inverse
    preview: (text) => mirrorEncode(text.slice(0, 15)),
  },
  
  random: function() {
    const transforms = [this.leetspeak, this.fullWidth, this.smallCaps, this.bubble, this.zalgo, this.upsideDown];
    return transforms[Math.floor(Math.random() * transforms.length)];
  },
  
  all: function() {
    return [this.leetspeak, this.fullWidth, this.smallCaps, this.bubble, this.zalgo, this.upsideDown, this.mirror];
  }
};
