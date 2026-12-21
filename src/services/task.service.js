
const store = require("../data/tasks");

function getAllTasks() {
  return store.getTasks();
}

function getTaskById(id) {
  return store.getTasks().find(task => task.id === id);
}

function createTask(data) {
  const tasks = store.getTasks();

  const task = {
    id: tasks.length
      ? Math.max(...tasks.map(t => t.id)) + 1
      : 1,
    title: data.title.trim(),
    description: data.description || "",
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  return task;
}

function updateTask(id, data) {
  const tasks = store.getTasks();
  const index = tasks.findIndex(task => task.id === id);

  if (index === -1) return null;

  tasks[index] = {
    ...tasks[index],
    ...data,
    title: data.title !== undefined
      ? data.title.trim()
      : tasks[index].title
  };

  return tasks[index];
}

function deleteTask(id) {
  const tasks = store.getTasks();
  const index = tasks.findIndex(task => task.id === id);

  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};

