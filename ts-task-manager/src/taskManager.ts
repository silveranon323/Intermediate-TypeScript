import fs, { readSync } from "fs";
import type { Task, Status } from "./types.js"

const FILE_PATH = "./data/tasks.json";

function readTasks(): Task[]{
    const data = fs.readFileSync(FILE_PATH,"utf-8")

    return JSON.parse(data);
}

function writeTasks(tasks:Task[]) : void {
    fs.writeFileSync(FILE_PATH,JSON.stringify(tasks,null,2));
}

export function addTask(title:string):void{
    const tasks = readTasks();
    const newTask:Task={
        id:Date.now(),
        title,
        status:"todo",
    };
    tasks.push(newTask);
    writeTasks(tasks);
    console.log("Task Added");
}

export function listTasks():void{
    const tasks=readTasks();
    tasks.forEach((task)=>{
        console.log(`${task.id} | ${task.title} | ${task.status}`);
    });
}

export function updateStatus(id:number,status:Status):void{
    const tasks=readTasks();
    const task=tasks.find((t)=>t.id===id);
    if(!task) {
        console.log("Task not found!");
        return;
    }
    task.status=status;
    writeTasks(tasks);
    console.log("Task updated.")
    
}

export function deleteTask(id:number):void{
    const tasks=readTasks();
    const filtered= tasks.filter((t)=> t.id!==id);
    writeTasks(filtered);
    console.log("Task deleted.")
}