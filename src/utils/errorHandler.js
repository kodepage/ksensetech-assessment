const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'An unexpected error occurred.',
    message: err.message,
  });
};

module.exports = errorHandler;