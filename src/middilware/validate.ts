import type { Request, Response, NextFunction } from "express";
import { z } from "zod";


export const validateQuery =
  <T>(schema: z.ZodType<T>) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid query params",
        errors: result.error.issues,
      });
    }

    res.locals.query = result.data; // ✅ store validated query here
    return next();
  };
