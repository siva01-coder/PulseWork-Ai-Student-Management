import { useState,useEffect } from "react";
const UserInput = ()=>{
    const[Name,SetName]=useState("");
    useEffect(()=>{
        console.log("Name value changed:",Name);
    },[Name]);
    return(
        <div className="bg-green-200 p-4 rounded-lg h-fit mx-5 mt-10 text-center italic">
            <h3>UserInput</h3>
            <input
            type="text"
            value={Name}
            onChange={(t)=>{SetName(t.target.value)}}
            className="border border-gray-300 rounded-md p-2 w-full bg-white"
            placeholder="Enter your name"
            />
            <p>your name is: {Name}</p>
        </div>
    )
}
export default UserInput