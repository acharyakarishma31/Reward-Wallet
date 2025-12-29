class Logger {
  static formatTimestamp() {
    const now = new Date();
    return now.toISOString();
  }

  static log(level, message, meta = {}) {
    const logEntry = {
      timestamp: this.formatTimestamp(),
      level: level.toUpperCase(),
      message,
      ...meta
    };
    
    const color = {
      INFO: '\x1b[36m',
      ERROR: '\x1b[31m',
      WARN: '\x1b[33m',
      SUCCESS: '\x1b[32m',
      RESET: '\x1b[0m'
    };

    console.log(
      `${color[level] || color.INFO}[${logEntry.timestamp}] [${logEntry.level}]${color.RESET} ${logEntry.message}`,
      Object.keys(meta).length > 0 ? meta : ''
    );
  }

  static info(message, meta) {
    this.log('INFO', message, meta);
  }

  static error(message, meta) {
    this.log('ERROR', message, meta);
  }

  static warn(message, meta) {
    this.log('WARN', message, meta);
  }

  static success(message, meta) {
    this.log('SUCCESS', message, meta);
  }
}

module.exports = Logger;