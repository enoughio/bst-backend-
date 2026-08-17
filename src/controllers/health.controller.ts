import { Request, Response } from "express";
import { createUserSchema } from "../schemas/user.schema";
export const healthCheck = (req: Request, res: Response) => {
  const result = createUserSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json(result.error.format());
  }

  return res.json({ message: "Request body is valid", data: result.data });
};