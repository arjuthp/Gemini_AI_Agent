#!/bin/bash

echo "🚀 Installing Gemini CLI..."

# Check if curl is available
if ! command -v curl &> /dev/null; then
    echo "❌ curl is required but not installed. Please install curl first."
    exit 1
fi

# Detect OS
OS="$(uname -s)"
case "${OS}" in
    Linux*)     MACHINE=Linux;;
    Darwin*)    MACHINE=Mac;;
    CYGWIN*)    MACHINE=Cygwin;;
    MINGW*)     MACHINE=MinGw;;
    *)          MACHINE="UNKNOWN:${OS}"
esac

echo "🔍 Detected OS: ${MACHINE}"

# Install based on OS
if [[ "$MACHINE" == "Linux" ]]; then
    echo "📦 Installing Gemini CLI for Linux..."
    curl -fsSL https://geminicli.com/install.sh | bash
elif [[ "$MACHINE" == "Mac" ]]; then
    echo "📦 Installing Gemini CLI for macOS..."
    if command -v brew &> /dev/null; then
        echo "🍺 Using Homebrew..."
        brew install geminicli
    else
        echo "📥 Using curl installer..."
        curl -fsSL https://geminicli.com/install.sh | bash
    fi
else
    echo "❌ Unsupported OS: ${MACHINE}"
    echo "Please visit https://geminicli.com/docs/installation for manual installation instructions."
    exit 1
fi

# Verify installation
echo "✅ Verifying installation..."
if command -v gemini &> /dev/null; then
    echo "🎉 Gemini CLI installed successfully!"
    echo "📋 Version: $(gemini --version)"
    echo ""
    echo "🔧 Next steps:"
    echo "1. Run 'gemini auth' to authenticate"
    echo "2. Start the server with 'npm run dev'"
    echo "3. Test the API endpoints"
else
    echo "❌ Installation failed. Please check the output above for errors."
    echo "💡 You may need to restart your terminal or run 'source ~/.bashrc'"
    exit 1
fi me 