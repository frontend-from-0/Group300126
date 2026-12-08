export const myLogger = function (req, res, next) {
  console.log(`[${new Date().toISOString()}] Incoming request ${req.ip} ${req.method} ${req.originUrl}`);
  next();
};