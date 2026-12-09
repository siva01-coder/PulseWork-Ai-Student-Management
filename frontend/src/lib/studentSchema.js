import {z} from "zod";
const clean=(text)=>text.replace(/[<>]/g,"");
const studentSchema=z.object({
    username: z.string().min(3,"must be atleast 3 characters").max(20,).transform(clean),
    email: z.string().transform(clean),
    age: z.coerce.number().min(18,"Age must be greater than 18").max(60).int(),
    course: z.enum(['CSE','IT','CSBS','EEE'],{message: "Select a valid course"}),
    password: z.string().min(6).max(20).transform(clean),
})
export default studentSchema
