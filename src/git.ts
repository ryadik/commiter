import { execSync } from 'node:child_process';

/**
 * Executes a git status command and returns the short format string.
 *
 * @returns {string} The trimmed output of 'git status --short'.
 * @throws {Error} If the command fails, typically indicating the current directory is not a git repository.
 */
export function getGitStatus(): string {
  try {
    return execSync('git status --short', { encoding: 'utf-8' }).trim();
  } catch (error) {
    throw new Error('Failed to get git status. Are you in a git repository?');
  }
}

/**
 * Executes a git diff command for both staged and unstaged changes.
 *
 * @returns {string} The trimmed output of 'git diff HEAD'.
 * @throws {Error} If the command fails.
 */
export function getGitDiff(): string {
  try {
    return execSync('git diff HEAD', { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 }).trim();
  } catch (error) {
    throw new Error('Failed to get git diff.');
  }
}

/**
 * Executes a git log command to retrieve the last 10 commit messages.
 *
 * @returns {string} The trimmed output of 'git log -n 10 --oneline', or an empty string if the repository has no commits yet.
 */
export function getGitLog(): string {
  try {
    return execSync('git log -n 10 --oneline', { encoding: 'utf-8' }).trim();
  } catch (error) {
    return '';
  }
}
