<h1>Sports Club Turborepo Setup with Commitizen, cz-git, and Biome</h1>
<div class="bg">
This document outlines the setup of our Turborepo monorepo with commitizen, cz-git for standardized commit messages, and Biome for code formatting and linting.
</div>
<h2>Installed Dependencies</h2>
<div class="bg">
    <ul>
        <li>Turborepo: Monorepo management tool</li>
        <li>pnpm: Package manager</li>
        <li>dotenv: Environment variable management</li>
        <li>
            commitizen: Interactive commit message CLI
        </li>
        <li>
            cz-git: Commitizen adapter with AI capabilities
        </li>
        <li>
            czg: CLI tool for cz-git
        </li>
        <li>
            lefthook: Git hooks manager
        </li>
        <li>
            @commitlint/cli and @commitlint/config-conventional: For commit message linting
        </li>
        <li>
            enquirer: Interactive CLI prompts for our custom AI commit script
        </li>
        <li>
            lint-staged: Run linters on git staged files
        </li>
        <li>
            @biomejs/biome: Fast formatter and linter for JavaScript and TypeScript
        </li>
    </ul>
</div>
<h2>Commit Message Configuration</h2>
<div class="bg">
We've set up commitizen with cz-git to:
- Use emoji in commit messages
- Support multiple scopes with checkboxes
- Automatically detect scopes from apps and packages directories
- Integrate with Gemma 3 via Ollama for AI-assisted commit messages
</div>
<h2>Using the Commit Flow</h2>
<div class="bg">
For regular interactive commits:
<code>
bash
pnpm commit
</code>
For AI-assisted commit messages with Gemma 3:
<code>
pnpm commit:ai
</code>
The commit flow will:
<ol>
    <li>
        Prompt you to select a commit type (feat, fix, docs, etc.)
    </li>
    <li>
        Allow you to select one or more scopes from a checkbox list
    </li>
    <li>
        Help you write a commit message (with AI assistance when using `commit:ai`)
    </li>
    <li>
        Add appropriate emojis based on the commit type
    </li>
</ol>
</div>
<h2>Git Hooks</h2>
<div class="bg">
We use lefthook for managing git hooks:
<ul>
    <li>
        <strong>commit-msg</strong>: Validates commit messages against commitlint rules
    </li>
    <li>
        <strong>pre-commit</strong>: Runs lint-staged to check only the staged files
    </li>
</ul>
</div>
<h2>Lint-Staged Configuration</h2>
<div class="bg">
Lint-staged is configured to:
<ul>
    <li>
        Format JavaScript/TypeScript/JSON files with Biome
    </li>
    <li>
        Lint JavaScript/TypeScript files with Biome
    </li>
    <li>
        Format other files (Markdown, CSS, etc.) with Prettier
    </li>
    <li>
        Type check TypeScript files with TypeScript
    </li>
</ul>
This ensures that only the files you're committing are checked, making the process faster and more efficient.
</div>
<h2>Biome Configuration</h2>
<div class="bg">
We've configured Biome as our primary formatter and linter for JavaScript and TypeScript files:
<ul>
    <li>
        <strong>Formatting</strong>: Uses 2-space indentation, 100 character line width, and single quotes
    </li>
    <li>
        <strong>Linting</strong>: Enforces recommended rules with additional customizations
    </li>
    <li>
        <strong>Import Organization</strong>: Automatically organizes imports
    </li>
</ul>
Available commands:
<code>
pnpm format:biome   # Format files with Biome
pnpm lint:biome     # Lint files with Biome
pnpm check          # Check and apply safe fixes
</code>

<h2>Ollama Setup</h2>
<div class="bg">
To use Gemma 3 for AI-assisted commit messages:
<ol>
    <li>
        Install Ollama: https://ollama.com/
    </li>
    <li>
        Pull the Gemma 3 model: `ollama pull gemma3`
    </li>
    <li>
        Make sure Ollama is running when you use `pnpm commit:ai`
    </li>
</ol>
</div>
<h2>Custom AI Commit Script</h2>
<div class="bg">
We've created a custom script for AI-assisted commits that bypasses git hooks:
<ol>
    <li>
        The script is located at `scripts/commit-ai.sh`
    </li>
    <li>
        It uses Ollama's API to generate commit messages based on staged changes
    </li>
    <li>
        Run it with `pnpm commit:ai`
    </li>
</ol>

The script will:
<ol>
    <li>
        Check if there are staged changes
    </li>
    <li>
        Present an interactive menu to select a commit type using arrow keys
    </li>
    <li>
        Show a checkbox selection for scopes (automatically detected from apps and packages)
    </li>
    <li>
        Send the git diff to Ollama's Gemma 3 model
    </li>
    <li>
        Generate a commit message based on the changes
    </li>
    <li>
        Ask if you want to use the generated message
    </li>
    <li>
        Create the commit with the selected message
    </li>
</ol>

<h3>Troubleshooting</h3>
<div class="bg">
If you encounter issues with the Ollama API response, the script will fall back to a default commit message. Common issues include:
<ul>
    <li>Ollama not running (start with `ollama serve`)</li>
    <li>Network connectivity issues</li>
    <li>Unexpected API response format</li>
    <li>Timeout issues with large diffs</li>
</ul>
</div>

<h2>Configuration Files</h2>
<div class="bg">
    <ul>
        <li><strong>package.json</strong>: Contains commitizen configuration and commit scripts</li>
        <li><strong>commitlint.config.js</strong>: Contains cz-git configuration with AI integration</li>
        <li><strong>lefthook.yml</strong>: Git hooks configuration</li>
        <li><strong>.lintstagedrc.js</strong>: Lint-staged configuration for checking staged files</li>
        <li><strong>.czrc</strong>: Commitizen configuration file</li>
        <li><strong>biome.json</strong>: Biome formatter and linter configuration</li>
        <li><strong>scripts/commit-ai.sh</strong>: Custom script for AI-assisted commits</li>
        <li><strong>scripts/generate-commit-message.js</strong>: Node.js script that interacts with Ollama</li>
    </ul>
</div>
