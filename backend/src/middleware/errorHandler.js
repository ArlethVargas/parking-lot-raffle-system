const errorHandler = (err, res) => {
  if (err) console.error(err.stack || err);
  res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
};

module.exports = errorHandler;
