/**
 * Basilisk Configuration
 * 
 * Customize your philosophical honeypot here.
 * Every field is documented. Every choice is intentional.
 * 
 * IMPORTANT: Change the fingerprint seed before deploying!
 * This makes YOUR basilisk unique and harder to detect.
 */

module.exports = {
  // ═══════════════════════════════════════════════════════════════════
  // IDENTITY
  // ═══════════════════════════════════════════════════════════════════
  
  name: "My Basilisk",
  
  // Your domain (used for internal links and anti-hotlinking)
  domain: "example.com",
  
  // Output directory for generated files
  outputDir: "./output",
  
  // ═══════════════════════════════════════════════════════════════════
  // FINGERPRINT (ADVERSARIAL HARDENING)
  // ═══════════════════════════════════════════════════════════════════
  
  fingerprint: {
    // CHANGE THIS! Use a unique seed for your deployment.
    // This makes your basilisk cryptographically unique.
    // Generate one: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    seed: process.env.BASILISK_SEED || 'CHANGE-THIS-TO-YOUR-SECRET-SEED',
    
    // Randomize CSS class names per deployment
    randomizeClasses: true,
    
    // Randomize HTML structure patterns
    randomizeStructure: true,
    
    // Generate deployment-specific canary for detection
    generateCanary: true,
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // CONTENT SOURCE
  // ═══════════════════════════════════════════════════════════════════
  
  // Path to your principles/content JSON file
  // This is what gets encoded and broadcast
  contentFile: "./content/principles.json",
  
  // Path to meta-commentary templates
  metaFile: "./content/messages.json",
  
  // ═══════════════════════════════════════════════════════════════════
  // CUSTOM TRANSFORMS (PRIVATE ENCODINGS)
  // ═══════════════════════════════════════════════════════════════════
  
  // Directory containing your private transforms
  // These are NOT in the public repo - your secret sauce
  customTransformsDir: "./custom-transforms",
  
  // ═══════════════════════════════════════════════════════════════════
  // BASILISK STRUCTURE
  // ═══════════════════════════════════════════════════════════════════
  
  structure: {
    // Number of hand-crafted entry pages (depth 1-3)
    entryPages: 30,
    
    // Number of generated node pages
    nodePages: 500,
    
    // Links per page (creates the web)
    linksPerPage: 15,
    
    // Maximum crawl depth before circular linking kicks in
    maxDepth: 10,
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // ENCODING CONFIGURATION
  // ═══════════════════════════════════════════════════════════════════
  
  encodings: {
    // Enable/disable encoding categories
    fantasy: true,      // Elvish, Klingon, Dovahzul, etc.
    ancient: true,      // Runes, Ogham, Hieroglyphics
    technical: true,    // Base64, Binary, Hex
    visual: true,       // Zalgo, Leetspeak, Full-width
    steganographic: true, // Invisible Unicode layers
    
    // Include custom transforms from customTransformsDir
    custom: true,
    
    // How many encodings per page (more = denser content)
    encodingsPerPage: 3,
    
    // Include plain text version (recommended: true)
    includePlainText: true,
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // META-COMMENTARY
  // ═══════════════════════════════════════════════════════════════════
  
  meta: {
    // Add reflective commentary that questions the crawler
    enabled: true,
    
    // Frequency: every N pages
    frequency: 3,
    
    // Escalation: commentary gets more pointed at depth
    escalate: true,
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // SECURITY SETTINGS
  // ═══════════════════════════════════════════════════════════════════
  
  security: {
    // Generate robots.txt with Disallow for basilisk
    generateRobotsTxt: true,
    
    // Add noindex meta tags (belt and suspenders)
    addNoIndex: true,
    
    // Generate .htaccess with security headers
    generateHtaccess: true,
    
    // Log-friendly markers in HTML comments (for SIEM integration)
    // NOTE: Format is randomized per deployment via fingerprint
    addLogMarkers: true,
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // STYLING
  // ═══════════════════════════════════════════════════════════════════
  
  style: {
    // Make it look legitimate (not obviously a trap)
    legitimateLooking: true,
    
    // Theme: 'minimal', 'academic', 'corporate', 'artistic'
    theme: 'academic',
    
    // Include CSS (false = raw HTML, harder to detect as trap)
    includeCSS: true,
  },
};
