#!/usr/bin/env node
import { Command } from 'commander';
import { getGitDiff, getGitLog, getGitStatus } from './git';
import { getCommitsFromGemini } from './gemini';
import { printCommitGroups } from './ui';
import pc from 'picocolors';

const program = new Command();

/**
 * Main execution block for the CLI application.
 * Parses arguments and triggers the analysis and output workflow.
 */
program
  .name('commiter')
  .description('AI-утилита для генерации осмысленных git коммитов с использованием Gemini CLI')
  .version('1.0.0')
  .action(() => {
    try {
      console.log(pc.dim('Сбор контекста из git...'));
      const status = getGitStatus();
      
      if (!status) {
        console.log(pc.yellow('Нет изменений для коммита.'));
        process.exit(0);
      }
      
      const diff = getGitDiff();
      const log = getGitLog();
      
      console.log(pc.dim('Анализ изменений с помощью Gemini CLI...'));
      const groups = getCommitsFromGemini(status, diff, log);
      
      printCommitGroups(groups);
    } catch (err: any) {
      console.error(pc.red('\n❌ Ошибка:'), err.message);
      process.exit(1);
    }
  });

program.parse();
