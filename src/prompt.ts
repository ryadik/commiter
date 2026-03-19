/**
 * Generates the instruction prompt for the Gemini LLM based on git context.
 *
 * @param {string} status - The output of the git status command.
 * @param {string} diff - The output of the git diff command.
 * @param {string} log - The recent git log history to determine commit style.
 * @returns {string} The fully constructed prompt string ready to be sent to the LLM.
 */
export function generatePrompt(status: string, diff: string, log: string): string {
  return `Ты профессиональный инженер-программист. Твоя задача — помочь мне закоммитить текущие изменения.

У меня есть набор измененных файлов. Тебе нужно проанализировать их, разбить на логические группы (один коммит на группу) и написать осмысленный и лаконичный текст коммита для каждой группы.

Стиль коммитов должен соответствовать истории предыдущих коммитов проекта (если история есть). Если истории нет, используй стандартные Conventional Commits (feat, fix, refactor, chore, docs, и т.д.).

### ВХОДНЫЕ ДАННЫЕ ###
**Git Status:**
${status}

**Git Diff:**
${diff}

**Git Log (история для понимания стилистики):**
${log || 'Нет истории коммитов.'}

### ЗАДАЧА ###
1. Изучи изменения и раздели их на смысловые группы. Если все изменения относятся к одной задаче — сделай одну группу.
2. Для каждой группы напиши сообщение коммита в соответствии с историей.
3. Верни результат СТРОГО в формате JSON без каких-либо дополнительных слов, форматирования, приветствий или markdown-блоков (или, если используешь markdown, то строго \`\`\`json ... \`\`\`).

Формат JSON должен быть массивом объектов:
[
  {
    "files": ["путь/к/файлу1", "путь/к/файлу2"],
    "message": "текст коммита для этой группы"
  }
]

Пожалуйста, будь точным, проверь, что каждый файл из статуса прикреплен к какой-либо группе.`;
}
