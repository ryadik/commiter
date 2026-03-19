"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGitStatus = getGitStatus;
exports.getGitDiff = getGitDiff;
exports.getGitLog = getGitLog;
const node_child_process_1 = require("node:child_process");
function getGitStatus() {
    try {
        return (0, node_child_process_1.execSync)('git status --short', { encoding: 'utf-8' }).trim();
    }
    catch (error) {
        throw new Error('Failed to get git status. Are you in a git repository?');
    }
}
function getGitDiff() {
    try {
        // Diff both staged and unstaged changes
        return (0, node_child_process_1.execSync)('git diff HEAD', { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 }).trim();
    }
    catch (error) {
        throw new Error('Failed to get git diff.');
    }
}
function getGitLog() {
    try {
        return (0, node_child_process_1.execSync)('git log -n 10 --oneline', { encoding: 'utf-8' }).trim();
    }
    catch (error) {
        return ''; // It might be a new repo without commits
    }
}
//# sourceMappingURL=git.js.map