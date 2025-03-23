module.exports = {
  // Use Ollama with Gemma 3 model
  model: {
    provider: 'ollama',
    name: 'gemma3',
    baseUrl: 'http://localhost:11434',
  },
  
  // Configure which files to lint
  include: ['**/*.{js,jsx,ts,tsx}'],
  exclude: [
    'node_modules/**',
    'dist/**',
    '.next/**',
    'build/**',
    'coverage/**',
    '**/*.d.ts',
    '**/*.test.{js,jsx,ts,tsx}',
    '**/*.spec.{js,jsx,ts,tsx}',
    '**/*.min.js',
  ],
  
  // Configure linting rules
  rules: {
    'complexity': 'warn',
    'security': 'error',
    'performance': 'warn',
    'style': 'warn',
    'documentation': 'warn',
    'best-practices': 'warn',
  },
  
  // Configure the maximum number of tokens to send to the model
  maxTokens: 4000,
  
  // Configure the maximum number of files to process in a single batch
  batchSize: 5,
  
  // Configure the timeout for each request to the model (in milliseconds)
  timeout: 60000,
  
  // Configure the temperature for the model (0.0 - 1.0)
  temperature: 0.1,
  
  // Configure the output format
  output: {
    format: 'pretty',
    colors: true,
    summary: true,
  },
  
  // Configure the prompt template
  promptTemplate: `
You are a code review assistant specialized in identifying issues in code.
Analyze the following code for potential problems related to:
- Security vulnerabilities
- Performance issues
- Code complexity
- Style inconsistencies
- Best practices violations
- Missing or inadequate documentation

For each issue found, provide:
1. The exact line number(s)
2. A brief description of the problem
3. A suggested fix or improvement
4. The severity level (low, medium, high)

Only report actual issues - do not invent problems if the code is well-written.
Be concise and specific in your feedback.

Code to review:
{{code}}
`,
};
