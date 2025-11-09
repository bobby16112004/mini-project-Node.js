import readline from 'readline';
import chalk from 'chalk';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let todos = [];

const showMenu = () => {
  console.log(chalk.green('\n=== TO-DO LIST MENU ==='));
  console.log('1. Add Task');
  console.log('2. View Tasks');
  console.log('3. Delete Task');
  console.log('4. Exit');
  rl.question('Choose an option: ', handleMenu);
};

const handleMenu = (option) => {
  switch (option.trim()) {
    case '1':
      rl.question('Enter your task: ', (task) => {
        todos.push(task);
        console.log(chalk.blue(`Task added: "${task}"`));
        showMenu();
      });
      break;
    case '2':
      if (todos.length === 0) {
        console.log(chalk.yellow('No tasks yet.'));
      } else {
        console.log(chalk.green('\nYour Tasks:'));
        todos.forEach((task, index) => {
          console.log(`${index + 1}. ${task}`);
        });
      }
      showMenu();
      break;
    case '3':
      if (todos.length === 0) {
        console.log(chalk.yellow('No tasks to delete.'));
        showMenu();
        break;
      }
      rl.question('Enter task number to delete: ', (num) => {
        const index = parseInt(num) - 1;
        if (index >= 0 && index < todos.length) {
          const removed = todos.splice(index, 1);
          console.log(chalk.red(`Deleted task: "${removed[0]}"`));
        } else {
          console.log(chalk.red('Invalid task number.'));
        }
        showMenu();
      });
      break;
    case '4':
      console.log(chalk.blue('Exiting...'));
      rl.close();
      break;
    default:
      console.log(chalk.red('Invalid option.'));
      showMenu();
  }
};

showMenu();
