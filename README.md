<div align="center">

# anyResume-AI

**AI-Powered Smart Resume Builder & Interview Assistant**

Build professional resumes with drag-and-drop editing, real-time AI optimization, 50+ templates, JD matching, mock interviews, and multi-format export.

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)](https://www.typescriptlang.org/)
[![NPM](https://img.shields.io/badge/Package%20Manager-npm-red)](https://www.npmjs.com/)

</div>

---

## 🌟 Key Features

### 📄 Interactive Resume Builder
- **Visual Drag & Drop**: Easily rearrange, add, or delete resume sections.
- **Inline Editing**: Live canvas editing with real-time preview feedback.
- **50+ Professional Templates**: ATS-Friendly, Classic, Modern, Minimal, Creative, Two-Column, Executive, Coder, and more.
- **Custom Themes**: Tailor font sizing, margins, line spacing, primary/accent colors.

### 🤖 AI Capabilities
- **Conversational Resume Optimization**: Interactive AI assistant to improve phrasing, action verbs, and bullet point impact.
- **Automated Grammar & Style Checks**: Detect & auto-fix grammar errors and weak statements.
- **JD Matching & Analysis**: Evaluate resume alignment against targeted Job Descriptions and receive match scores with recommendations.
- **AI Mock Interview Room**: Role-play interviews tailored to your target job, followed by detailed performance evaluation reports.

### 🔒 Security & Privacy
- **Client-Side API Key Storage**: Provider API keys remain in your browser storage or self-hosted configuration.
- **SSRF Protection**: Strict host & protocol validation preventing internal network probing.
- **Salted Password Protection**: Secure password-protected public resume sharing link options.
- **CSS Sanitization**: Guarded theme customizers preventing style injection vulnerabilities.

### 📤 Multi-Format Export & Sharing
- **PDF Export**: Pixel-perfect vector PDF exports.
- **DOCX & HTML Export**: Download structured Word documents or clean web layouts.
- **Password Share Links**: Generate shareable resume links with optional access passcodes.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v10.0.0 or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/HarryMofoka/anyResume-AI.git
   cd anyResume-AI
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

---

## 🛠️ Scripts

- `npm run dev`: Start the Next.js development server with Turbopack.
- `npm run build`: Build the production application.
- `npm run start`: Start the production server.
- `npm run lint`: Run ESLint checks.
- `npm run type-check`: Run TypeScript compiler type validation.
- `npm run test`: Execute test suites with Vitest.

---

## 🐳 Docker Deployment

You can deploy **anyResume-AI** using Docker:

```bash
docker build -t anyresume-ai .
docker run -d -p 3000:3000 --name anyresume-ai anyresume-ai
```

---

## 📄 License

Distributed under the Apache 2.0 License. See `LICENSE` for more information.
