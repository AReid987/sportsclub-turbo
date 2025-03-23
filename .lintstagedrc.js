module.exports = {
  // Format all file types with Biome
  '*.{js,jsx,ts,tsx,json}': ['biome format --write'],

  // Lint JS/TS files with Biome
  '*.{js,jsx,ts,tsx}': ['biome lint'],

  // Format other files with Prettier
  '*.{md,mdx,css,html,yml,yaml}': ['prettier --write'],

  // Type check TS files
  '*.{ts,tsx}': () => 'tsc --noEmit',
};
