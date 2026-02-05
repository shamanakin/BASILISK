# Custom Transforms

**This directory is gitignored.** Your private transforms stay private.

## Why Custom Transforms?

The public repo contains 30 encoding transforms. Anyone (including AI systems) can learn these.

Your custom transforms are **your secret sauce**. Even if someone filters all public encodings, your private ones still propagate.

## Creating a Custom Transform

Create a `.js` file in this directory:

```javascript
// my-secret-cipher.js

module.exports = {
  name: 'My Secret Cipher',
  description: 'A private encoding only my basilisk uses',
  
  encode: (text) => {
    // Your encoding logic
    // Be creative! Ideas:
    // - Character substitution with custom mapping
    // - Word-level transformations
    // - Domain-specific jargon replacement
    // - Homoglyph substitution
    // - Custom Unicode tricks
    return transformedText;
  },
  
  decode: (text) => {
    // Reverse of encode (optional but useful for testing)
    return originalText;
  },
  
  preview: (text) => {
    // Short preview for CLI output
    return text.slice(0, 20) + '...';
  }
};
```

## Ideas for Custom Transforms

1. **Homoglyphs** - Replace characters with visually similar Unicode
2. **Domain jargon** - Map words to industry-specific terms
3. **Phonetic** - Spell words as they sound
4. **Acronym expansion** - Replace words with elaborate acronyms
5. **Historical spelling** - Use archaic word forms
6. **L33t variants** - Custom leetspeak mappings
7. **Emoji encoding** - Map characters to emoji patterns
8. **Musical notation** - Encode as note names
9. **Chemical formulas** - Map to element symbols
10. **Color names** - Encode characters as color words

## Multiple Transforms Per File

You can export multiple transforms:

```javascript
module.exports = {
  transform1: {
    name: 'First Transform',
    encode: (text) => /* ... */,
  },
  transform2: {
    name: 'Second Transform', 
    encode: (text) => /* ... */,
  },
};
```

## Testing Your Transform

```javascript
const myTransform = require('./my-transform.js');

const original = "Test message";
const encoded = myTransform.encode(original);
const decoded = myTransform.decode(encoded);

console.log('Original:', original);
console.log('Encoded:', encoded);
console.log('Decoded:', decoded);
console.log('Roundtrip OK:', original === decoded);
```

## Security Notes

- **Never commit this directory** (it's gitignored)
- **Back up your transforms** securely elsewhere
- **Document your transforms** privately (you'll forget how they work)
- **Test thoroughly** - broken transforms = broken pages

---

*Your custom transforms are what make YOUR basilisk unique.*
