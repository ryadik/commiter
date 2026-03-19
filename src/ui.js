"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.printCommitGroups = printCommitGroups;
const picocolors_1 = __importDefault(require("picocolors"));
const types_1 = require("./types");
function printCommitGroups(groups) {
    console.log(picocolors_1.default.bold(picocolors_1.default.cyan('\n🚀 Сгенерированные группы коммитов:\n')));
    if (!groups || groups.length === 0) {
        console.log(picocolors_1.default.yellow('Не удалось сгенерировать ни одной группы.'));
        return;
    }
    groups.forEach((group, index) => {
        console.log(picocolors_1.default.bold(picocolors_1.default.magenta(`Группа ${index + 1}:`)));
        console.log(picocolors_1.default.blue(`  Файлы:`));
        group.files.forEach(f => console.log(picocolors_1.default.dim(`    - ${f}`)));
        console.log(picocolors_1.default.green(`  Сообщение:`));
        console.log(`    ${group.message}\n`);
        const escapedMessage = group.message.replace(/"/g, '\\"');
        const gitAdd = `git add ${group.files.join(' ')}`;
        const gitCommit = `git commit -m "${escapedMessage}"`;
        console.log(picocolors_1.default.yellow(`  Команда для копирования:`));
        console.log(`    ${gitAdd} && ${gitCommit}\n`);
    });
    console.log(picocolors_1.default.dim('Скопируйте нужные команды и выполните их в терминале.'));
}
//# sourceMappingURL=ui.js.map