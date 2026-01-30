
# Task Tracker CLI

A simple command line application built with Node.js to manage tasks.
It allows users to add tasks, list tasks, mark tasks as completed, delete tasks, and filter tasks by status or priority.
All task data is stored persistently in a JSON file.

## Setup
1. Make sure you have Node.js installed
2. Open a terminal and navigate to the project root folder (where `index.js` is located)
3. Run commands using `node index.js`

## Commands

Add a new task:
```bash
node index.js add "Buy milk" --priority high

List all tasks:

node index.js list

List completed tasks only:

node index.js list --completed

List pending tasks only:

node index.js list --pending

List tasks by priority:

node index.js list --priority high

Mark a task as completed:

node index.js done 2

Delete a task:

node index.js delete 2

Sample output:

✅ Added #1: "Buy milk" [high]
Tasks:
#1 | ⏳ pending | high | Buy milk

---

