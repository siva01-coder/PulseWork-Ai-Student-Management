import {useState} from "react";
import {registerStudent} from "../services/StudentApi";
import { Button } from "@/components/ui/button";
function Register(){
    const[form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:""
    });
    // update form values
    const handleChange = (e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };
    //Register Student
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            await registerStudent(form);
            alert("Registration Successfull");
        }
        catch(error){
            alert(error.response?.data?.message||"Registration failed")
        }
    };
    return (
        <div>
            <h2 className="italic font-bold text-center">Student Registration</h2>
            <form className="flex flex-col text-center ml-3 p-4 bg-orange-200 rounded-lg" onSubmit={handleSubmit}>
                <input className="mb-1 border border-gray-300 rounded-md p-2 w-fit bg-white" name="name" placeholder="Name"
                onChange={handleChange} required />
                <input className="mb-1 border border-gray-300 rounded-md p-2 w-fit bg-white" name="email" placeholder="Email"
                onChange={handleChange} required />
                <input className="mb-1 border border-gray-300 rounded-md p-2 w-fit bg-white" name="department" placeholder="Department"
                onChange={handleChange} required />
                <input className="mb-1 border border-gray-300 rounded-md p-2 w-fit bg-white" name="age" type="number"placeholder="Age"
                onChange={handleChange} required />
                <input className="mb-1 border border-gray-300 rounded-md p-2 w-fit bg-white" name="password" type="password" placeholder="Password"
                onChange={handleChange} required />
                <Button type="submit">Register</Button>

            </form>
        </div>
    );
}
export default Register;
