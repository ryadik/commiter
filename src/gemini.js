"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCommitsFromGemini = getCommitsFromGemini;
const node_child_process_1 = require("node:child_process");
const types_1 = require("./types");
const prompt_1 = require("./prompt");
function getCommitsFromGemini(status, diff, log) {
    const prompt = (0, prompt_1.generatePrompt)(status, diff, log);
    // Escape prompt for shell usage
    const escapedPrompt = prompt.replace(/'/g, "'\\''");
    const command = `gemini --prompt '${escapedPrompt}' --output-format json`;
    const result = (0, node_child_process_1.execSync)(command, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
    const data = JSON.parse(result);
    if (data.error) {
        throw new Error(typeof data.error === 'string' ? data.error : JSON.stringify(data.error));
    }
    const responseText = data.response || '';
    // Extract JSON array from markdown or plain text
    const match = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    const jsonStr = match ? match[1] : responseText.trim();
    try {
        return JSON.parse(jsonStr);
    }
    catch (err) {
        throw new Error('Failed to parse Gemini output as JSON: ' + jsonStr);
    }
}
//# sourceMappingURL=gemini.js.map