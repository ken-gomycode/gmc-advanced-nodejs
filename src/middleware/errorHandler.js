const AppError = require('../utils/appError');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || 'error';

  if (!err.isOperational) {
    console.error('Unexpected error:', err);
  }

  res.status(statusCode).json({
    status,
    message: err.message || 'Internal Server Error'
  });
};

const notFound = (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
};

module.exports = { errorHandler, notFound };
