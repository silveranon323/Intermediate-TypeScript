const { addTask, listTasks, updateStatus, deleteTask } = require("./taskManager");
const [, , command, ...args] = process.argv;

switch (command) {
    case "add":
        addTask(args.join(" "));
        break;
    case "list":
        listTasks();
        break;
    case "update":
        updateStatus(Number(args[0]), args[1] as any);
        break;
    case "delete":
        deleteTask(Number(args[0]));
        break;



    default:
        console.log(`
Commands:
  add "task name"
  list
  update <id> <todo|in-progress|done>
  delete <id>
        `);
}
