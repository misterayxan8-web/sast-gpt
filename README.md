# 🛡️ AI-Powered SAST Tool

A modern, educational Static Application Security Testing (SAST) tool powered by AI. Built with Next.js 16 and OpenAI's GPT-4o to help developers learn about security vulnerabilities through interactive code analysis.

![AI-Powered SAST Tool](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)

## Features

### Security Analysis
- **AI-Powered Detection**: Leverages OpenAI's GPT-4o to identify security vulnerabilities
- **Educational Focus**: Explains WHY code is vulnerable and HOW to fix it
- **Multiple Severity Levels**: Color-coded High/Medium/Low risk indicators

### Developer Experience
- **Monaco Editor**: Professional code editing with syntax highlighting
- **Diff View**: Side-by-side comparison showing original vs. fixed code (GitHub PR style)
- **Live Analysis**: Real-time security scanning with loading animations
- **Dark Mode**: Professional cybersecurity aesthetic with slate/zinc color palette

### BYOK (Bring Your Own Key)
- **No Backend Costs**: Users provide their own OpenAI API key
- **Privacy First**: API keys stored locally in browser (localStorage)
- **Secure**: Never transmitted to our servers, only to OpenAI

## 🚀 Getting Started

### Prerequisites
- Node.js 22+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd sast-gpt

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Start the production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

### 1. Configure API Key
1. Click the **Settings** button in the header
2. Paste your OpenAI API key (starts with `sk-`)
3. Click **Save Key**

### 2. Analyze Code
1. Paste or edit code in the left panel
2. Click **Analyze Code**
3. Wait for the AI to scan

### 3. Review Results
- **The Fix (Diff View)**: See exactly what changed (red = removed, green = added)
- **Security Analysis (The "Why")**: Read educational cards explaining each vulnerability

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Editor**: Monaco Editor (VS Code's editor)
- **Icons**: Lucide React
- **AI**: OpenAI API (GPT-4o)
- **State**: React Context API

## Key Components

### OpenAI Prompt Engineering
The system uses a carefully crafted prompt that acts as a "Senior Cybersecurity Mentor":
- Returns **strict JSON only** (no markdown)
- Fixes **only security vulnerabilities** (preserves logic)
- Provides **educational explanations** for students
- Includes severity levels and fix strategies

### Security Analysis Cards
Each vulnerability includes:
- **Issue Name**: e.g., "SQL Injection"
- **Severity**: High/Medium/Low with color coding
- **The Threat**: Why the original code is dangerous
- **The Fix**: How the patched code prevents the issue

## Design Philosophy

### Cybersecurity Aesthetic
- **Dark Theme**: Slate/zinc color palette
- **High Contrast**: Clear visibility for code diffs
- **Professional**: Clean, modern interface
- **Accessible**: Semantic HTML and ARIA labels

### Color Coding
- 🔴 **High Severity**: Red (`border-red-500`)
- 🟡 **Medium Severity**: Yellow (`border-yellow-500`)
- 🔵 **Low Severity**: Blue (`border-blue-500`)

## Security & Privacy

- API keys stored in browser's `localStorage` only
- Keys never sent to our servers
- Direct communication with OpenAI API
- No data persistence on backend
- Client-side validation

## Educational Value

Perfect for:
- **Students** learning secure coding practices
- **Developers** wanting to understand vulnerabilities
- **University portfolios** showcasing full-stack + AI skills
- **Security training** with real-world examples

## Example Vulnerabilities Detected

- SQL Injection
- Cross-Site Scripting (XSS)
- Command Injection
- Path Traversal
- Insecure Deserialization
- And more...

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [OpenAI](https://openai.com/)
- Editor by [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- Icons from [Lucide](https://lucide.dev/)