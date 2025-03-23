#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const http = require('http');

// Get the commit message file path from arguments
const commitMsgFile = process.argv[2];
const commitSource = process.argv[3];

// Skip if this is a merge, rebase, etc.
if (commitSource) {
  process.exit(0);
}

// Get the staged changes
function getStagedChanges() {
  try {
    return execSync('git diff --cached').toString();
  } catch (error) {
    console.error('Error getting staged changes:', error.message);
    return '';
  }
}

// Generate commit message using Ollama
async function generateCommitMessage(diff) {
  return new Promise((resolve, reject) => {
    // First, ask the user for the commit type
    const types = [
      { value: 'feat', name: 'feat:     ✨  A new feature' },
      { value: 'fix', name: 'fix:      🐛  A bug fix' },
      { value: 'docs', name: 'docs:     📝  Documentation only changes' },
      {
        value: 'style',
        name: 'style:    💄  Changes that do not affect the meaning of the code',
      },
      {
        value: 'refactor',
        name: 'refactor: ♻️   A code change that neither fixes a bug nor adds a feature',
      },
      {
        value: 'perf',
        name: 'perf:     ⚡️  A code change that improves performance',
      },
      {
        value: 'test',
        name: 'test:     ✅  Adding missing tests or correcting existing tests',
      },
      {
        value: 'build',
        name: 'build:    📦️  Changes that affect the build system or external dependencies',
      },
      {
        value: 'ci',
        name: 'ci:       🎡  Changes to our CI configuration files and scripts',
      },
      {
        value: 'chore',
        name: "chore:    🔨  Other changes that don't modify src or test files",
      },
      { value: 'revert', name: 'revert:   ⏪️  Reverts a previous commit' },
    ];

    console.log('Select the type of change:');
    types.forEach((type, index) => {
      console.log(`${index + 1}. ${type.name}`);
    });

    const readline = require('readline').createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    readline.question('Enter the number of your choice: ', (answer) => {
      const index = Number.parseInt(answer) - 1;
      if (isNaN(index) || index < 0 || index >= types.length) {
        console.error('Invalid selection');
        readline.close();
        reject(new Error('Invalid selection'));
        return;
      }

      const selectedType = types[index];
      readline.close();

      const prompt = `
You are an expert developer helping write a concise and informative git commit message.
The commit is of type: ${selectedType.value}

Here is the git diff of the staged changes:
\`\`\`
${diff}
\`\`\`

Please generate a short, clear commit message (50-70 characters) that follows conventional commit format.
The message should start with the type "${selectedType.value}" followed by a brief description.
Do not include the type prefix in your response, just provide the commit message text.
`;

      const data = JSON.stringify({
        model: 'gemma3',
        prompt: prompt,
        stream: false,
      });

      const options = {
        hostname: 'localhost',
        port: 11434,
        path: '/api/generate',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': data.length,
        },
      };

      console.log('Generating commit message...');

      const req = http.request(options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
          responseData += chunk;
        });

        res.on('end', () => {
          try {
            const parsedData = JSON.parse(responseData);
            const message = parsedData.response.trim();
            resolve({
              type: selectedType.value,
              emoji: selectedType.name.match(/[^\s]+/)[0],
              message: message,
            });
          } catch (error) {
            console.error('Error parsing Ollama response:', error);
            reject(error);
          }
        });
      });

      req.on('error', (error) => {
        console.error('Error making request to Ollama:', error);
        reject(error);
      });

      req.write(data);
      req.end();
    });
  });
}

// Main function
async function main() {
  const diff = getStagedChanges();

  if (!diff) {
    console.error('No staged changes found');
    process.exit(0);
  }

  try {
    const result = await generateCommitMessage(diff);

    console.log('\nGenerated commit message:');
    console.log(`${result.type}: ${result.message}`);

    // Ask user if they want to use this message
    const readline = require('readline').createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    readline.question('\nUse this message? (Y/n) ', (answer) => {
      if (answer.toLowerCase() !== 'n') {
        // Use the generated message
        try {
          fs.writeFileSync(commitMsgFile, `${result.type}: ${result.message}`);
          console.log('Commit message set!');
        } catch (error) {
          console.error('Error writing commit message:', error.message);
        }
      } else {
        console.log('Using default commit message editor.');
      }
      readline.close();
    });
  } catch (error) {
    console.error('Failed to generate commit message:', error);
    process.exit(0); // Don't block the commit process if our script fails
  }
}

main();
