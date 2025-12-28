import fs from "fs"
import path from "path"

const logDir = "logs"

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir)
}

enum LogLevel {
  INFO = "INFO",
  ERROR = "ERROR",
  WARN = "WARN",
  DEBUG = "DEBUG",
}

function writeLog(level: LogLevel, message: string, data?: any) {
  const timestamp = new Date().toISOString()
  const logMessage = `[${timestamp}] ${level}: ${message} ${data ? JSON.stringify(data) : ""}`

  // Console log
  console.log(logMessage)

  // File log
  const logFile = path.join(logDir, `${level.toLowerCase()}.log`)
  fs.appendFileSync(logFile, logMessage + "\n")
}

export const logger = {
  info: (message: string, data?: any) => writeLog(LogLevel.INFO, message, data),
  error: (message: string, data?: any) => writeLog(LogLevel.ERROR, message, data),
  warn: (message: string, data?: any) => writeLog(LogLevel.WARN, message, data),
  debug: (message: string, data?: any) => writeLog(LogLevel.DEBUG, message, data),
}
