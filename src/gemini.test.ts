import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { getCommitsFromGemini } from './gemini';
import child_process from 'node:child_process';
import * as promptModule from './prompt';

describe('getCommitsFromGemini', () => {
  let execSyncSpy: any;

  beforeEach(() => {
    execSyncSpy = vi.spyOn(child_process, 'execSync');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should parse simple JSON array response', () => {
    const mockResponse = {
      response: JSON.stringify([{ files: ['a.txt'], message: 'feat: add a' }]),
    };
    execSyncSpy.mockReturnValue(JSON.stringify(mockResponse));

    const result = getCommitsFromGemini('status', 'diff', 'log');

    expect(result).toEqual([{ files: ['a.txt'], message: 'feat: add a' }]);
  });

  it('should extract JSON from markdown code blocks', () => {
    const jsonStr = JSON.stringify([{ files: ['b.ts'], message: 'fix: b' }]);
    const mockResponse = {
      response: `Here is your JSON:\n\`\`\`json\n${jsonStr}\n\`\`\`\nHope this helps!`,
    };
    execSyncSpy.mockReturnValue(JSON.stringify(mockResponse));

    const result = getCommitsFromGemini('status', 'diff', 'log');

    expect(result).toEqual([{ files: ['b.ts'], message: 'fix: b' }]);
  });

  it('should throw an error if gemini returns an error object', () => {
    const mockResponse = { error: 'API rate limit exceeded' };
    execSyncSpy.mockReturnValue(JSON.stringify(mockResponse));

    expect(() => getCommitsFromGemini('status', 'diff', 'log')).toThrow('API rate limit exceeded');
  });

  it('should throw an error if parsing fails', () => {
    const mockResponse = { response: 'This is not valid JSON' };
    execSyncSpy.mockReturnValue(JSON.stringify(mockResponse));

    expect(() => getCommitsFromGemini('status', 'diff', 'log')).toThrow(/Failed to parse Gemini output as JSON/);
  });

  it('should properly escape single quotes in the generated prompt', () => {
    const mockResponse = { response: '[]' };
    execSyncSpy.mockReturnValue(JSON.stringify(mockResponse));

    const statusWithQuote = "M some'file.txt";
    getCommitsFromGemini(statusWithQuote, 'diff', 'log');

    const expectedCommandArgument = execSyncSpy.mock.calls[0][0];
    // Check that there is no unescaped single quote in the prompt portion
    // In our code we do: escapedPrompt = prompt.replace(/'/g, "'\\''");
    expect(expectedCommandArgument).toContain(`some'\\''file.txt`);
  });
});
