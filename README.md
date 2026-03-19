# commiter 🚀

A polished, AI-powered CLI utility designed to automatically generate semantic, logically-grouped git commits using the Gemini CLI.

[🇷🇺 Читать на русском](README.ru.md)

## Features

- **Context-Aware:** Deeply analyzes your working directory's `git status`, `git diff`, and `git log` to generate highly relevant commit messages.
- **Style Consistency:** Learns from your recent commits and mimics your project's existing commit style (or defaults to Conventional Commits).
- **Intelligent Grouping:** Automatically categorizes your current changes into distinct, logical groups if they encompass multiple different tasks or contexts.
- **Headless Gemini CLI:** Transparently orchestrates the Gemini CLI directly from your terminal to fetch insights without leaving your workspace.
- **Ready-to-Use Commands:** Not only suggests the commit messages but also generates ready-to-copy `git add && git commit` terminal commands.

## Requirements

- Node.js >= 18
- [Gemini CLI](https://github.com/google/gemini-cli) installed, configured, and accessible in your shell.
- A functional Git environment.

## Installation

Install globally using `npm` to make the `commiter` command available system-wide:

```bash
npm install -g .
```

For local development and testing:

```bash
npm install
npm run build
npm link
```

## Usage

Simply run `commiter` in the root of any git repository containing uncommitted changes.

```bash
commiter
```

The output will neatly present the commit groups alongside handy copy-paste commands, saving you time and mental effort.

## Architecture

This tool adheres to modern software engineering best practices:
- **TypeScript:** Fully strongly typed architecture ensuring safe runtime operations.
- **Vitest:** Extremely fast, modern testing framework covering the entire business logic.
- **Commander.js:** Robust, industry-standard CLI argument parsing.
- **Modular Design:** Clear separation of concerns between Git interactions, LLM integrations, prompt engineering, and UI formatting.

## License

This project is licensed under the [MIT License](LICENSE).
