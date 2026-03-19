import { execSync } from 'node:child_process';
import { CommitGroup } from './types';
import { generatePrompt } from './prompt';

/**
 * Orchestrates the Gemini CLI to generate commit groups based on git context.
 *
 * @param {string} status - The current git status.
 * @param {string} diff - The current git diff.
 * @param {string} log - The recent git log history.
 * @returns {CommitGroup[]} An array of logical commit groups parsed from the LLM's response.
 * @throws {Error} If the Gemini CLI command fails or the response cannot be parsed.
 */
export function getCommitsFromGemini(status: string, diff: string, log: string): CommitGroup[] {
  const prompt = generatePrompt(status, diff, log);
  
  const escapedPrompt = prompt.replace(/'/g, "'\\''");
  
  const command = `gemini --prompt '${escapedPrompt}' --output-format json`;
  
  const result = execSync(command, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
  
  const data = JSON.parse(result);
  
  if (data.error) {
    throw new Error(typeof data.error === 'string' ? data.error : JSON.stringify(data.error));
  }
  
  const responseText = data.response || '';
  
  const match = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  const jsonStr = match ? match[1] : responseText.trim();
  
  try {
    return JSON.parse(jsonStr);
  } catch (err) {
    throw new Error('Failed to parse Gemini output as JSON: ' + jsonStr);
  }
}
