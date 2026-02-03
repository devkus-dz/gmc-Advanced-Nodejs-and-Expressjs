// src/controllers/taskController.js
import { Task } from '../models/taskModel.js';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

class TaskController {
  getMyTasks = catchAsync(async (req, res, next) => {
    const data = Task.findAllByOwner(req.user.id);
    res.status(200).json({ status: 'success', results: data.length, data });
  });

  createTask = catchAsync(async (req, res, next) => {
    if (!req.body.title) return next(new AppError('Title is required', 400));
    const newTask = Task.create({ title: req.body.title, ownerId: req.user.id });
    res.status(201).json({ status: 'success', data: newTask });
  });

  // NEW METHOD: Update Task
  updateTask = catchAsync(async (req, res, next) => {
    const task = Task.findById(req.params.id);

    if (!task) return next(new AppError('No task found with that ID', 404));

    // Access Control: Only owner can update
    if (task.ownerId !== req.user.id) {
      return next(new AppError('You do not have permission to edit this task', 403));
    }

    const updatedTask = Task.update(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: updatedTask });
  });

  deleteTask = catchAsync(async (req, res, next) => {
    const task = Task.findById(req.params.id);
    if (!task) return next(new AppError('No task found with that ID', 404));

    if (task.ownerId !== req.user.id) {
      return next(new AppError('You do not have permission to delete this', 403));
    }

    Task.delete(req.params.id);
    res.status(204).json({ status: 'success', data: null });
  });
}

export const taskController = new TaskController();