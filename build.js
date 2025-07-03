const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Check command line arguments
const args = process.argv.slice(2);
const buildTypesOnly = args.includes('--types-only');
const buildCoreOnly = args.includes('--core-only');

if (buildTypesOnly) {
  console.log('🚀 Building Lyxa types package only...');
} else if (buildCoreOnly) {
  console.log('🚀 Building Lyxa core package only...');
} else {
  console.log('🚀 Building Lyxa packages...');
}

// Clean previous builds (only clean what we're building)
if (buildTypesOnly) {
  console.log('🧹 Cleaning types build...');
  if (fs.existsSync('dist/types')) {
    fs.rmSync('dist/types', { recursive: true, force: true });
  }
} else if (buildCoreOnly) {
  console.log('🧹 Cleaning core build...');
  if (fs.existsSync('dist/core')) {
    fs.rmSync('dist/core', { recursive: true, force: true });
  }
} else {
  console.log('🧹 Cleaning previous builds...');
  if (fs.existsSync('dist')) {
    fs.rmSync('dist', { recursive: true, force: true });
  }
}

try {
  if (buildTypesOnly || !buildCoreOnly) {
    // Build types
    console.log('📦 Compiling TypeScript for types package...');
    execSync('tsc -p tsconfig.types.json', { stdio: 'inherit' });
    console.log('✓ TypeScript compilation completed for types');
    
    createTypesPackageJson();
    createTypesIndexFile();
    console.log('✓ Types package created successfully');
  }

  if (buildCoreOnly || !buildTypesOnly) {
    // Build core package
    console.log('📦 Compiling TypeScript for core package...');
    execSync('tsc -p tsconfig.json', { stdio: 'inherit' });
    console.log('✓ TypeScript compilation completed for core');
    
    // createCorePackageJson();
    console.log('✓ Core package created successfully');
  }

  console.log('✅ Build completed successfully!');
  
  if (buildTypesOnly) {
    console.log('📁 Types package: ./dist/types/ -> @lyxa.ai/types');
    console.log('To publish: npm run publish:types');
  } else if (buildCoreOnly) {
    console.log('📁 Core package: ./dist/ -> @lyxa.ai/core');
    console.log('To publish: npm run publish:core');
  } else {
    console.log('📁 Core package: ./dist/ -> @lyxa.ai/core');
    console.log('📁 Types package: ./dist/types/ -> @lyxa.ai/types');
    console.log('');
    console.log('To publish:');
    console.log('  npm run publish:types');
    console.log('  npm run publish:core');
    console.log('  npm run publish');
  }
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

function createTypesPackageJson() {
  const basePackage = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  // Define types dependencies (minimal dependencies for types)
  const typesDependencies = {};
  const allowedDeps = [
    'zod', // For validation schemas
    '@types/node' // For Node.js types
  ];

  // Only include dependencies that exist and are in our allowed list
  allowedDeps.forEach(dep => {
    if (basePackage.dependencies && basePackage.dependencies[dep]) {
      typesDependencies[dep] = basePackage.dependencies[dep];
    }
  });
  
  const typesPackage = {
    name: '@lyxa.ai/types',
    version: basePackage.version,
    description: 'Lyxa type definitions and validation schemas for both frontend and backend',
    author: basePackage.author,
    license: basePackage.license,
    main: 'index.js',
    types: 'index.d.ts',
    files: ['**/*'],
    keywords: ['lyxa', 'types', 'validation', 'enums', 'typescript', 'frontend', 'backend'],
    dependencies: typesDependencies,
    publishConfig: {
      access: 'public'
    }
  };

  // Ensure the types directory exists
  const typesDir = path.join('dist', 'types');
  if (!fs.existsSync(typesDir)) {
    fs.mkdirSync(typesDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(typesDir, 'package.json'),
    JSON.stringify(typesPackage, null, 2)
  );
  
  // Create types README
  const typesReadme = `# @lyxa.ai/types

Lyxa type definitions and validation schemas for both frontend and backend applications.

## Installation

\`\`\`bash
npm install @lyxa.ai/types
\`\`\`

## Usage

\`\`\`typescript
import { /* your types and validations */ } from '@lyxa.ai/types';
\`\`\`

This package contains:
- Type definitions and enums from \`utilities/enum.ts\`
- Validation schemas from \`utilities/validation\`

Perfect for sharing types between frontend and backend applications.

## Version

Version: ${basePackage.version}

## Dependencies

${Object.keys(typesDependencies).map(dep => `- ${dep}: ${typesDependencies[dep]}`).join('\n')}
`;

  fs.writeFileSync(
    path.join(typesDir, 'README.md'),
    typesReadme
  );

  console.log(`✓ Created types package.json with ${Object.keys(typesDependencies).length} dependencies`);
}

function createTypesIndexFile() {
  const typesDir = path.join('dist', 'types');
  
  // Create an index file that exports everything from validation and enum
  const indexContent = `// Auto-generated index file for @lyxa.ai/types
// Exports all validation schemas and enums

// Export validation schemas
export * from './utilities/validation/index.js';

// Export enums
export * from './utilities/enum.js';
`;

  fs.writeFileSync(
    path.join(typesDir, 'index.js'),
    indexContent
  );

  // Also create TypeScript declaration
  const indexDtsContent = `// Auto-generated type definitions for @lyxa.ai/types
// Exports all validation schemas and enums

// Export validation schemas
export * from './utilities/validation/index.js';

// Export enums  
export * from './utilities/enum.js';
`;

  fs.writeFileSync(
    path.join(typesDir, 'index.d.ts'),
    indexDtsContent
  );

  console.log('✓ Created types index files');
}

console.log('Build script completed successfully!');