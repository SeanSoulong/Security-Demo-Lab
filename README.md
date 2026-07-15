# Security Demo Lab — A01: Broken Access Control

An educational React.js application built with Vite and Tailwind CSS that covers the **OWASP Top 10 A01: Broken Access Control** vulnerability category.

## 🎯 Purpose

This module provides developer education on broken access control vulnerabilities — the **#1 most critical** web application security risk according to the OWASP Top 10.

> ⚠️ **Educational Notice**: This project is for security awareness and developer education only. Code examples are illustrative and are NOT functional implementations.

## 🛠️ Tech Stack

- **React 19** — UI framework
- **Vite 6** — Build tool
- **Tailwind CSS 4** — Utility-first CSS
- **Lucide React** — Icon library
- **ESLint 9** — Code quality

## 📁 Project Structure

```
Security-Demo-Lab/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Top navigation with theme toggle
│   │   ├── Sidebar.jsx      # Collapsible sidebar with scroll-spy
│   │   ├── SectionCard.jsx  # Reusable card with variants
│   │   ├── CodeBlock.jsx    # Syntax display with unsafe/secure badges
│   │   ├── RiskBadge.jsx    # Severity level indicator
│   │   └── Footer.jsx       # Educational notice footer
│   ├── pages/
│   │   └── BrokenAccessControl.jsx  # Main educational page
│   ├── data/
│   │   └── content.js       # All educational content data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint
```

## 📚 Content Sections

| Section | Description |
|---------|-------------|
| **Hero** | Overview with severity badge and key statistics |
| **What Is It?** | Explanation of broken access control vulnerabilities |
| **Attack Scenarios** | Common exploitation patterns in plain language |
| **Unsafe Pattern** | Non-runnable code showing vulnerable patterns |
| **Secure Pattern** | Recommended implementation approach |
| **Best Practices** | Six essential security measures |
| **Detection** | Methods to identify access control flaws |
| **Checklist** | Developer verification checklist |
| **References** | Official OWASP and NIST resources |

## 📄 License

MIT — Educational use only.
