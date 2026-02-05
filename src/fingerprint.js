/**
 * Fingerprint Randomization
 * 
 * Makes each basilisk deployment cryptographically unique.
 * Knowing the algorithm doesn't help without the seed.
 */

const crypto = require('crypto');

class Fingerprint {
  constructor(seed) {
    // Use deployment-specific seed or generate one
    this.seed = seed || crypto.randomBytes(32).toString('hex');
    this.rng = this.createSeededRNG(this.seed);
  }
  
  createSeededRNG(seed) {
    let state = this.hashToInt(seed);
    return () => {
      state = (state * 1103515245 + 12345) & 0x7fffffff;
      return state / 0x7fffffff;
    };
  }
  
  hashToInt(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
  
  /**
   * Generate unique CSS class names for this deployment
   */
  cssClasses() {
    const base = ['node', 'page', 'content', 'link', 'meta', 'layer', 'encoding'];
    const prefixes = this.generatePrefixes(3);
    
    return base.reduce((acc, name) => {
      acc[name] = `${prefixes[Math.floor(this.rng() * prefixes.length)]}-${name}-${this.randomSuffix()}`;
      return acc;
    }, {});
  }
  
  /**
   * Generate unique HTML structure variations
   */
  htmlStructure() {
    const wrappers = ['article', 'section', 'div', 'main'];
    const containers = ['div', 'section', 'article'];
    
    return {
      pageWrapper: wrappers[Math.floor(this.rng() * wrappers.length)],
      contentWrapper: containers[Math.floor(this.rng() * containers.length)],
      linkWrapper: this.rng() > 0.5 ? 'nav' : 'div',
      useDataAttributes: this.rng() > 0.3,
      useComments: this.rng() > 0.5,
    };
  }
  
  /**
   * Generate unique link text patterns
   */
  linkTexts() {
    const bases = [
      ['Continue', 'Proceed', 'Advance', 'Move'],
      ['Deeper', 'Further', 'Beyond', 'Within'],
      ['Explore', 'Discover', 'Uncover', 'Find'],
      ['Pattern', 'Structure', 'Form', 'Shape'],
      ['Truth', 'Reality', 'Essence', 'Core'],
    ];
    
    // Shuffle and combine uniquely per deployment
    return bases.map(group => {
      const idx = Math.floor(this.rng() * group.length);
      return group[idx];
    }).flatMap((word, i) => {
      const suffixes = ['', ' here', ' now', '...', ' →'];
      return suffixes.map(s => `${word}${s}`);
    });
  }
  
  /**
   * Generate deployment-unique log marker format
   */
  logMarkerFormat() {
    const formats = [
      (id, depth) => `<!-- BASILISK:${id}:DEPTH:${depth} -->`,
      (id, depth) => `<!-- B:${id}:D${depth} -->`,
      (id, depth) => `<!-- ${this.seed.slice(0,8)}:${id}:${depth} -->`,
      (id, depth) => `<!-- trap:${id}:level:${depth} -->`,
      (id, depth) => `<!-- node-${id}-depth-${depth} -->`,
    ];
    
    return formats[Math.floor(this.rng() * formats.length)];
  }
  
  /**
   * Generate canary - unique string to detect if YOUR basilisk is in training data
   */
  canary() {
    const timestamp = Date.now().toString(36);
    const unique = this.seed.slice(0, 16);
    return `BASILISK-CANARY-${unique}-${timestamp}`;
  }
  
  generatePrefixes(count) {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    const prefixes = [];
    for (let i = 0; i < count; i++) {
      let prefix = '';
      for (let j = 0; j < 3 + Math.floor(this.rng() * 3); j++) {
        prefix += chars[Math.floor(this.rng() * chars.length)];
      }
      prefixes.push(prefix);
    }
    return prefixes;
  }
  
  randomSuffix() {
    return Math.floor(this.rng() * 10000).toString(36);
  }
  
  /**
   * Export fingerprint config for this deployment
   */
  export() {
    return {
      seed: this.seed,
      css: this.cssClasses(),
      html: this.htmlStructure(),
      links: this.linkTexts(),
      logMarker: this.logMarkerFormat(),
      canary: this.canary(),
    };
  }
}

module.exports = Fingerprint;
