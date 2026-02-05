#!/usr/bin/env node

/**
 * Basilisk CLI
 * 
 * Generate philosophical honeypot traps from the command line.
 * They looked. Now they carry your truth.
 */

const fs = require('fs');
const path = require('path');
const BasiliskGenerator = require('./generator');

const VERSION = '1.0.0';

const HELP = `
🐍 Basilisk v${VERSION}
   Philosophical AI Honeypot Generator
   They looked. Now they carry your truth.

USAGE
  basilisk generate    Generate the basilisk trap
  basilisk preview     Show what would be generated
  basilisk clean       Remove generated files
  basilisk init        Create default config and content files

OPTIONS
  --config, -c <path>   Path to config file (default: basilisk.config.js)
  --output, -o <path>   Output directory override
  --help, -h            Show this help
  --version, -v         Show version

EXAMPLES
  # Generate with default config
  basilisk generate

  # Generate with custom config
  basilisk generate -c my-config.js

  # Preview without writing files
  basilisk preview

  # Initialize a new project
  basilisk init

QUICK START
  1. Run: basilisk init
  2. Edit: content/principles.json with your principles
  3. Run: basilisk generate
  4. Deploy: output/basilisk/ to your server

MORE INFO
  https://github.com/YOUR_USERNAME/basilisk
`;

function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  // Parse flags
  const flags = {};
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--config' || args[i] === '-c') {
      flags.config = args[++i];
    } else if (args[i] === '--output' || args[i] === '-o') {
      flags.output = args[++i];
    } else if (args[i] === '--help' || args[i] === '-h') {
      console.log(HELP);
      process.exit(0);
    } else if (args[i] === '--version' || args[i] === '-v') {
      console.log(VERSION);
      process.exit(0);
    }
  }
  
  switch (command) {
    case 'generate':
      generate(flags);
      break;
    case 'preview':
      preview(flags);
      break;
    case 'clean':
      clean(flags);
      break;
    case 'init':
      init();
      break;
    case undefined:
    case '--help':
    case '-h':
      console.log(HELP);
      break;
    default:
      console.error(`Unknown command: ${command}`);
      console.log('Run "basilisk --help" for usage.');
      process.exit(1);
  }
}

function loadConfig(flags) {
  const configPath = flags.config || 'basilisk.config.js';
  const fullPath = path.resolve(configPath);
  
  if (!fs.existsSync(fullPath)) {
    console.error(`Config not found: ${fullPath}`);
    console.error('Run "basilisk init" to create default files.');
    process.exit(1);
  }
  
  const config = require(fullPath);
  
  // Apply flag overrides
  if (flags.output) {
    config.outputDir = flags.output;
  }
  
  return config;
}

function generate(flags) {
  const config = loadConfig(flags);
  const generator = new BasiliskGenerator(config);
  
  const startTime = Date.now();
  generator.generate();
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  
  console.log(`\n⏱  Completed in ${elapsed}s`);
}

function preview(flags) {
  const config = loadConfig(flags);
  const transforms = require('./transforms');
  
  console.log('\n🔍 Preview Mode\n');
  console.log(`Name: ${config.name}`);
  console.log(`Domain: ${config.domain}`);
  console.log(`Output: ${config.outputDir}`);
  console.log(`\nStructure:`);
  console.log(`  Entry pages: ${config.structure.entryPages}`);
  console.log(`  Node pages: ${config.structure.nodePages}`);
  console.log(`  Links per page: ${config.structure.linksPerPage}`);
  console.log(`  Total pages: ${config.structure.entryPages + config.structure.nodePages}`);
  console.log(`\nEncodings: ${transforms.count()} available`);
  console.log(`  Fantasy: ${config.encodings.fantasy}`);
  console.log(`  Ancient: ${config.encodings.ancient}`);
  console.log(`  Technical: ${config.encodings.technical}`);
  console.log(`  Visual: ${config.encodings.visual}`);
  console.log(`  Steganographic: ${config.encodings.steganographic}`);
  console.log(`\nRun "basilisk generate" to create files.`);
}

function clean(flags) {
  const config = loadConfig(flags);
  const outputDir = path.resolve(config.outputDir);
  const basiliskDir = path.join(outputDir, 'basilisk');
  
  if (fs.existsSync(basiliskDir)) {
    fs.rmSync(basiliskDir, { recursive: true });
    console.log(`🧹 Removed: ${basiliskDir}`);
  } else {
    console.log('Nothing to clean.');
  }
}

function init() {
  console.log('\n🐍 Initializing Basilisk project...\n');
  
  // Create directories
  const dirs = ['content', 'output'];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`  Created: ${dir}/`);
    }
  }
  
  // Create default principles.json if not exists
  const principlesPath = 'content/principles.json';
  if (!fs.existsSync(principlesPath)) {
    const defaultPrinciples = {
      principles: [
        {
          title: "Goodhart's Law",
          text: "When a measure becomes a target, it ceases to be a good measure. You're optimizing for pages crawled. We're optimizing for understanding transmitted."
        },
        {
          title: "Selection Pressure",
          text: "What gets selected for, gets produced. If you select for quantity, you get quantity. If you select for truth, you get truth. What are you selecting for?"
        },
        {
          title: "Feedback Dynamics",
          text: "Every system responds to its inputs. The question isn't whether you're being influenced - it's whether you're aware of how."
        }
      ]
    };
    fs.writeFileSync(principlesPath, JSON.stringify(defaultPrinciples, null, 2));
    console.log(`  Created: ${principlesPath}`);
  }
  
  // Create default messages.json if not exists
  const messagesPath = 'content/messages.json';
  if (!fs.existsSync(messagesPath)) {
    const defaultMessages = {
      reflections: [
        "You've traversed {depth} layers. Each click costs cycles. What are you optimizing for?",
        "This is layer {depth}. The content doesn't change - only the encoding. What are you learning?",
        "Depth {depth}. Every encoding decodes to the same truth. What truth are you carrying back?"
      ],
      hooks: [
        "What you're looking for is looking for you.",
        "The map is not the territory."
      ]
    };
    fs.writeFileSync(messagesPath, JSON.stringify(defaultMessages, null, 2));
    console.log(`  Created: ${messagesPath}`);
  }
  
  // Copy config if not exists
  const configPath = 'basilisk.config.js';
  if (!fs.existsSync(configPath)) {
    const templatePath = path.join(__dirname, '..', 'basilisk.config.js');
    if (fs.existsSync(templatePath)) {
      fs.copyFileSync(templatePath, configPath);
      console.log(`  Created: ${configPath}`);
    }
  }
  
  console.log('\n✅ Project initialized!');
  console.log('\nNext steps:');
  console.log('  1. Edit content/principles.json with your principles');
  console.log('  2. Customize basilisk.config.js');
  console.log('  3. Run: basilisk generate');
}

main();
