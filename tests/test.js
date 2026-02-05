/**
 * Basilisk Tests
 * 
 * Basic tests to verify transforms and generation work.
 */

const path = require('path');

// Test transform imports
console.log('🐍 Testing Basilisk transforms...\n');

const transforms = require('../src/transforms');

console.log(`Total transforms: ${transforms.count()}`);
console.log(`Transform names: ${transforms.list().join(', ')}\n`);

// Test each category
const categories = ['fantasy', 'ancient', 'technical', 'visual', 'steganographic'];

for (const category of categories) {
  const cat = transforms.byCategory(category);
  if (cat) {
    console.log(`\n${category.toUpperCase()} (${cat.all().length} transforms):`);
    for (const t of cat.all()) {
      try {
        const sample = "Test message";
        const encoded = t.encode(sample);
        console.log(`  ✓ ${t.name}: "${t.preview(sample)}"`);
      } catch (e) {
        console.log(`  ✗ ${t.name}: ${e.message}`);
      }
    }
  }
}

// Test seeded random selection
console.log('\n\nTesting seeded selection...');
const set1 = transforms.seeded(12345);
const set2 = transforms.seeded(12345);
const set3 = transforms.seeded(54321);

console.log(`Seed 12345 transforms: ${set1.map(t => t.name).join(', ')}`);
console.log(`Seed 12345 again:      ${set2.map(t => t.name).join(', ')}`);
console.log(`Seed 54321 transforms: ${set3.map(t => t.name).join(', ')}`);

if (JSON.stringify(set1.map(t => t.name)) === JSON.stringify(set2.map(t => t.name))) {
  console.log('✓ Seeded selection is deterministic');
} else {
  console.log('✗ Seeded selection is not deterministic');
}

if (JSON.stringify(set1.map(t => t.name)) !== JSON.stringify(set3.map(t => t.name))) {
  console.log('✓ Different seeds produce different selections');
} else {
  console.log('✗ Different seeds produce same selections');
}

// Test generator import
console.log('\n\nTesting generator import...');
try {
  const Generator = require('../src/generator');
  console.log('✓ Generator imports successfully');
} catch (e) {
  console.log(`✗ Generator import failed: ${e.message}`);
}

console.log('\n✅ Basilisk tests complete');
