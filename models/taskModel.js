// src/models/taskModel.js
class TaskModel {
  constructor() {
    this.tasks = [
      { id: 1, title: "Learn Node.js", ownerId: "user456", completed: true },
      { id: 2, title: "Master MVC Architecture", ownerId: "user123", completed: false },
      { id: 3, title: "Secure the API", ownerId: "user123", completed: false },
      { id: 4, title: "Implement JWT", ownerId: "user456", completed: true },
      { id: 5, title: "Add Google OAuth", ownerId: "user123", completed: false },
      { id: 6, title: "Sanitize User Input", ownerId: "user456", completed: true },
      { id: 7, title: "Apply Rate Limiting", ownerId: "user123", completed: false },
      { id: 8, title: "Handle Global Errors", ownerId: "user456", completed: true },
      { id: 9, title: "Refactor to Classes", ownerId: "user123", completed: false },
      { id: 10, title: "Deploy to Production", ownerId: "user456", completed: false }
    ];
  }

  findAllByOwner(ownerId) {
    return this.tasks.filter(t => t.ownerId === ownerId);
  }

  create(data) {
    const newTask = { id: Date.now(), ...data, completed: false };
    this.tasks.push(newTask);
    return newTask;
  }

  findById(id) {
    return this.tasks.find(t => t.id === parseInt(id));
  }

  // i added update method to complete CRUD operations
  update(id, data) {
    const taskIndex = this.tasks.findIndex(t => t.id === parseInt(id));
    if (taskIndex === -1) return null;

    // Merge old data with new data (excluding id and ownerId for security)
    const { id: _, ownerId: __, ...updateData } = data; 
    this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updateData };
    
    return this.tasks[taskIndex];
  }

  delete(id) {
    const index = this.tasks.findIndex(t => t.id === parseInt(id));
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return true;
    }
    return false;
  }
}

export const Task = new TaskModel();