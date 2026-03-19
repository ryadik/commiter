import pc from 'picocolors';
import { CommitGroup } from './types';

/**
 * Formats and prints the generated commit groups to the terminal.
 * It also constructs and displays a copy-pasteable git command for each group.
 *
 * @param {CommitGroup[]} groups - The array of commit groups to display.
 * @returns {void}
 */
export function printCommitGroups(groups: CommitGroup[]): void {
  console.log(pc.bold(pc.cyan('\n🚀 Сгенерированные группы коммитов:\n')));
  
  if (!groups || groups.length === 0) {
    console.log(pc.yellow('Не удалось сгенерировать ни одной группы.'));
    return;
  }

  groups.forEach((group, index) => {
    console.log(pc.bold(pc.magenta(`Группа ${index + 1}:`)));
    
    console.log(pc.blue(`  Файлы:`));
    group.files.forEach(f => console.log(pc.dim(`    - ${f}`)));
    
    console.log(pc.green(`  Сообщение:`));
    console.log(`    ${group.message}\n`);
    
    const escapedMessage = group.message.replace(/"/g, '\\"');
    const gitAdd = `git add ${group.files.join(' ')}`;
    const gitCommit = `git commit -m "${escapedMessage}"`;
    
    console.log(pc.yellow(`  Команда для копирования:`));
    console.log(`    ${gitAdd} && ${gitCommit}\n`);
  });
  
  console.log(pc.dim('Скопируйте нужные команды и выполните их в терминале.'));
}
