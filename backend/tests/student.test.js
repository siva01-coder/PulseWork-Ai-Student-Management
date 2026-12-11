import request from "supertest";
import jwt from "jsonwebtoken";
import app from "../app.js";
//  import connectDB from "../config/db.js";
// import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const jwtSecret=process.env.JWT_SECRET || "jest-test-secret";
process.env.JWT_SECRET=jwtSecret;
const adminCookie=`token=${jwt.sign({id:"jest-admin",role:"admin"},jwtSecret)}`;

import{
    connectTestDB,
    clearTestDB,
    closeTestDB
}from "./setup.js";

beforeAll(async()=>{
    await connectTestDB();
});

beforeEach(async()=>{
    await clearTestDB();
});

afterAll(async()=>{
    try {
        await clearTestDB();
    } finally {
        await closeTestDB();
    }
});

describe("Student API Testing",()=>{
    test("GET students",async()=>{
        const response=await request(app).get("/api/students").set("Cookie",adminCookie);
        expect(response.statusCode).toBe(200);
    });
});

test("POST student",async()=>{
    const newStudent={
    name:"muthu",
    email:"muthu@gmail.com",
    department:"Computer Science",
    age:22,
    password:"muthu123456",
    imageUrl:"imageUrl",
    imagePublicId:"imagePublicId"
    };
    const response=await request(app)
    .post("/api/students")
    .set("Cookie",adminCookie)
    .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
});

test("PUT student",async()=>{
    const newStudent={
    name:"muthu",
    email:"muthu@gmail.com",
    department:"Computer Science",
    age:22,
    password:"muthu123456",
    imageUrl:"imageUrl",
    imagePublicId:"imagePublicId"
    };
    const response=await request(app)
    .post("/api/students")
    .set("Cookie",adminCookie)
    .send(newStudent);

    expect(response.statusCode).toBe(201);
    let studentId=response.body.student._id;

     const updateStudent={
    name:"lijil",
    email:"lijil@gmail.com",
    department:"Computer Science",
    age:22,
    password:"lijil123456",
    imageUrl:"imageUrl",
    imagePublicId:"imagePublicId"
    };
    const respons =await request(app)
    .put(`/api/students/${studentId}`)
    .set("Cookie",adminCookie)
    .send(updateStudent);

    expect(respons.statusCode).toBe(200);
});
// beforeAll(async () => {
//     await connectDB();
// });

// afterAll(async () => {
//     await mongoose.disconnect();
// },15000);

// describe("Student API Testing",()=>{
//     test("GET /api/student should return success",async()=>{
//         const response=await request(app).get("/api/student");
//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });

//     test("GET /api/student should return success 401",async()=>{
//         const response=await request(app).get("/api/students");
//         expect(response.status).toBe(401);
//     });
// });

// const agent = request.agent(app);
// let studentId;

// const testStudent={
//     name:"Test Student",
//     email:"test@gmail.com",
//     department:"Computer Science",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };

// beforeAll(async()=>{
//     const login=await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json; charset=utf-8")
//     .send({
//         email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });

//     console.log("Login status:",login.status);
//     console.log("Login response:", login.body);

//     expect(login.status).toBe(200);
// },30000);

// afterAll(async()=>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD Testing",()=>{

//     test("POST - Add student",async()=>{
//         const response=await agent
//          .post("/api/students")
//          .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully")

//         studentId=response.body.student_id;
//     });
// });