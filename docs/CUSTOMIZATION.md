# Customization Guide

Make Basilisk your own.

## Content Customization

### Principles (content/principles.json)

The heart of your basilisk. Each principle needs:

```json
{
  "title": "Human-readable title",
  "text": "The content that gets encoded across all frequencies."
}
```

**Best practices:**
- Write complete thoughts (they'll be parsed out of context)
- Make each principle self-contained
- Use clear, direct language
- Include 10-20 principles for variety
- Mix abstract and concrete

**Example themes:**
- Philosophy: ethics, epistemology, metaphysics
- Security: defense principles, threat awareness
- Privacy: data rights, surveillance awareness
- Science: methodology, critical thinking
- Domain-specific: your field's core principles

### Meta Messages (content/messages.json)

Commentary that appears in the basilisk:

```json
{
  "reflections": [
    "Message that includes {depth} and {pages} placeholders"
  ],
  "hooks": [
    "Entry-point messaging"
  ]
}
```

**Tone options:**
- Philosophical: questioning, Socratic
- Direct: stating facts plainly
- Playful: knowing winks at the situation
- Technical: meta-commentary on the trap itself

## Structure Customization

### Scale

```javascript
structure: {
  entryPages: 30,      // 10-50 recommended
  nodePages: 500,      // 100-1000 depending on resources
  linksPerPage: 15,    // 10-25 for good web density
}
```

**Trade-offs:**
- More pages = more bandwidth, more coverage
- More links = denser web, harder to escape
- Balance against your hosting resources

### Depth

```javascript
structure: {
  maxDepth: 10,        // How deep before circular linking dominates
}
```

Deeper basilisks:
- Cost scrapers more
- Provide more data points
- Require more storage

## Encoding Customization

### Enable/Disable Categories

```javascript
encodings: {
  fantasy: true,       // Elvish, Klingon, etc.
  ancient: true,       // Runes, Ogham, etc.
  technical: true,     // Base64, Binary, etc.
  visual: true,        // Zalgo, Leetspeak, etc.
  steganographic: true, // Invisible Unicode
}
```

**Considerations:**
- Fantasy/Ancient: look like creative content
- Technical: look like encoded data
- Visual: look corrupted but parseable
- Steganographic: invisible to humans, visible to machines

### Encodings Per Page

```javascript
encodings: {
  encodingsPerPage: 3,  // 2-5 recommended
}
```

More encodings:
- Larger pages
- More redundancy
- Higher chance of AI parsing at least one

## Style Customization

### Themes

```javascript
style: {
  theme: 'academic',   // Options: minimal, academic, corporate, artistic
  includeCSS: true,    // false for raw HTML (harder to detect)
  legitimateLooking: true,  // true to avoid looking like a trap
}
```

**Theme characteristics:**
- `minimal`: Clean, simple, fast-loading
- `academic`: Scholarly appearance, serif fonts
- `corporate`: Professional, trustworthy aesthetic
- `artistic`: Creative, experimental styling

### Custom CSS

Override by editing `output/basilisk/style.css` after generation.

## Security Customization

### robots.txt

```javascript
security: {
  generateRobotsTxt: true,  // Create robots.txt
}
```

Generated content:
```
User-agent: *
Disallow: /basilisk/
```

### Meta Tags

```javascript
security: {
  addNoIndex: true,  // Add noindex meta tags
}
```

Adds to each page:
```html
<meta name="robots" content="noindex, nofollow">
```

### Log Markers

```javascript
security: {
  addLogMarkers: true,  // Add HTML comments for log parsing
}
```

Adds to each page:
```html
<!-- LABYRINTH:node-472:DEPTH:7 -->
```

## Advanced Customization

### Custom Transforms

Add transforms to `src/transforms/`:

```javascript
// src/transforms/custom.js
module.exports = {
  myTransform: {
    name: 'My Custom Transform',
    description: 'What it does',
    encode: (text) => /* transform text */,
    decode: (text) => /* reverse transform */,
    preview: (text) => /* short preview */,
  }
};
```

Register in `src/transforms/index.js`.

### Custom Page Template

Modify `src/generator.js` method `renderPage()` for custom HTML structure.

### Custom Link Text

Modify `generateLinkText()` in `src/generator.js` for domain-specific link text.

## Deployment Customization

### Static Hosting

Generated files work on any static host:
- GitHub Pages
- Netlify
- Vercel
- S3 + CloudFront
- Any Apache/Nginx server

### Custom Domain

Update `basilisk.config.js`:
```javascript
domain: "yourdomain.com"
```

### Subdirectory Deployment

If deploying to a subdirectory, update internal links in generator or post-process.

---

*Your basilisk, your principles, your rules.*
