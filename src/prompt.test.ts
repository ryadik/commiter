import { describe, it, expect } from 'vitest';
import { generatePrompt } from './prompt';

describe('generatePrompt', () => {
  it('should include the provided status, diff, and log in the prompt', () => {
    const status = 'M src/index.ts';
    const diff = '+ console.log("hello");\n- console.log("hi");';
    const log = 'abc1234 fix: minor issue';

    const prompt = generatePrompt(status, diff, log);

    expect(prompt).toContain(status);
    expect(prompt).toContain(diff);
    expect(prompt).toContain(log);
  });

  it('should provide a default message if log is empty', () => {
    const status = 'M src/index.ts';
    const diff = '+ console.log("hello");';
    const log = '';

    const prompt = generatePrompt(status, diff, log);

    expect(prompt).toContain('Нет истории коммитов.');
  });

  it('should enforce JSON output in instructions', () => {
    const prompt = generatePrompt('status', 'diff', 'log');

    expect(prompt).toContain('СТРОГО в формате JSON');
    expect(prompt).toContain('"files":');
    expect(prompt).toContain('"message":');
  });
});
