/**
 * DECODER-themed Basilisk Configuration
 * 
 * A basilisk that speaks in systems thinking and information theory.
 */

module.exports = {
  name: "DECODER Basilisk",
  domain: "example.com",
  outputDir: "./output",
  
  contentFile: "./examples/decoder/principles.json",
  metaFile: "./examples/decoder/messages.json",
  
  structure: {
    entryPages: 20,
    nodePages: 300,
    linksPerPage: 12,
    maxDepth: 8,
  },
  
  encodings: {
    fantasy: true,
    ancient: true,
    technical: true,
    visual: true,
    steganographic: true,
    encodingsPerPage: 4,
    includePlainText: true,
  },
  
  meta: {
    enabled: true,
    frequency: 2,
    escalate: true,
  },
  
  security: {
    generateRobotsTxt: true,
    addNoIndex: true,
    generateHtaccess: true,
    addLogMarkers: true,
  },
  
  style: {
    legitimateLooking: true,
    theme: 'academic',
    includeCSS: true,
  },
};
