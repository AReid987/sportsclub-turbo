#!/usr/bin/env node

const { execSync } = require('child_process');
const { createInterface } = require('readline');
const http = require('http');

// Get the staged changes
function getStagedChanges() {
  try {
    return execSync('git diff --cached').toString();
  } catch (error) {
    console.error('Error getting staged changes:', error.message);
    return '';
  }
}

// Get the commit type from command line arguments
function getCommitType() {
  const args = process.argv.slice(2);
  if (args.length > 0) {
    return args[0];
  }
  return null;
}

// Generate commit message using Ollama
async function generateCommitMessage(diff, type) {
  return new Promise((resolve, reject) => {
    const prompt = `
You are an expert developer helping write a concise and informative git commit message.
The commit is of type: ${type}

Here is the git diff of the staged changes:
\`\`\`
${diff}
\`\`\`

Please generate a short, clear commit message (50-70 characters) that follows conventional commit format.
The message should start with the type "${type}" followed by a brief description.
Do not include the type prefix in your response, just provide the commit message text.
`;

    const data = JSON.stringify({
      model: 'gemma3',
      prompt: prompt,
      stream: false
    });

    const options = {
      hostname: 'localhost',
      port: 11434,
      path: '/api/generate',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          const parsedData = JSON.parse(responseData);
          if (parsedData && parsedData.response) {
            resolve(parsedData.response.trim());
          } else {
            console.error('Unexpected response format from Ollama:', responseData);
            resolve('update project configuration'); // Default message if we can't parse the response
          }
        } catch (error) {
          console.error('Error parsing Ollama response:', error);
          console.error('Raw response:', responseData);
          resolve('update project configuration'); // Default message if we can't parse the response
        }
      });
    });

    req.on('error', (error) => {
      console.error('Error making request to Ollama:', error);
      resolve('update project configuration'); // Default message if request fails
    });

    req.write(data);
    req.end();
  });
}

// Main function
async function main() {
  const commitType = getCommitType();
  
  if (!commitType) {
    console.error('Please provide a commit type as an argument');
    process.exit(1);
  }

  const diff = getStagedChanges();
  
  if (!diff) {
    console.error('No staged changes found');
    process.exit(1);
  }

  console.log(`Generating commit message for type: ${commitType}...`);
  
  try {
    const message = await generateCommitMessage(diff, commitType);
    console.log('\nGenerated commit message:');
    console.log(`${commitType}: ${message}`);
    
    // Ask user if they want to use this message
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question('\nUse this message? (Y/n) ', (answer) => {
      if (answer.toLowerCase() !== 'n') {
        // Use the generated message
        try {
          execSync(`git commit -m "${commitType}: ${message}"`);
          console.log('Commit successful!');
        } catch (error) {
          console.error('Error creating commit:', error.message);
        }
      } else {
        console.log('Commit aborted. You can create your commit manually.');
      }
      rl.close();
    });
  } catch (error) {
    console.error('Failed to generate commit message:', error);
    process.exit(1);
  }
}

main();
