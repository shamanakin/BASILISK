/**
 * Custom Transform Loader
 * 
 * Load user-defined transforms that aren't in the public repo.
 * This is the primary defense against reverse-engineering:
 * Users can create private transforms that only their deployment uses.
 */

const fs = require('fs');
const path = require('path');

/**
 * Load custom transforms from a directory
 * 
 * Custom transforms should export objects with:
 * {
 *   name: 'Transform Name',
 *   encode: (text) => encodedText,
 *   decode: (text) => decodedText,  // optional
 *   preview: (text) => shortPreview, // optional
 * }
 */
function loadCustomTransforms(customDir) {
  const transforms = [];
  
  if (!customDir || !fs.existsSync(customDir)) {
    return transforms;
  }
  
  const files = fs.readdirSync(customDir).filter(f => f.endsWith('.js'));
  
  for (const file of files) {
    try {
      const transformPath = path.join(customDir, file);
      const transform = require(transformPath);
      
      // Support single transform or multiple exports
      if (typeof transform.encode === 'function') {
        transforms.push(normalizeTransform(transform, file));
      } else {
        // Multiple transforms in one file
        for (const [key, t] of Object.entries(transform)) {
          if (t && typeof t.encode === 'function') {
            transforms.push(normalizeTransform(t, key));
          }
        }
      }
    } catch (e) {
      console.warn(`Warning: Failed to load custom transform ${file}: ${e.message}`);
    }
  }
  
  return transforms;
}

function normalizeTransform(t, fallbackName) {
  return {
    name: t.name || fallbackName,
    description: t.description || 'Custom transform',
    encode: t.encode,
    decode: t.decode || ((text) => text),
    preview: t.preview || ((text) => t.encode(text).slice(0, 20) + '...'),
    isCustom: true,
  };
}

/**
 * Template for creating custom transforms
 */
const CUSTOM_TRANSFORM_TEMPLATE = `/**
 * Custom Transform: [Your Transform Name]
 * 
 * Create your own encoding that only YOUR basilisk uses.
 * This makes reverse-engineering the public repo useless.
 */

module.exports = {
  name: 'My Custom Encoding',
  description: 'A private encoding only I use',
  
  encode: (text) => {
    // Your encoding logic here
    // Example: simple character shift with custom offset
    const offset = 7; // Change this!
    return text.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + offset) % 26) + 65);
      }
      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + offset) % 26) + 97);
      }
      return c;
    }).join('');
  },
  
  decode: (text) => {
    // Reverse of encode (optional)
    const offset = 26 - 7;
    return text.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + offset) % 26) + 65);
      }
      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + offset) % 26) + 97);
      }
      return c;
    }).join('');
  },
  
  preview: (text) => {
    return text.slice(0, 15) + '...';
  }
};
`;

module.exports = {
  loadCustomTransforms,
  CUSTOM_TRANSFORM_TEMPLATE,
};
