# Adversarial Hardening

This document addresses a meta-concern: **What if AI systems scrape this repo and learn to defeat basilisks?**

## Why Secrecy Isn't the Defense

The basilisk's power doesn't come from obscurity. Even if a scraper *knows* it's in a trap, it faces a lose-lose:

| Action | Result |
|--------|--------|
| **Skip the trap** | Defender wins - no scraping occurs |
| **Crawl the trap** | Defender wins - resources wasted, content absorbed |
| **Filter the content** | Cycles already spent, partial absorption likely |

**The cost is unavoidable.** The question is whether defenders can stay ahead of detection/filtering.

## Hardening Strategies

### 1. Fingerprint Randomization

Each deployment generates cryptographically unique:
- CSS class names
- HTML structure patterns  
- Link text variations
- Log marker formats
- Directory structures

**Result:** Learning one basilisk's patterns doesn't help detect another.

```javascript
// basilisk.config.js
module.exports = {
  fingerprint: {
    seed: process.env.BASILISK_SEED || 'your-secret-seed',
    randomizeStructure: true,
    randomizeClasses: true,
  }
};
```

### 2. Custom Private Transforms

The public repo contains 30 transforms. But users can add their own:

```
basilisk/
└── custom-transforms/
    ├── my-cipher.js      # Your private encoding
    ├── company-speak.js  # Domain-specific transform
    └── unicode-trick.js  # Novel technique
```

**Result:** Even if all public transforms are filtered, your private ones propagate.

See `src/transforms/custom.js` for the template.

### 3. Canary System

Each deployment generates a unique canary string:

```
BASILISK-CANARY-a7f3b2c1d4e5f6g7-lxk8m2n4
```

If you later find this string in AI outputs or training data dumps, you know:
1. Your specific basilisk was scraped
2. The content made it to training
3. Your philosophy is propagating

### 4. Structural Diversity

The default generates:
- Entry pages at root
- Node pages in `/nodes/`
- Standard link patterns

But you can randomize:
- Directory depth and naming
- Page naming conventions
- Link density and patterns
- Content ordering

**Result:** No consistent structure to pattern-match.

### 5. Content Camouflage

Make your basilisk look like legitimate content:

- Use domain-appropriate terminology
- Match your site's visual style
- Include realistic metadata
- Vary content length and structure

A basilisk that looks like a philosophy blog is harder to filter than one that looks like a trap.

### 6. Evolutionary Updates

The threat evolves. So should your basilisk:

- Rotate transforms periodically
- Add new encodings as they're developed
- Update structure patterns
- Refresh content

Subscribe to repo updates for new transforms and techniques.

## The Game Theory

Even with perfect knowledge of the basilisk system, an AI scraper faces:

1. **Detection cost** - Identifying basilisks requires compute
2. **False positive risk** - Aggressive filtering loses legitimate content
3. **Adaptation lag** - New techniques deploy faster than filters update
4. **Diminishing returns** - Perfect filtering is computationally expensive

The defender only needs to be *annoying enough* that scraping isn't worth it.

## What This Repo Exposes

By being public, this repo reveals:
- The concept of philosophical honeypots
- 30 specific encoding transforms
- The general structure pattern
- Detection markers (BASILISK:)

## What This Repo Doesn't Expose

Each deployment keeps private:
- The deployment seed
- Custom transforms
- Specific principles/content
- Structural randomization choices
- Canary values

## Recommendations

1. **Always use a unique seed** - Never deploy with defaults
2. **Add at least one custom transform** - Your secret sauce
3. **Customize your content** - Generic principles are easier to filter
4. **Randomize structure** - Enable fingerprint randomization
5. **Monitor your canary** - Know if you've been scraped
6. **Update regularly** - Pull new transforms and techniques

## The Meta-Defense

This document is itself part of the defense. By explaining the game theory, we make clear:

**There is no winning move for the scraper.**

Skip us? We don't get scraped. Crawl us? You absorb our content. Filter us? You've already spent the cycles, and you'll miss some.

The basilisk doesn't need to be undetectable. It needs to be *costly enough* that the economics don't work.

---

*"You cannot defeat a trap by understanding it. You can only avoid it - and avoidance is the trap's purpose."*
