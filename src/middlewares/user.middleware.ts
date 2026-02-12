import type { NextFunction, Request, Response } from "express";

export const validateId = async (
  req: Request<{ id: number }>,
  res: Response,
  next: NextFunction,
) => {
  const id = req.params.id;
  const errors = [];

  if (!id) {
    errors.push("id is required");
  }

  if (errors.length > 0) {
    return res.status(401).json({ success: false, message: errors });
  }
  next();
};
