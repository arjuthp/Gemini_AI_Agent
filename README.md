# Gemini Agent Server

🤖 AI-powered automation server with beautiful web UI and terminal integration. Click a button to launch Gemini CLI in a terminal where it can create files, folders, and execute commands using its built-in file system tools.

## ✨ Features

- 🎨 **Beautiful Web UI**: Clean, intuitive interface
- 🖥️ **Terminal Integration**: Opens Gemini CLI in a new terminal window
- 🛠️ **File System Tools**: Gemini can create/read/edit files and folders
- 🤖 **Dual Mode**: Interactive terminal + headless background agent
- 📁 **Live Actions**: Gemini performs actual file operations
- ⚡ **Real-time**: Watch Gemini work in the terminal
- 🔄 **Async API**: Get JSON responses from headless mode

## 🎯 How It Works

1. **User types prompt** in web UI (e.g., "Create a project folder with README")
2. **Clicks execute button**
3. **Two things happen simultaneously**:
   - 🖥️ New terminal opens with Gemini CLI (stays open, interactive)
   - 🤖 Headless agent runs in background (returns JSON response)
4. **Gemini uses built-in tools** to actually create files/folders
5. **Terminal shows live progress** of what Gemini is doing
6. **UI displays the response** from headless agent

## 🚀 Quick Start

### 1. Install Gemini CLI

```bash
./install-gemini.sh
```

Or install manually from [geminicli.com](https://geminicli.com/)

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

### 4. Open the UI

Open your browser to: **http://localhost:3000**

### 5. Use It!

- Type what you want Gemini to do
- Click "🚀 Execute with Gemini"
- Watch the terminal open with Gemini CLI
- See Gemini create files/folders in real-time
- Get the response in the UI

## 📖 Usage Examples

### Example 1: Create a Project
**Prompt:** "Create a folder called 'my-app' with a README.md file inside"

**What happens:**
- Terminal opens with Gemini CLI
- Gemini uses `write_file` tool to create README.md
- Folder and file are actually created on your computer
- Terminal stays open for more commands

### Example 2: List Files
**Prompt:** "List all files in the current directory"

**What happens:**
- Terminal opens
- Gemini uses `list_directory` tool
- Shows you all files and folders
- Returns the list in JSON format to UI

### Example 3: Create Multiple Files
**Prompt:** "Create a src folder with index.js and app.js files"

**What happens:**
- Gemini creates the folder structure
- Writes both files with appropriate content
- You can see it happening in the terminal

## 🛠️ Gemini's Built-in Tools

Gemini CLI comes with these file system tools enabled by default:

- **list_directory**: List files and folders
- **read_file**: Read file contents
- **write_file**: Create or modify files
- **glob**: Find files matching patterns
- **grep_search**: Search text in files
- **replace**: Edit file contents precisely

These tools allow Gemini to actually perform actions on your computer!

## 🎨 Web UI Features

### Quick Actions
Pre-configured buttons for common tasks:
- 📁 Create Project Folder
- 📄 Create Text File
- 📋 List Current Directory
- 🟢 Create JS Project

### Input Fields
- **Prompt**: What you want Gemini to do
- **Context**: Additional instructions (optional)
- **Working Directory**: Where to perform actions (optional)

### Response Display
- Shows what Gemini did
- Token usage statistics
- Terminal launch confirmation

## 🔌 API Endpoints

### Main AI Endpoint
**POST** `/do-something`

Launches terminal + runs headless agent

```json
{
  "prompt": "Create a hello.txt file",
  "context": "Optional context",
  "workingDirectory": "."
}
```

**Response:**
```json
{
  "success": true,
  "terminalLaunched": true,
  "response": "Created hello.txt file...",
  "stats": { "tokens": {...} },
  "message": "Gemini CLI opened in new terminal window"
}
```

### File System Operations

#### Create Folder
**POST** `/create-folder`
```json
{ "path": "my-folder" }
```

#### Create File
**POST** `/create-file`
```json
{
  "path": "my-file.txt",
  "content": "Hello World"
}
```

#### Read File
**GET** `/read-file?path=my-file.txt`

#### List Directory
**GET** `/list-directory?path=.`

#### Execute Command
**POST** `/execute-command`
```json
{
  "command": "ls -la",
  "workingDirectory": "."
}
```

#### Health Check
**GET** `/health`

## 📁 Project Structure

```
gemini-agent-server/
├── src/
│   └── server.ts          # Main server code
├── public/
│   └── index.html         # Web UI
├── dist/                  # Compiled JavaScript
├── test-api.rest          # API test file
├── install-gemini.sh      # Gemini CLI installer
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file (optional):

```bash
PORT=3000
GEMINI_API_KEY=your_key_here  # Optional, CLI handles auth
```

### Port Configuration

Default port is 3000. Change it:

```bash
PORT=8080 npm run dev
```

## 🧪 Testing

### Using REST Client (VS Code)

Open `test-api.rest` and click "Send Request" on any endpoint.

### Using curl

```bash
# Health check
curl http://localhost:3000/health

# Create folder
curl -X POST http://localhost:3000/create-folder \
  -H "Content-Type: application/json" \
  -d '{"path": "test-folder"}'

# Execute Gemini
curl -X POST http://localhost:3000/do-something \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a hello.txt file"}'
```

## 🎯 Key Capabilities

✅ **Terminal Integration**: Gemini CLI opens in new window  
✅ **File System Access**: Create, read, edit files and folders  
✅ **Live Execution**: Watch Gemini work in real-time  
✅ **Dual Mode**: Interactive terminal + headless API  
✅ **Tool-Enabled**: Uses Gemini's built-in file system tools  
✅ **Cross-Platform**: Linux, macOS, Windows support  
✅ **Web UI**: Beautiful, easy-to-use interface  
✅ **API Access**: Full REST API for automation  

## 🐛 Troubleshooting

### Terminal doesn't open
- Make sure Gemini CLI is installed: `gemini --version`
- Check if gnome-terminal is installed (Linux)
- Try running `./install-gemini.sh`

### Gemini can't create files
- Gemini CLI has file system tools enabled by default
- Check file permissions in working directory
- Make sure you're authenticated: `gemini auth`

### Port already in use
- Change port: `PORT=3001 npm run dev`
- Or kill existing process: `lsof -ti:3000 | xargs kill -9`

## 📚 Learn More

- [Gemini CLI Documentation](https://geminicli.com/docs)
- [File System Tools](https://geminicli.com/docs/tools/file-system/)
- [Headless Mode](https://geminicli.com/docs/cli/headless/)

## 🤝 Contributing

This is a demonstration project showing how to integrate Gemini CLI with a web UI and enable file system automation.

## 📄 License

MIT

---

**Made with ❤️ using Gemini CLI**
