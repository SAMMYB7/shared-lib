const LOG_LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

let currentLevel = LOG_LEVELS.INFO;

const logger = {
  setLevel: (level) => {
    currentLevel = LOG_LEVELS[level] ?? LOG_LEVELS.INFO;
  },

  debug: (message) => {
    if (currentLevel <= LOG_LEVELS.DEBUG) {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`);
    }
  },

  info: (message) => {
    if (currentLevel <= LOG_LEVELS.INFO) {
      console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
    }
  },

  warn: (message) => {
    if (currentLevel <= LOG_LEVELS.WARN) {
      console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
    }
  },

  error: (message) => {
    if (currentLevel <= LOG_LEVELS.ERROR) {
      console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
    }
  },
};

module.exports = logger;
