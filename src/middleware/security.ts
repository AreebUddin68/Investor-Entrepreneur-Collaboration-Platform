import helmet from "helmet"
import mongoSanitize from "express-mongo-sanitize"
import type { Request, Response, NextFunction } from "express"

export function setupSecurityMiddleware(app: any) {
  // Helmet for securing HTTP headers
  app.use(helmet())

  // Sanitize data against NoSQL injection
  app.use(mongoSanitize())

  // CORS already configured in server.ts
  // Add additional security headers
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Content-Type-Options", "nosniff")
    res.setHeader("X-Frame-Options", "DENY")
    res.setHeader("X-XSS-Protection", "1; mode=block")
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin")
    next()
  })
}

// Input validation and sanitization helper
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "") // Remove HTML tags
    .substring(0, 1000) // Limit length
}
