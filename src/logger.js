const fs = require("fs");

const log = (msg) => {
  fs.appendFileSync(
    "logs/app.log",
    `${new Date().toISOString()} ${msg}\n`
  );
};

module.exports = log;