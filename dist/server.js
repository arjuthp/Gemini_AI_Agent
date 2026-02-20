"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const child_process_1 = require("child_process");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use(express_1.default.static('public'));
app.use(express_1.default.json());
// Execute Gemini CLI in current terminal and capture output
async function executeGeminiCLI(prompt, selectedModel) {
    return new Promise((resolve) => {
        // Available models
        const models = [
            'gemini-exp-1206',
            'gemini-2.0-flash-exp',
            'gemini-1.5-flash',
            'gemini-1.5-pro',
            'gemini-1.5-flash-8b'
        ];
        const model = selectedModel || models[0];
        console.log('\n🤖 Gemini CLI executing...');
        console.log(`📝 Prompt: ${prompt}`);
        console.log(`🎯 Model: ${model}`);
        console.log('─'.repeat(60));
        const gemini = (0, child_process_1.spawn)('gemini', ['--model', model, prompt], {
            stdio: ['inherit', 'pipe', 'pipe']
        });
        const logs = [`Model: ${model}`, `Prompt: ${prompt}`];
        let output = '';
        gemini.stdout.on('data', (data) => {
            const text = data.toString();
            process.stdout.write(text);
            output += text;
        });
        gemini.stderr.on('data', (data) => {
            const text = data.toString();
            process.stderr.write(text);
            output += text;
        });
        gemini.on('close', (code) => {
            console.log('─'.repeat(60));
            console.log(`✅ Gemini CLI finished (exit code: ${code})`);
            // Parse the prompt and perform actual actions
            const lower = prompt.toLowerCase();
            let actionPerformed = false;
            // Open Gemini CLI in new terminal
            if ((lower.includes('open gemini') || lower.includes('launch gemini') || lower.includes('start gemini')) && lower.includes('cli')) {
                console.log('🖥️ Opening Gemini CLI in new terminal...');
                (0, child_process_1.spawn)('gnome-terminal', ['--', 'bash', '-c', 'gemini; exec bash'], {
                    detached: true,
                    stdio: 'ignore'
                }).unref();
                logs.push('✅ Opened Gemini CLI in new terminal');
                actionPerformed = true;
            }
            // GitHub - create new repository
            if (lower.includes('github') && (lower.includes('new repo') || lower.includes('create repo') || lower.includes('make repo') || (lower.includes('repo') && (lower.includes('create') || lower.includes('make') || lower.includes('new'))))) {
                console.log('🌐 Opening GitHub new repository page...');
                (0, child_process_1.spawn)('xdg-open', ['https://github.com/new'], { detached: true, stdio: 'ignore' }).unref();
                logs.push('✅ Opened GitHub new repository page');
                actionPerformed = true;
            }
            // GitHub - general
            else if (lower.includes('github')) {
                console.log('🌐 Opening GitHub...');
                (0, child_process_1.spawn)('xdg-open', ['https://github.com'], { detached: true, stdio: 'ignore' }).unref();
                logs.push('✅ Opened GitHub');
                actionPerformed = true;
            }
            // Open Instagram
            if (lower.includes('instagram')) {
                console.log('🌐 Opening Instagram...');
                (0, child_process_1.spawn)('xdg-open', ['https://www.instagram.com'], { detached: true, stdio: 'ignore' }).unref();
                logs.push('✅ Opened Instagram');
                actionPerformed = true;
            }
            // Open Brave browser
            if (lower.includes('brave') && !lower.includes('instagram')) {
                console.log('🌐 Opening Brave browser...');
                (0, child_process_1.spawn)('brave-browser', [], { detached: true, stdio: 'ignore' }).unref();
                logs.push('✅ Opened Brave browser');
                actionPerformed = true;
            }
            // Open YouTube
            if (lower.includes('youtube')) {
                console.log('🌐 Opening YouTube...');
                (0, child_process_1.spawn)('xdg-open', ['https://www.youtube.com'], { detached: true, stdio: 'ignore' }).unref();
                logs.push('✅ Opened YouTube');
                actionPerformed = true;
            }
            // Open Twitter/X
            if (lower.includes('twitter') || lower.includes('x.com')) {
                console.log('🌐 Opening Twitter...');
                (0, child_process_1.spawn)('xdg-open', ['https://twitter.com'], { detached: true, stdio: 'ignore' }).unref();
                logs.push('✅ Opened Twitter');
                actionPerformed = true;
            }
            // Open any URL (http/https/www)
            const urlMatch = prompt.match(/(https?:\/\/[^\s]+|www\.[^\s]+)/i);
            if (urlMatch) {
                const url = urlMatch[1].startsWith('www') ? `https://${urlMatch[1]}` : urlMatch[1];
                console.log(`🌐 Opening ${url}...`);
                (0, child_process_1.spawn)('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
                logs.push(`✅ Opened ${url}`);
                actionPerformed = true;
            }
            // Navigate to directory and create folder/file
            // Pattern: "go to [path] and create [folder/file] named [name]"
            const navCreateMatch = prompt.match(/go to\s+([^\s]+(?:\s+[^\s]+)*?)\s+and\s+(?:create|make)\s+(?:a\s+)?(?:new\s+)?(folder|directory|file)\s+(?:named|called)?\s*['"]?([^'"]+?)['"]?$/i);
            if (navCreateMatch) {
                const targetPath = navCreateMatch[1].trim();
                const itemType = navCreateMatch[2].toLowerCase();
                const itemName = navCreateMatch[3].trim();
                const fullPath = `${targetPath}/${itemName}`;
                if (itemType === 'file') {
                    console.log(`� Creating file: ${fullPath}...`);
                    (0, child_process_1.spawn)('bash', ['-c', `mkdir -p "${targetPath}" && touch "${fullPath}"`], { stdio: 'inherit' });
                    logs.push(`✅ Created file: ${fullPath}`);
                }
                else {
                    console.log(`📁 Creating folder: ${fullPath}...`);
                    (0, child_process_1.spawn)('mkdir', ['-p', fullPath], { stdio: 'inherit' });
                    logs.push(`✅ Created folder: ${fullPath}`);
                }
                actionPerformed = true;
            }
            // Create folder in specific directory
            // Pattern: "create folder [name] in [path]"
            const createInMatch = prompt.match(/(?:create|make)\s+(?:a\s+)?(?:new\s+)?(folder|directory)\s+['"]?([^'"]+?)['"]?\s+in\s+(.+)/i);
            if (createInMatch && !actionPerformed) {
                const itemName = createInMatch[2].trim();
                const targetPath = createInMatch[3].trim();
                const fullPath = `${targetPath}/${itemName}`;
                console.log(`📁 Creating folder: ${fullPath}...`);
                (0, child_process_1.spawn)('mkdir', ['-p', fullPath], { stdio: 'inherit' });
                logs.push(`✅ Created folder: ${fullPath}`);
                actionPerformed = true;
            }
            // Create folder (simple pattern)
            if ((lower.includes('create') || lower.includes('make')) && (lower.includes('folder') || lower.includes('directory')) && !actionPerformed) {
                // Try to extract name from quotes or "named/called"
                let folderMatch = prompt.match(/['"]([^'"]+)['"]/);
                if (!folderMatch) {
                    folderMatch = prompt.match(/(?:named|called)\s+([^\s]+)/i);
                }
                if (folderMatch) {
                    const folderName = folderMatch[1];
                    console.log(`📁 Creating folder: ${folderName}...`);
                    (0, child_process_1.spawn)('mkdir', ['-p', folderName], { stdio: 'inherit' });
                    logs.push(`✅ Created folder: ${folderName}`);
                    actionPerformed = true;
                }
            }
            // Create file (simple pattern)
            if ((lower.includes('create') || lower.includes('make')) && lower.includes('file') && !actionPerformed) {
                let fileMatch = prompt.match(/['"]([^'"]+)['"]/);
                if (!fileMatch) {
                    fileMatch = prompt.match(/(?:named|called)\s+([^\s]+)/i);
                }
                if (fileMatch) {
                    const fileName = fileMatch[1];
                    console.log(`📄 Creating file: ${fileName}...`);
                    (0, child_process_1.spawn)('touch', [fileName], { stdio: 'inherit' });
                    logs.push(`✅ Created file: ${fileName}`);
                    actionPerformed = true;
                }
            }
            // Navigate to directory
            if ((lower.includes('go to') || lower.includes('navigate to') || lower.includes('cd to')) && !actionPerformed) {
                const pathMatch = prompt.match(/(?:go to|navigate to|cd to)\s+(.+)/i);
                if (pathMatch) {
                    const targetPath = pathMatch[1].trim();
                    console.log(`📂 Opening directory: ${targetPath}...`);
                    // Open in file manager
                    (0, child_process_1.spawn)('xdg-open', [targetPath], { detached: true, stdio: 'ignore' }).unref();
                    logs.push(`✅ Opened directory: ${targetPath}`);
                    actionPerformed = true;
                }
            }
            // List files
            if (lower.includes('list') && (lower.includes('file') || lower.includes('directory'))) {
                console.log('📋 Listing files...');
                const ls = (0, child_process_1.spawn)('ls', ['-la'], { stdio: 'inherit' });
                ls.on('close', () => {
                    logs.push('✅ Listed files');
                });
                actionPerformed = true;
            }
            if (!actionPerformed) {
                console.log('💡 No specific action detected. Gemini CLI output shown above.');
                logs.push('ℹ️ Gemini CLI executed (check terminal for output)');
            }
            console.log('─'.repeat(60) + '\n');
            logs.push(`Exit code: ${code}`);
            logs.push(code === 0 ? '✅ Execution successful' : '❌ Execution failed');
            resolve(logs);
        });
        gemini.on('error', (error) => {
            console.error(`❌ Error: ${error.message}\n`);
            logs.push(`Error: ${error.message}`);
            resolve(logs);
        });
    });
}
// Main endpoint
app.post('/do-something', async (req, res) => {
    try {
        const { prompt, model } = req.body;
        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }
        // Execute Gemini CLI in current terminal
        const logs = await executeGeminiCLI(prompt, model);
        res.json({
            success: true,
            executed: true,
            logs: logs,
            model: model || 'default',
            prompt: prompt,
            timestamp: new Date().toISOString(),
            message: 'Gemini CLI executed. Check server terminal for live output.'
        });
    }
    catch (error) {
        console.error('❌ Server error:', error);
        res.status(500).json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`� Open http://localhost:${PORT} in your browser`);
    console.log(`🤖 Gemini CLI will execute in THIS terminal\n`);
});
