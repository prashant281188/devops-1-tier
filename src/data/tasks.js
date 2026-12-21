
let tasks = [
  {
    id: 1,
    title: "Learn Docker",
    description: "Understand Docker fundamentals",
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Learn CI/CD",
    description: "Understand automated deployment",
    completed: false,
    createdAt: new Date().toISOString()
  }
];

module.exports = {
  getTasks: () => tasks,
  setTasks: (newTasks) => {
    tasks = newTasks;
  }
};

