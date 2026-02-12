import { users } from "../utils/userInfo.js";

// get a user

export const userById = async (id: number) => {
  const idUser = users.find((user) => user.id === id);

  if (!idUser) {
    throw new Error("Id is not recognized");
  }
  return {
    id: idUser?.id,
    firstName: idUser?.firstName,
    lastName: idUser?.lastName,
    age: idUser?.age,
    birthDate: idUser?.birthDate,
    sex: idUser?.sex,
  };
};

//get all users

export const AllUsers = async () => {
  return users;
};
