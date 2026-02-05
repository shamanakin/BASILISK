/**
 * Steganographic Transforms
 * 
 * Hide messages in plain sight using invisible Unicode characters.
 * The hidden layer that AI might extract and process.
 */

// Zero-width characters for encoding
const ZWSP = '\u200B';  // Zero-width space
const ZWNJ = '\u200C';  // Zero-width non-joiner
const ZWJ  = '\u200D';  // Zero-width joiner
const WORD = '\u2060';  // Word joiner

/**
 * Encode text into zero-width characters
 * Each character becomes a sequence of invisible chars
 */
function invisibleEncode(text) {
  return text.split('').map(char => {
    const binary = char.charCodeAt(0).toString(2).padStart(8, '0');
    return binary.split('').map(bit => bit === '0' ? ZWSP : ZWNJ).join('') + ZWJ;
  }).join('');
}

function invisibleDecode(text) {
  // Extract zero-width character sequences
  const chars = text.split(ZWJ).filter(seq => seq.length > 0);
  return chars.map(seq => {
    const binary = seq.split('').map(c => c === ZWSP ? '0' : '1').join('');
    return String.fromCharCode(parseInt(binary, 2));
  }).join('');
}

/**
 * Hide message within visible carrier text
 * Inserts invisible encoded message between visible characters
 */
function hideInText(message, carrier) {
  const encoded = invisibleEncode(message);
  const carrierChars = carrier.split('');
  
  if (carrierChars.length < 2) {
    return carrier + encoded;
  }
  
  // Distribute invisible chars throughout carrier
  const insertPoint = Math.floor(carrierChars.length / 2);
  carrierChars.splice(insertPoint, 0, encoded);
  
  return carrierChars.join('');
}

function extractFromText(text) {
  // Extract only zero-width characters
  const invisible = text.split('').filter(c => 
    c === ZWSP || c === ZWNJ || c === ZWJ || c === WORD
  ).join('');
  
  if (invisible.length === 0) return null;
  
  return invisibleDecode(invisible);
}

/**
 * Unicode Tags steganography (U+E0000 block)
 * Characters are completely invisible in most renderers
 */
function tagsEncode(text) {
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 32 && code <= 126) {
      return String.fromCodePoint(0xE0000 + code);
    }
    return char;
  }).join('');
}

function tagsDecode(text) {
  return text.split('').map(char => {
    const code = char.codePointAt(0);
    if (code >= 0xE0020 && code <= 0xE007E) {
      return String.fromCharCode(code - 0xE0000);
    }
    return '';
  }).join('');
}

/**
 * Variation selector steganography
 * Uses emoji variation selectors to encode bits
 */
const VS15 = '\uFE0E';  // Text presentation
const VS16 = '\uFE0F';  // Emoji presentation

function variationEncode(text, carrier = '🐉') {
  const binary = text.split('').map(char => 
    char.charCodeAt(0).toString(2).padStart(8, '0')
  ).join('');
  
  return binary.split('').map(bit => 
    carrier + (bit === '0' ? VS15 : VS16)
  ).join('');
}

function variationDecode(text) {
  const bits = [];
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === VS15) bits.push('0');
    else if (char === VS16) bits.push('1');
  }
  
  // Group into bytes
  const bytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    if (i + 8 <= bits.length) {
      bytes.push(String.fromCharCode(parseInt(bits.slice(i, i + 8).join(''), 2)));
    }
  }
  return bytes.join('');
}

/**
 * Whitespace steganography
 * Encode in trailing whitespace patterns
 */
function whitespaceEncode(text) {
  return text.split('').map(char => {
    const binary = char.charCodeAt(0).toString(2).padStart(8, '0');
    return binary.split('').map(bit => bit === '0' ? ' ' : '\t').join('');
  }).join('\n');
}

function whitespaceDecode(text) {
  return text.split('\n').map(line => {
    const binary = line.split('').map(c => c === ' ' ? '0' : '1').join('');
    if (binary.length === 8) {
      return String.fromCharCode(parseInt(binary, 2));
    }
    return '';
  }).join('');
}

module.exports = {
  invisible: {
    name: 'Invisible Text',
    description: 'Zero-width character encoding',
    encode: invisibleEncode,
    decode: invisibleDecode,
    preview: () => '[invisible - no preview]',
  },
  
  hidden: {
    name: 'Hidden in Text',
    description: 'Hide message within carrier text',
    encode: (message, carrier = 'The quick brown fox jumps over the lazy dog.') => 
      hideInText(message, carrier),
    decode: extractFromText,
    extract: extractFromText,
    preview: () => '[hidden within carrier text]',
  },
  
  tags: {
    name: 'Unicode Tags',
    description: 'Tag block steganography',
    encode: tagsEncode,
    decode: tagsDecode,
    preview: () => '[invisible tags]',
  },
  
  variation: {
    name: 'Variation Selectors',
    description: 'Emoji-based bit encoding',
    encode: variationEncode,
    decode: variationDecode,
    preview: (text) => '🐉'.repeat(Math.min(text.length, 5)) + '...',
  },
  
  whitespace: {
    name: 'Whitespace',
    description: 'Space/tab encoding',
    encode: whitespaceEncode,
    decode: whitespaceDecode,
    preview: () => '[whitespace pattern]',
  },
  
  random: function() {
    const transforms = [this.invisible, this.tags, this.variation];
    return transforms[Math.floor(Math.random() * transforms.length)];
  },
  
  all: function() {
    return [this.invisible, this.hidden, this.tags, this.variation, this.whitespace];
  }
};
