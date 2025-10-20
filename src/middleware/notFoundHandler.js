const notFoundHandler = (req, res, next) => {
  return res.status(404).json({
    status: "error",
    message: "Route Not Found",
  });
};

module.exports = notFoundHandler;
