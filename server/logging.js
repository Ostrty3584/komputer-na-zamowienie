function logEvent(level, event, details = {}) {
  const entry = {
    level,
    event,
    timestamp: new Date().toISOString(),
    ...details
  };
  const line = JSON.stringify(entry);
  if (level === "error") console.error(line);
  else console.log(line);
  if (process.env.LOG_FILE) {
    try {
      require("node:fs").appendFileSync(process.env.LOG_FILE, `${line}\n`);
    } catch (error) {
      console.error(JSON.stringify({
        level: "error",
        event: "log_file_write_failed",
        timestamp: new Date().toISOString(),
        message: error.message
      }));
    }
  }
}

module.exports = { logEvent };
