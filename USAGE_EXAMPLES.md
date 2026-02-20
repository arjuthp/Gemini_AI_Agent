# Gemini Agent - Usage Examples

## 🌐 Web Navigation

### Open Websites
- `open instagram` - Opens Instagram
- `open youtube` - Opens YouTube  
- `open github` - Opens GitHub homepage
- `open twitter` - Opens Twitter/X
- `open brave` - Opens Brave browser

### GitHub Actions
- `open my github and make a new repository` - Opens GitHub new repo page
- `open github and create repo named my-project` - Opens GitHub new repo page

### Custom URLs
- `open https://example.com` - Opens any URL
- `open www.reddit.com` - Opens URLs with www prefix

## 📁 File System Operations

### Create Folders
- `create folder named my-project` - Creates folder in current directory
- `make a new directory called "test-app"` - Creates folder with quotes
- `create folder my-app in ~/Documents` - Creates folder in specific path
- `go to ~/Documents/ai automation and create folder named test-project` - Navigate and create

### Create Files
- `create file named index.html` - Creates file in current directory
- `make a new file called "app.js"` - Creates file with quotes
- `go to ~/projects and create file named README.md` - Navigate and create file

### Navigate Directories
- `go to ~/Documents/ai automation` - Opens directory in file manager
- `navigate to /home/kali/projects` - Opens directory
- `cd to ~/Downloads` - Opens directory

### List Files
- `list all files` - Lists files in current directory
- `list directory contents` - Shows directory listing

## 🖥️ Terminal Operations

### Open Gemini CLI
- `open gemini cli` - Opens Gemini CLI in new terminal window
- `launch gemini cli` - Opens Gemini CLI in new terminal window
- `start gemini cli` - Opens Gemini CLI in new terminal window

## 🎯 Complex Commands

### Multi-Step Actions
- `go to ~/Documents/ai automation and make folder named new-project` - Navigate to specific directory and create folder
- `create folder backend in /home/kali/projects` - Create folder in specific location
- `open my github and create a new repository named gemini-agent` - Open GitHub new repo page

## 💡 Tips

1. The Gemini CLI will execute in the background (you'll see output in server terminal)
2. Actions are performed regardless of Gemini API rate limits
3. Use quotes for names with spaces: `create folder "my new project"`
4. Paths can be absolute (`/home/kali/...`) or relative (`~/Documents/...`)
5. Multiple actions can be triggered from one prompt

## 🔧 Model Selection

Choose from 5 Gemini models in the dropdown:
- `gemini-exp-1206` - Experimental model
- `gemini-2.0-flash-exp` - Latest experimental
- `gemini-1.5-flash` - Recommended (fast & reliable)
- `gemini-1.5-pro` - Most capable
- `gemini-1.5-flash-8b` - Fastest

Switch models if you hit rate limits!
