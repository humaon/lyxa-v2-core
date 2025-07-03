const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Building Lyxa packages...');

// Clean previous builds
console.log('🧹 Cleaning previous builds...');
if (fs.existsSync('dist')) {
  fs.rmSync('dist', { recursive: true, force: true });
}

try {
  // Build types first
  console.log('📦 Building types package (@lyxa.ai/types)...');
  execSync('tsc -p tsconfig.types.json', { stdio: 'inherit' });
  createTypesPackageJson();
  createTypesIndexFile();

  // Build core package
  console.log('📦 Building core package (@lyxa.ai/core)...');
  execSync('tsc -p tsconfig.core.json', { stdio: 'inherit' });
  createCorePackageJson();

  console.log('✅ All packages built successfully!');
  console.log('📁 Core package: ./dist/core/ -> @lyxa.ai/core');
  console.log('📁 Types package: ./dist/types/ -> @lyxa.ai/types');
  console.log('');
  console.log('To publish:');
  console.log('  npm run publish:types');
  console.log('  npm run publish:core');
  console.log('  npm run publish:all');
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
export * from './utilities/validation';

// Export enums
export * from './utilities/enum';
`;

  fs.writeFileSync(
    path.join(typesDir, 'index.js'),
    indexContent
  );

  // Also create TypeScript declaration
  const indexDtsContent = `// Auto-generated type definitions for @lyxa.ai/types
// Exports all validation schemas and enums

// Export validation schemas
export * from './utilities/validation';

// Export enums  
export * from './utilities/enum';
`;

  fs.writeFileSync(
    path.join(typesDir, 'index.d.ts'),
    indexDtsContent
  );

  console.log('✓ Created types index files');
}

function createCorePackageJson() {
  const basePackage = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  // Create a clean core package without the build scripts that cause issues
  const corePackage = {
    name: basePackage.name, // Keep original name @lyxa.ai/core
    version: basePackage.version,
    description: basePackage.description,
    author: basePackage.author,
    license: basePackage.license,
    main: 'index.js',
    types: 'index.d.ts',
    files: ['**/*'],
    keywords: basePackage.keywords || ['lyxa', 'core', 'backend', 'typescript'],
    dependencies: {
      ...basePackage.dependencies,
      '@lyxa.ai/types': `^${basePackage.version}`
    },
    publishConfig: {
      access: 'public'
    }
    // Remove scripts that cause publishing issues
  };

  // Ensure the core directory exists
  const coreDir = path.join('dist', 'core');
  if (!fs.existsSync(coreDir)) {
    fs.mkdirSync(coreDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(coreDir, 'package.json'),
    JSON.stringify(corePackage, null, 2)
  );
  
  // Copy main README if it exists
  if (fs.existsSync('README.md')) {
    fs.copyFileSync('README.md', path.join(coreDir, 'README.md'));
  } else {
    // Create a basic README for core
    const coreReadme = `# @lyxa.ai/core

The Core system of the Lyxa services.

## Installation

\`\`\`bash
npm install @lyxa.ai/core
\`\`\`

## Usage

\`\`\`typescript
import { /* your core functionality */ } from '@lyxa.ai/core';
\`\`\`

This package contains the full Lyxa core functionality for backend applications.
It includes all libraries, utilities, and automatically includes @lyxa.ai/types.

## Version

Version: ${basePackage.version}
`;

    fs.writeFileSync(
      path.join(coreDir, 'README.md'),
      coreReadme
    );
  }

  console.log(`✓ Created core package.json with ${Object.keys(corePackage.dependencies).length} dependencies`);
}

console.log('Build script completed successfully!');