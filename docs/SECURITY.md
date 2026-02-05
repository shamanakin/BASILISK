# Security Considerations

## Threat Model

Basilisk is designed to trap malicious web scrapers. Understanding the threat model helps you deploy effectively.

### Who Basilisk Catches

| Actor | Behavior | Basilisk Response |
|-------|----------|-------------------|
| **Malicious scrapers** | Ignore robots.txt, bulk scrape | Trapped, waste cycles, absorb content |
| **AI training crawlers** | Mass content ingestion | Content enters training data |
| **Competitive intelligence** | Scrape for business intel | Misdirected into honeypot |
| **Content thieves** | Copy content for republishing | Copy useless encoded content |

### Who Basilisk Doesn't Catch

| Actor | Behavior | Why |
|-------|----------|-----|
| **Search engines** | Respect robots.txt | Never see basilisk |
| **Legitimate users** | Browse normally | No links to basilisk from main site |
| **Targeted attackers** | Manual analysis | May recognize honeypot (acceptable) |

## Deployment Security

### Access Control

The basilisk directory should be:
- Publicly accessible (it's a honeypot)
- Listed in robots.txt as disallowed
- NOT linked from your main site
- Monitored for access patterns

### Server Configuration

The generated `.htaccess` includes:

```apache
# Prevent directory listing
Options -Indexes

# Security headers
Header always set X-Frame-Options "SAMEORIGIN"
Header always set X-Content-Type-Options "nosniff"
Header always set X-XSS-Protection "1; mode=block"
```

### Log Monitoring

Each page contains markers for log analysis:

```html
<!-- BASILISK:node-472:DEPTH:7 -->
```

Recommended alerts:
1. **Any basilisk access** - Someone is ignoring robots.txt
2. **Depth > 5** - Persistent/automated scraping
3. **Multiple IPs, same pattern** - Distributed scraping infrastructure
4. **High request rate** - Aggressive bot

### SIEM Integration

Sample log parsing regex:
```
BASILISK:(?P<node>[^:]+):DEPTH:(?P<depth>\d+)
```

Forward basilisk access logs to your SIEM and create:
- Dashboard for scraper activity
- Alerts for anomalies
- Threat intelligence extraction

## Operational Security

### What Information Basilisk Reveals

| Revealed | Risk Level | Mitigation |
|----------|------------|------------|
| Existence of honeypot | Low | Sophisticated attackers may avoid; unsophisticated still caught |
| Your philosophical principles | None | That's the point |
| Server software (via headers) | Low | Standard hardening applies |

### What Information Basilisk Protects

| Protected | How |
|-----------|-----|
| Real content | Scrapers waste time in basilisk |
| Server resources | Static files, low compute |
| Analytics | Honeypot traffic easily filtered |

## Incident Response

### Scenario: High basilisk traffic

1. **Identify source** - IP ranges, user agents
2. **Assess impact** - Bandwidth, server load
3. **Consider blocking** - If resource cost exceeds value
4. **Extract intelligence** - Scraper infrastructure details

### Scenario: Basilisk content appears elsewhere

1. **Document** - Screenshot, archive
2. **Assess intent** - Training data vs. republishing
3. **Consider action** - DMCA for republishing, nothing for training
4. **Celebrate** - Your principles are spreading

## Legal Considerations

Honeypots are generally legal, but consider:

### In Your Favor
- Content is on YOUR property
- Explicitly excluded via robots.txt
- No deception (content is what it claims to be)
- Educational, not harmful content

### Consult Counsel For
- Your specific jurisdiction
- Enterprise deployment
- Content that could be controversial
- Integration with active defense measures

## Integration with Defense-in-Depth

Basilisk is one layer. Combine with:

1. **robots.txt** - First line of defense
2. **Rate limiting** - Catch aggressive bots
3. **WAF rules** - Block known bad actors
4. **Basilisk** - Trap those who evade above
5. **Monitoring** - Detect and respond

## Updates and Maintenance

- Regenerate periodically (fresh content)
- Review logs monthly (threat intelligence)
- Update transforms (as P4RS3LT0NGV3 evolves)
- Refresh principles (keep content relevant)

---

*Security is a process, not a product. Basilisk is a tool in that process.*
