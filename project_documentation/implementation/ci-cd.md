<h1>CI/CD</h1>

<h2> Setup</h2>

<h3> cz-g & Gemma3</h3>

<div class="bg" >
    <h4>1. Install cz-git</h4>
    🔗 <a href="https://cz-git.qbb.sh/guide/">cz-git</a>
    <br/>
    <code>
        pnpm add -D cz-git -w
    </code>
    <h4>2. Modify package.json</h4>
    <ul>
        <li>add config</li>
        <li>specify adapter</li>
    </ul>
    <br/>
    <pre>
        <code>
            <span>{</span>
                <span>"scripts": {</span>
                <span>},</span>
                <span>"config": {</span>
                    <span>"commitizen": {</span>
                        <span>"path": "node_modules/cz-git"</span>
                        <span>"useEmoji": true</span>
                    <span>}</span>
                <span>}</span>
            <span>}</span>
        </code>
    </pre>
    <h4>3. Setup AI</h4>
    <h5>GitHub Models:</h5>
    <ul>
        <li>
            Get GitHub Personal Access Token
            <ul>
                <li>
                🔗 <a href="https://github.com/settings/tokens">GitHub Tokens</a>
                </li>
            </ul>
        </li>
        <li>
            Set Environment Variable for PAT in .env file
        </li>
        <li>Choose Model</li>
            <ul>
                <li>
                    🔗 <a href="https://github.com/marketplace/models">
                        GitHub Model Marketplace
                    </a>
                </li>
            </ul>
        <li>
            Run command
            <br/>
            <code>
                <span>
                    pnpm dlx czg --api-key="ghp_xxxxxx" --api-endpoint="https://models.inference.ai.azure.com" --api-model="selected-model-id"
                </span>
            </code>
        </li>
    </ul>
    <h5>Ollama</h5>
    <code>
        <span>
            pnpm dlx czg --api-key=" " --api-endpoint="http://localhost:11434/v1" --api-model="gemma3"
        </span>
    </code>
    <h4>4. Add czg as Dev Dependency</h4>
    <br/>
    <code>
        <span>
            pnpm add -D czg -w
        </span>
    </code>
    <h4>5. Add Scripts</h4>
    <br/>
    <pre>
        <code>
            <span>{</span>
                <span>"scripts": {</span>
                    <span>"commit": "git-cz"</span>
                    <span>"commit:ai": "git add -A && czg ai"</span>
                    <span>"cz": "czg"</span>
                <span>}</span>
            <span>}</span>
        </code>
    </pre>
    <h4>6. Install Commitlint</h4>
    <br/>
    <code>
        pnpm add -D commitlint -w
    </code>
    <h4>7. Install Commitlint Config</h4>
    <br/>
    <code>
        # .commitlintrc.js
        
        const fs = require('node:fs')
        const path = require('node:path')

        const packages = fs.readdirSync(path.resolve(__dirname, 'packages'))
        const apps = fs.readdirSync(path.resolve(__dirname, 'apps'))

        module.exports = {
            prompt: {
        scopes: [...packages, ...apps],
        enableMultipleScopes: true, 
        scopeEnumSeparator: ","
    }
}
    </code>
</div>