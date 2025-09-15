import fs from "fs";
import path from "path";

const logFile = path.join(process.cwd(), "logs.json");

export const saveLog = (data) => {
  let logs = [];
  if (fs.existsSync(logFile)) {
    logs = JSON.parse(fs.readFileSync(logFile, "utf-8"));
  }
  logs.push({ ...data, checkedAt: new Date().toISOString() });
  fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));
};
