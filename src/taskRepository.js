const fs = require("fs/promises");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const filePath = path.join(dataDir, "tasks.json");

async function loadTasks() {
	try {
		const data = await fs.readFile(filePath, "utf8");
		return JSON.parse(data);
	} catch (err) {
		if (err.code === "ENOENT") {
			await fs.mkdir(dataDir, { recursive: true });
			await fs.writeFile(filePath, JSON.stringify([], null, 2));
			return [];
		}
		throw err;
	}
}

async function saveTasks(tasks) {
	await fs.mkdir(dataDir, { recursive: true });
	await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

module.exports = { loadTasks, saveTasks };