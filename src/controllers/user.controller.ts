import type { Request, Response } from "express";
import { AllUsers, userById } from "../services/user.service.js";

export const getUserById = async (
  req: Request<{ id: number }>,
  res: Response,
) => {
  try {
    const id = Number(req.params.id);

    const user = await userById(id);

    return res
      .status(200)
      .json({ success: true, message: "User fetched succeessfully", user });
  } catch (error: any) {
    if (error.message === "Id is not recognized") {
      return res.status(400).json({ success: false, message: error.message });
    } else {
      return res.status(500).json({ success: false, message: error });
    }
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await AllUsers();

    return res
      .status(200)
      .json({ success: true, message: "User fetched succeessfully", users });
  } catch (error) {
    console.log("Can not fetched user", error);
    return res.status(500).json({ success: false, message: error });
  }
};
