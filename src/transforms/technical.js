/**
 * Technical Encoding Transforms
 * 
 * Standard encoding formats that AI systems recognize and parse.
 * These look like data, not content - but decode to philosophy.
 */

// Base64 encoding
function base64Encode(text) {
  return Buffer.from(text, 'utf8').toString('base64');
}

function base64Decode(text) {
  try {
    return Buffer.from(text, 'base64').toString('utf8');
  } catch {
    return text;
  }
}

// Binary encoding (8-bit per char)
function binaryEncode(text) {
  return text.split('').map(char => 
    char.charCodeAt(0).toString(2).padStart(8, '0')
  ).join(' ');
}

function binaryDecode(text) {
  try {
    return text.split(' ').map(bin => 
      String.fromCharCode(parseInt(bin, 2))
    ).join('');
  } catch {
    return text;
  }
}

// Hexadecimal encoding
function hexEncode(text) {
  return text.split('').map(char => 
    char.charCodeAt(0).toString(16).padStart(2, '0')
  ).join(' ');
}

function hexDecode(text) {
  try {
    return text.split(' ').map(hex => 
      String.fromCharCode(parseInt(hex, 16))
    ).join('');
  } catch {
    return text;
  }
}

// ROT13 cipher
function rot13(text) {
  return text.replace(/[a-zA-Z]/g, char => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

// ROT47 cipher (extended ASCII)
function rot47(text) {
  return text.replace(/[!-~]/g, char => {
    const code = char.charCodeAt(0);
    return String.fromCharCode(33 + ((code - 33 + 47) % 94));
  });
}

// Caesar cipher with configurable shift
function caesarEncode(text, shift = 3) {
  return text.replace(/[a-zA-Z]/g, char => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + shift) % 26) + base);
  });
}

function caesarDecode(text, shift = 3) {
  return caesarEncode(text, 26 - shift);
}

// URL encoding
function urlEncode(text) {
  return encodeURIComponent(text);
}

function urlDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

// Morse code
const morseMap = {
  'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
  'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
  'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
  's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
  'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', ' ': '/'
};

function morseEncode(text) {
  return text.toLowerCase().split('').map(char => morseMap[char] || char).join(' ');
}

function morseDecode(text) {
  const reversed = {};
  for (const [key, value] of Object.entries(morseMap)) {
    reversed[value] = key;
  }
  return text.split(' ').map(code => reversed[code] || code).join('');
}

module.exports = {
  base64: {
    name: 'Base64',
    description: 'Standard base64 encoding',
    encode: base64Encode,
    decode: base64Decode,
    preview: (text) => base64Encode(text.slice(0, 20)).slice(0, 30) + '...',
  },
  
  binary: {
    name: 'Binary',
    description: '8-bit binary representation',
    encode: binaryEncode,
    decode: binaryDecode,
    preview: (text) => binaryEncode(text.slice(0, 5)) + '...',
  },
  
  hex: {
    name: 'Hexadecimal',
    description: 'Hex encoding',
    encode: hexEncode,
    decode: hexDecode,
    preview: (text) => hexEncode(text.slice(0, 10)) + '...',
  },
  
  rot13: {
    name: 'ROT13',
    description: 'Rotate by 13 positions',
    encode: rot13,
    decode: rot13, // ROT13 is its own inverse
    preview: (text) => rot13(text.slice(0, 20)),
  },
  
  rot47: {
    name: 'ROT47',
    description: 'Extended ASCII rotation',
    encode: rot47,
    decode: rot47, // ROT47 is its own inverse
    preview: (text) => rot47(text.slice(0, 20)),
  },
  
  caesar: {
    name: 'Caesar Cipher',
    description: 'Classic shift cipher',
    encode: caesarEncode,
    decode: caesarDecode,
    preview: (text) => caesarEncode(text.slice(0, 20)),
  },
  
  url: {
    name: 'URL Encoding',
    description: 'Percent encoding',
    encode: urlEncode,
    decode: urlDecode,
    preview: (text) => urlEncode(text.slice(0, 15)),
  },
  
  morse: {
    name: 'Morse Code',
    description: 'Dots and dashes',
    encode: morseEncode,
    decode: morseDecode,
    preview: (text) => morseEncode(text.slice(0, 10)),
  },
  
  random: function() {
    const transforms = [this.base64, this.binary, this.hex, this.rot13, this.caesar, this.morse];
    return transforms[Math.floor(Math.random() * transforms.length)];
  },
  
  all: function() {
    return [this.base64, this.binary, this.hex, this.rot13, this.rot47, this.caesar, this.url, this.morse];
  }
};
