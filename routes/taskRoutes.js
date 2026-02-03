// src/routes/taskRoutes.js
import express from 'express';
import { taskController } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); 

router.route('/')
  .get(taskController.getMyTasks)
  .post(taskController.createTask);

router.route('/:id')
  .patch(taskController.updateTask)
  .delete(taskController.deleteTask);

export default router;