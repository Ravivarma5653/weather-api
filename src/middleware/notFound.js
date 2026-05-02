// Handles any route that doesn't match defined routes
const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    hint: "Visit GET / to see all available endpoints.",
  });
};

module.exports = notFound;
