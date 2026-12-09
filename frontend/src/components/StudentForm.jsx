import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import studentSchema from "#src/lib/studentSchema.js";
import { Button } from "@/components/ui/button"
const StudentForm=({addOn})=>{
    const{
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm({resolver:zodResolver(studentSchema)})
    const submit=(data)=>{
        addOn(data);
        reset();
    }
    return(
        <>
        <form onSubmit={handleSubmit(submit)}>
            
                <input {...register("username")} placeholder="Username" className="mb-1 border border-gray-300 rounded-md p-2 w-full bg-white" />
                <p>{errors.username?.message}</p>
            
                <input {...register("email")} placeholder="Email" className="mb-1 border border-gray-300 rounded-md p-2 w-full bg-white" />
                <p>{errors.email?.message}</p>
            
                <input {...register("age")} type="number" placeholder="Age" className="mb-1 border border-gray-300 rounded-md p-2 w-full bg-white" />
                 <p>{errors.age?.message}</p>
           
                <select className="mb-1 border border-gray-300 rounded-md p-2 w-full bg-white"{...register("course")}>
                    <option value="">Select Course</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="CSBS">CSBS</option>
                    <option value="EEE">EEE</option>
                </select>
                <p>{errors.course?.message}</p>
            
                <input {...register("password")} type="password" placeholder="Password" className="mb-1 border border-gray-300 rounded-md p-2 w-full bg-white" />
                <p>{errors.password?.message}</p>
            
            <Button type="submit">Submit</Button>
        </form>
        </>
    )
    
}
export default StudentForm