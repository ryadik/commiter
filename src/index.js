#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const git_1 = require("./git");
const gemini_1 = require("./gemini");
const ui_1 = require("./ui");
const picocolors_1 = __importDefault(require("picocolors"));
const program = new commander_1.Command();
program
    .name('commiter')
    .description('AI-утилита для генерации осмысленных git коммитов с использованием Gemini CLI')
    .version('1.0.0')
    .action(() => {
    try {
        console.log(picocolors_1.default.dim('Сбор контекста из git...'));
        const status = (0, git_1.getGitStatus)();
        if (!status) {
            console.log(picocolors_1.default.yellow('Нет изменений для коммита.'));
            process.exit(0);
        }
        const diff = (0, git_1.getGitDiff)();
        const log = (0, git_1.getGitLog)();
        console.log(picocolors_1.default.dim('Анализ изменений с помощью Gemini CLI...'));
        const groups = (0, gemini_1.getCommitsFromGemini)(status, diff, log);
        (0, ui_1.printCommitGroups)(groups);
    }
    catch (err) {
        console.error(picocolors_1.default.red('\n❌ Ошибка:'), err.message);
        process.exit(1);
    }
});
program.parse();
//# sourceMappingURL=index.js.map