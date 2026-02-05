const Task = require('../models/Task');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.createTask = catchAsync(async (req, res, next) => {
  const { title, completed } = req.body;
  if (!title) {
    return next(new AppError('Task title is required', 400));
  }

  const task = await Task.create({
    title,
    completed: !!completed,
    user: req.user._id
  });

  res.status(201).json({ status: 'success', data: { task } });
});

exports.getTasks = catchAsync(async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ status: 'success', results: tasks.length, data: { tasks } });
});

exports.deleteTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) {
    return next(new AppError('Task not found or not authorized', 404));
  }

  await task.deleteOne();
  res.status(204).json({ status: 'success', data: null });
});
