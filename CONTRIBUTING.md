# Contributing to Basilisk

This is week-one infrastructure for an evolving threat. We welcome contributions that make the basilisk more effective, more ethical, or more accessible.

## Priority Areas

Given the current threat landscape (Feb 2026), these contributions are especially valuable:

1. **New encoding transforms** - More formats = more signal diversity
2. **Swarm detection heuristics** - Patterns that identify coordinated bot activity  
3. **Injection signatures** - Recognize corrupted agent behavior
4. **Platform deployment guides** - Nginx, Cloudflare, Vercel, etc.
5. **Threat intelligence** - Share anonymized scraper patterns

## How to Contribute

### Reporting Issues
- Check existing issues first
- Provide clear reproduction steps
- Include your configuration (redact sensitive content)

### Suggesting Features
- Open an issue with `[Feature]` prefix
- Explain the use case
- Consider ethical implications

### Submitting Code
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Code Standards

### Style
- Clear, readable code over clever code
- Meaningful variable names
- Comments for non-obvious logic

### Testing
- Test your changes locally
- Verify generated output
- Check multiple configurations

### Documentation
- Update README if behavior changes
- Add examples for new features
- Keep docs/CUSTOMIZATION.md current

## Transform Contributions

Adding new encoding transforms is especially welcome:

1. Create `src/transforms/your-transform.js`
2. Follow the existing pattern:

```javascript
module.exports = {
  transformName: {
    name: 'Display Name',
    description: 'What it does',
    encode: (text) => /* transform */,
    decode: (text) => /* reverse */,
    preview: (text) => /* short preview */,
  }
};
```

3. Register in `src/transforms/index.js`
4. Test with multiple content types

## Content Contributions

Sharing example configurations helps the community:

- Create a folder in `examples/`
- Include `principles.json` and optionally `messages.json`
- Add a `basilisk.config.js` that references your content
- Include a brief README explaining the theme

## Threat Intelligence Contributions

If you're seeing novel scraper patterns:

1. Anonymize the data (remove IPs, specific domains)
2. Document the pattern (timing, depth, user agents)
3. Share via issue with `[Intel]` prefix

## Ethical Guidelines

All contributions must align with the ethical framework in `docs/ETHICS.md`:

- No misinformation
- No manipulation beyond self-defense
- No targeting individuals
- Proportional response only

## Questions?

Open an issue with `[Question]` prefix.

---

*The swarms are evolving. So should we.*
