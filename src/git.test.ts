import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { getGitStatus, getGitDiff, getGitLog } from './git';
import child_process from 'node:child_process';

describe('git utils', () => {
  let execSyncSpy: any;

  beforeEach(() => {
    execSyncSpy = vi.spyOn(child_process, 'execSync');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getGitStatus', () => {
    it('should return trimmed git status', () => {
      execSyncSpy.mockReturnValue(' M file.txt \n');
      const status = getGitStatus();
      expect(execSyncSpy).toHaveBeenCalledWith('git status --short', expect.any(Object));
      expect(status).toBe('M file.txt');
    });

    it('should throw a custom error if git command fails', () => {
      execSyncSpy.mockImplementation(() => {
        throw new Error('Command failed');
      });
      expect(() => getGitStatus()).toThrow('Failed to get git status. Are you in a git repository?');
    });
  });

  describe('getGitDiff', () => {
    it('should return trimmed git diff', () => {
      execSyncSpy.mockReturnValue(' diff content \n');
      const diff = getGitDiff();
      expect(execSyncSpy).toHaveBeenCalledWith('git diff HEAD', expect.any(Object));
      expect(diff).toBe('diff content');
    });

    it('should throw a custom error if git command fails', () => {
      execSyncSpy.mockImplementation(() => {
        throw new Error('Command failed');
      });
      expect(() => getGitDiff()).toThrow('Failed to get git diff.');
    });
  });

  describe('getGitLog', () => {
    it('should return trimmed git log', () => {
      execSyncSpy.mockReturnValue(' log content \n');
      const log = getGitLog();
      expect(execSyncSpy).toHaveBeenCalledWith('git log -n 10 --oneline', expect.any(Object));
      expect(log).toBe('log content');
    });

    it('should return empty string if git log fails (e.g. new repo)', () => {
      execSyncSpy.mockImplementation(() => {
        throw new Error('Command failed');
      });
      expect(getGitLog()).toBe('');
    });
  });
});
