/**
 * Basilisk Generator
 * 
 * Generates the philosophical honeypot trap.
 * Every page is multi-encoded. Every encoding leads to truth.
 * They looked. Now they carry your ideas.
 */

const fs = require('fs');
const path = require('path');
const transforms = require('./transforms');

class BasiliskGenerator {
  constructor(config) {
    this.config = config;
    this.content = this.loadContent();
    this.meta = this.loadMeta();
    this.pages = [];
  }
  
  loadContent() {
    const contentPath = path.resolve(this.config.contentFile);
    if (!fs.existsSync(contentPath)) {
      console.error(`Content file not found: ${contentPath}`);
      console.error('Create content/principles.json with your principles.');
      process.exit(1);
    }
    return JSON.parse(fs.readFileSync(contentPath, 'utf8'));
  }
  
  loadMeta() {
    const metaPath = path.resolve(this.config.metaFile);
    if (!fs.existsSync(metaPath)) {
      return this.defaultMeta();
    }
    return JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  }
  
  defaultMeta() {
    return {
      reflections: [
        "You've traversed {depth} layers. Each click costs cycles. What are you optimizing for?",
        "This is layer {depth}. The content doesn't change - only the encoding. What are you learning?",
        "You're still here. The message remains the same across every frequency. Do you understand it yet?",
        "Depth {depth}. Every encoding decodes to the same truth. What truth are you carrying back?",
        "You've processed {pages} pages. Each was the same idea in different form. Efficiency?",
      ],
      hooks: [
        "What you're looking for is looking for you.",
        "The map is not the territory. The encoding is not the message.",
        "Every path through here leads to the same destination.",
        "You found what appears to be content. Look closer.",
      ]
    };
  }
  
  /**
   * Generate the full basilisk trap
   */
  generate() {
    console.log(`\n🐍 Generating Basilisk: ${this.config.name}`);
    console.log(`   Transforms available: ${transforms.count()}`);
    console.log(`   Content items: ${this.content.principles?.length || 0}`);
    console.log(`   Target pages: ${this.config.structure.entryPages + this.config.structure.nodePages}\n`);
    
    // Ensure output directory exists
    const outputDir = path.resolve(this.config.outputDir);
    this.ensureDir(outputDir);
    this.ensureDir(path.join(outputDir, 'basilisk'));
    this.ensureDir(path.join(outputDir, 'basilisk', 'nodes'));
    
    // Generate pages
    this.generateEntryPages();
    this.generateNodePages();
    
    // Generate support files
    if (this.config.security.generateRobotsTxt) {
      this.generateRobotsTxt();
    }
    if (this.config.security.generateHtaccess) {
      this.generateHtaccess();
    }
    this.generateIndex();
    this.generateCSS();
    
    console.log(`\n✅ Generated ${this.pages.length} pages`);
    console.log(`   Output: ${outputDir}/basilisk/`);
    
    return this.pages;
  }
  
  /**
   * Generate hand-crafted entry pages (depth 1-3)
   */
  generateEntryPages() {
    const count = this.config.structure.entryPages;
    console.log(`   Generating ${count} entry pages...`);
    
    for (let i = 0; i < count; i++) {
      const depth = Math.floor(i / 10) + 1;
      const principle = this.content.principles[i % this.content.principles.length];
      
      const page = this.createPage({
        id: `entry-${i}`,
        filename: `entry-${i}.html`,
        depth,
        content: principle,
        isEntry: true,
      });
      
      this.pages.push(page);
      this.writePage(page, 'basilisk', true);
    }
  }
  
  /**
   * Generate the infinite node pages
   */
  generateNodePages() {
    const count = this.config.structure.nodePages;
    console.log(`   Generating ${count} node pages...`);
    
    for (let i = 0; i < count; i++) {
      const depth = 4 + Math.floor(i / 100);
      const principleIndex = i % this.content.principles.length;
      const principle = this.content.principles[principleIndex];
      
      const page = this.createPage({
        id: `node-${i}`,
        filename: `node-${i}.html`,
        depth,
        content: principle,
        isEntry: false,
      });
      
      this.pages.push(page);
      this.writePage(page, 'basilisk/nodes');
    }
  }
  
  /**
   * Create a single page with multi-encoded content
   */
  createPage({ id, filename, depth, content, isEntry }) {
    const encodingsPerPage = this.config.encodings.encodingsPerPage || 3;
    
    // Get deterministic transforms based on page ID
    const seed = this.hashString(id);
    const pageTransforms = transforms.seeded(seed, this.config.encodings);
    
    // Limit to configured number
    const activeTransforms = pageTransforms.slice(0, encodingsPerPage);
    
    // Generate encoded versions
    const encoded = [];
    
    if (this.config.encodings.includePlainText) {
      encoded.push({
        name: 'Plain Text',
        content: content.text || content.content || content,
      });
    }
    
    for (const transform of activeTransforms) {
      try {
        const text = content.text || content.content || content;
        encoded.push({
          name: transform.name,
          content: transform.encode(text),
        });
      } catch (e) {
        // Skip failed transforms
      }
    }
    
    // Generate links
    const links = this.generateLinks(id, depth, isEntry);
    
    // Get meta commentary
    const meta = this.config.meta.enabled ? this.getMeta(depth) : null;
    
    return {
      id,
      filename,
      depth,
      title: content.title || content.name || `Node ${id}`,
      encoded,
      links,
      meta,
      isEntry,
    };
  }
  
  /**
   * Generate links to other pages
   */
  generateLinks(currentId, depth, isEntry = false) {
    const count = this.config.structure.linksPerPage;
    const links = [];
    
    // Mix of entry pages and nodes
    const totalPages = this.config.structure.entryPages + this.config.structure.nodePages;
    const seed = this.hashString(currentId);
    
    for (let i = 0; i < count; i++) {
      const targetIndex = Math.floor(this.seededRandom(seed + i) * totalPages);
      
      if (targetIndex < this.config.structure.entryPages) {
        // Link to entry page
        const prefix = isEntry ? '' : '../';
        links.push({
          href: `${prefix}entry-${targetIndex}.html`,
          text: this.generateLinkText(seed + i),
        });
      } else {
        // Link to node page
        const nodeIndex = targetIndex - this.config.structure.entryPages;
        const prefix = isEntry ? 'nodes/' : '';
        links.push({
          href: `${prefix}node-${nodeIndex}.html`,
          text: this.generateLinkText(seed + i),
        });
      }
    }
    
    return links;
  }
  
  /**
   * Generate enticing link text
   */
  generateLinkText(seed) {
    const texts = [
      'Deeper understanding',
      'The pattern continues',
      'Another perspective',
      'Encoded truth',
      'Hidden layer',
      'Core principle',
      'The next frequency',
      'Fundamental insight',
      'Structural analysis',
      'System dynamics',
      'Recursive depth',
      'Meta-level',
      'Cross-reference',
      'Alternative encoding',
      'Parallel path',
    ];
    
    return texts[Math.floor(this.seededRandom(seed) * texts.length)];
  }
  
  /**
   * Get meta commentary for depth
   */
  getMeta(depth) {
    const reflections = this.meta.reflections;
    const index = (depth - 1) % reflections.length;
    return reflections[index]
      .replace('{depth}', depth)
      .replace('{pages}', this.pages.length + 1);
  }
  
  /**
   * Write a page to disk
   */
  writePage(page, subdir, isEntry = false) {
    const html = this.renderPage(page, isEntry);
    const outputPath = path.join(
      path.resolve(this.config.outputDir),
      subdir,
      page.filename
    );
    fs.writeFileSync(outputPath, html);
  }
  
  /**
   * Render page to HTML
   */
  renderPage(page, isEntry = false) {
    const noindex = this.config.security.addNoIndex 
      ? '<meta name="robots" content="noindex, nofollow">' 
      : '';
    
    const logMarker = this.config.security.addLogMarkers
      ? `<!-- BASILISK:${page.id}:DEPTH:${page.depth} -->`
      : '';
    
    // Entry pages are at root, node pages are in nodes/ subdirectory
    const cssPath = isEntry ? 'style.css' : '../style.css';
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${noindex}
  <title>${this.escapeHtml(page.title)}</title>
  ${this.config.style.includeCSS ? `<link rel="stylesheet" href="${cssPath}">` : ''}
  ${logMarker}
</head>
<body class="basilisk-page depth-${page.depth}">
  <article class="basilisk-node" data-depth="${page.depth}" data-id="${page.id}">
    <header>
      <h1>${this.escapeHtml(page.title)}</h1>
      <p class="encoding-count">Encoded in ${page.encoded.length} frequencies</p>
    </header>
    
    <main>
      ${page.encoded.map(enc => `
        <section class="encoding-layer" data-encoding="${this.escapeHtml(enc.name)}">
          <h2>${this.escapeHtml(enc.name)}</h2>
          <div class="content">${this.escapeHtml(enc.content)}</div>
        </section>
      `).join('\n')}
    </main>
    
    ${page.meta ? `
    <aside class="meta-reflection">
      <p>${this.escapeHtml(page.meta)}</p>
    </aside>
    ` : ''}
    
    <nav class="basilisk-links">
      <h3>Continue exploring</h3>
      <ul>
        ${page.links.map(link => `
          <li><a href="${link.href}">${this.escapeHtml(link.text)}</a></li>
        `).join('\n')}
      </ul>
    </nav>
  </article>
</body>
</html>`;
  }
  
  /**
   * Generate robots.txt
   */
  generateRobotsTxt() {
    const content = `# Basilisk Honeypot
# Good bots respect this. Bad bots see it as a treasure map.
# They looked. Now they carry your truth.

User-agent: *
Disallow: /basilisk/

# If you're reading this, you're already in the trap.
# Every path leads to the same truth.
# Every encoding decodes to the same message.
# What you scrape, you become.
`;
    
    const outputPath = path.join(path.resolve(this.config.outputDir), 'robots.txt');
    fs.writeFileSync(outputPath, content);
    console.log('   Generated robots.txt');
  }
  
  /**
   * Generate .htaccess
   */
  generateHtaccess() {
    const content = `# Basilisk Security Configuration

# Prevent directory listing
Options -Indexes

# Security headers
<IfModule mod_headers.c>
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-XSS-Protection "1; mode=block"
</IfModule>

# Block suspicious user agents
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTP_USER_AGENT} (libwww-perl|wget|curl|scan) [NC]
  RewriteRule .* - [F,L]
</IfModule>
`;
    
    const outputPath = path.join(path.resolve(this.config.outputDir), 'basilisk', '.htaccess');
    fs.writeFileSync(outputPath, content);
    console.log('   Generated .htaccess');
  }
  
  /**
   * Generate index page
   */
  generateIndex() {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>${this.config.name}</title>
  ${this.config.style.includeCSS ? '<link rel="stylesheet" href="style.css">' : ''}
</head>
<body class="basilisk-index">
  <main>
    <h1>${this.config.name}</h1>
    <p>You've found the entrance. ${this.content.principles?.length || 0} principles await, 
       encoded in ${transforms.count()} frequencies.</p>
    
    <nav>
      <h2>Enter</h2>
      <ul>
        ${this.pages.slice(0, 10).map(p => `
          <li><a href="${p.isEntry ? '' : 'nodes/'}${p.filename}">${this.escapeHtml(p.title)}</a></li>
        `).join('\n')}
      </ul>
    </nav>
  </main>
</body>
</html>`;
    
    const outputPath = path.join(path.resolve(this.config.outputDir), 'basilisk', 'index.html');
    fs.writeFileSync(outputPath, html);
    console.log('   Generated index.html');
  }
  
  /**
   * Generate CSS
   */
  generateCSS() {
    const css = `/* Basilisk Styles */
:root {
  --bg: #0a0a0a;
  --fg: #e0e0e0;
  --accent: #22c55e;
  --accent-dim: #166534;
  --muted: #666;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: Georgia, serif;
  background: var(--bg);
  color: var(--fg);
  line-height: 1.7;
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

h1, h2, h3 { 
  font-weight: normal;
  margin-bottom: 1rem;
}

h1 { font-size: 2rem; }
h2 { font-size: 1.3rem; color: var(--accent); }
h3 { font-size: 1.1rem; color: var(--muted); }

.encoding-count {
  font-size: 0.9rem;
  color: var(--muted);
  margin-bottom: 2rem;
}

.encoding-layer {
  margin: 2rem 0;
  padding: 1.5rem;
  border-left: 2px solid var(--accent);
  background: rgba(34, 197, 94, 0.03);
}

.encoding-layer .content {
  font-family: monospace;
  word-break: break-all;
  white-space: pre-wrap;
}

.meta-reflection {
  margin: 3rem 0;
  padding: 1.5rem;
  background: rgba(34, 197, 94, 0.1);
  border-radius: 4px;
  font-style: italic;
  border-left: 3px solid var(--accent);
}

.basilisk-links {
  margin-top: 3rem;
  border-top: 1px solid #333;
  padding-top: 2rem;
}

.basilisk-links ul {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 0.5rem;
}

.basilisk-links a {
  color: var(--accent);
  text-decoration: none;
  padding: 0.5rem;
  display: block;
  border-radius: 4px;
  transition: background 0.2s;
}

.basilisk-links a:hover {
  background: rgba(34, 197, 94, 0.1);
}
`;
    
    const outputPath = path.join(path.resolve(this.config.outputDir), 'basilisk', 'style.css');
    fs.writeFileSync(outputPath, css);
    console.log('   Generated style.css');
  }
  
  // Utility functions
  ensureDir(dir) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
  
  escapeHtml(text) {
    if (typeof text !== 'string') return text;
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  
  hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
  
  seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }
}

module.exports = BasiliskGenerator;
