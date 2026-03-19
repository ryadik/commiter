import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { printCommitGroups } from './ui';
import { CommitGroup } from './types';
import pc from 'picocolors';

describe('printCommitGroups', () => {
  let consoleLogSpy: any;

  beforeEach(() => {
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
  });

  it('should print a message if groups array is empty', () => {
    printCommitGroups([]);
    expect(consoleLogSpy).toHaveBeenCalledWith(pc.yellow('Не удалось сгенерировать ни одной группы.'));
  });

  it('should print commit groups and copy-paste commands', () => {
    const groups: CommitGroup[] = [
      {
        files: ['src/a.ts', 'src/b.ts'],
        message: 'feat: add feature A',
      },
    ];

    printCommitGroups(groups);

    // Verify it prints the group info
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Группа 1:'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('src/a.ts'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('src/b.ts'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('feat: add feature A'));

    // Verify it prints the valid git commands
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('git add src/a.ts src/b.ts && git commit -m "feat: add feature A"'));
  });

  it('should escape double quotes in the commit message command', () => {
    const groups: CommitGroup[] = [
      {
        files: ['src/c.ts'],
        message: 'fix: resolved "bug"',
      },
    ];

    printCommitGroups(groups);

    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('git add src/c.ts && git commit -m "fix: resolved \\"bug\\""'));
  });
});
