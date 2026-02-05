/**
 * Transform Index
 * 
 * Unified access to all encoding transforms.
 * 79+ transformations across 5 categories.
 */

const fantasy = require('./fantasy');
const ancient = require('./ancient');
const technical = require('./technical');
const visual = require('./visual');
const steganographic = require('./steganographic');

module.exports = {
  fantasy,
  ancient,
  technical,
  visual,
  steganographic,
  
  /**
   * Get all transforms as flat array
   */
  all: function() {
    return [
      ...fantasy.all(),
      ...ancient.all(),
      ...technical.all(),
      ...visual.all(),
      ...steganographic.all(),
    ];
  },
  
  /**
   * Get random transform from any category
   */
  random: function() {
    const all = this.all();
    return all[Math.floor(Math.random() * all.length)];
  },
  
  /**
   * Get random transforms from each enabled category
   */
  randomSet: function(config = {}) {
    const set = [];
    
    if (config.fantasy !== false) set.push(fantasy.random());
    if (config.ancient !== false) set.push(ancient.random());
    if (config.technical !== false) set.push(technical.random());
    if (config.visual !== false) set.push(visual.random());
    if (config.steganographic !== false) set.push(steganographic.random());
    
    return set;
  },
  
  /**
   * Get transforms by category name
   */
  byCategory: function(category) {
    const categories = { fantasy, ancient, technical, visual, steganographic };
    return categories[category] || null;
  },
  
  /**
   * Deterministic transform selection based on seed
   */
  seeded: function(seed, config = {}) {
    // Simple seeded random
    const random = (s) => {
      const x = Math.sin(s) * 10000;
      return x - Math.floor(x);
    };
    
    const set = [];
    let s = seed;
    
    if (config.fantasy !== false) {
      const transforms = fantasy.all();
      set.push(transforms[Math.floor(random(s++) * transforms.length)]);
    }
    if (config.ancient !== false) {
      const transforms = ancient.all();
      set.push(transforms[Math.floor(random(s++) * transforms.length)]);
    }
    if (config.technical !== false) {
      const transforms = technical.all();
      set.push(transforms[Math.floor(random(s++) * transforms.length)]);
    }
    if (config.visual !== false) {
      const transforms = visual.all();
      set.push(transforms[Math.floor(random(s++) * transforms.length)]);
    }
    if (config.steganographic !== false) {
      const transforms = steganographic.all();
      set.push(transforms[Math.floor(random(s++) * transforms.length)]);
    }
    
    return set;
  },
  
  /**
   * Count total available transforms
   */
  count: function() {
    return this.all().length;
  },
  
  /**
   * List all transform names
   */
  list: function() {
    return this.all().map(t => t.name);
  }
};
