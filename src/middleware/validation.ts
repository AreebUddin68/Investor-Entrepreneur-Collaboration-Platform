import { body, param } from "express-validator"

export const validateRegister = [
  body("email").isEmail().normalizeEmail().withMessage("Invalid email"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  body("password")
    .matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]/)
    .withMessage("Password must contain letters, numbers, and special characters"),
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("role").isIn(["investor", "entrepreneur"]).withMessage("Invalid role"),
]

export const validateLogin = [body("email").isEmail().normalizeEmail(), body("password").notEmpty()]

export const validateMeetingSchedule = [
  body("title").trim().notEmpty(),
  body("startTime").isISO8601(),
  body("endTime").isISO8601(),
  body("participants").isArray().notEmpty(),
]

export const validateDocumentUpload = [body("title").trim().notEmpty()]

export const validatePayment = [body("amount").isFloat({ min: 0.01 }).withMessage("Invalid amount")]

export const validateUserId = [param("userId").isMongoId().withMessage("Invalid user ID")]
