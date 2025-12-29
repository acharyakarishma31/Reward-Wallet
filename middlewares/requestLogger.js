const Logger = require('../utils/logger');

const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  
  // Log incoming request
  Logger.info('Incoming Request', {
    method: req.method,
    url: req.url,
    ip: req.ip
  });

  // Override res.json to capture response
  const originalJson = res.json.bind(res);
  
  res.json = function(data) {
    const responseTime = Date.now() - startTime;
    
    Logger.info('Request Completed', {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      responseTime: `${responseTime}ms`
    });
    
    return originalJson(data);
  };

  next();
};

module.exports = requestLogger;