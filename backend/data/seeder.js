//this is like a dummpy data for testing purposes.

import fs from "fs";

const importData = async () => {
  //clean the database
  CourseModel.deleteMany();
  CategoryModel.deleteMany();
  UserModel.deleteMany();

  //insert user data
  const usersData = fs.readFileSync(
    path.join(__dirname, "/data/users.json"),
    "utf-8"
  );

  const usersWithHashedPass = usersData.map((user) => {
    //create password hash
    const salt = bycrpt.genSaltSync(10);
    const hashPassword = bycrpt.hashsync(user.password, salt);
    return { ...user, password: hashPassword };
  });

  const createUsers = await UserModel.insertMany(usersWithHashedPass);
  const instructorUser = createUsers.find((user) => user.role === "instructor"); //to be used in course as ref
};

//insert category data
const categoryData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "/data/category.json"), "utf-8")
);
const createdCategory = await CategoryModel.insertMany(categoryData);
