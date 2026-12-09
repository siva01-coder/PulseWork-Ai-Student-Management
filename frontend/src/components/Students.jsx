import {useState,useEffect} from 'react'
import {Button} from "@/components/ui/button";
import { getStudents,addStudent,updateStudent,deleteStudent } from '#src/services/StudentApi.jsx';
function Student(){
  const [students, setStudents]=useState([]);
  const [formData, setFormData]=useState({
    name: "",
    email: "",
    department: "",
    age: ""
  });
  const[editId,setEditId]=useState(null);
  // GET - Fetch All students
  const fetchStudents=async()=>{
    try{
      const data = await getStudents();
      setStudents(data);
    }
    catch(error){
      console.log("Error fetching students:",error);
    }
  };
  useEffect(()=>{
    let ignore=false;

    getStudents()
      .then((data)=>{
        if(!ignore){
          setStudents(data);
        }
      })
      .catch((error)=>{
        if(!ignore){
          console.log("Error fetching students:",error);
        }
      });

    return ()=>{
      ignore=true;
    };
  },[]);
  // handle input changes
  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };


  const handleSubmit=async(e)=>{
    e.preventDefault(); 
    // aa page reload aavand erikkan so submitokka 2 pravshym ittal duplicate value onnm varand erikkan
    try{
      const studentData={
        ...formData,
      age:Number(formData.age)
      };
      if(editId){
        await updateStudent(editId,studentData)
        alert("Student updated successfully");
      }else{
        await addStudent(studentData);
        alert("Student added successfully");
      }

      setFormData({
        name:"",email:"",department:"",age:""
        //ella valuesum back to empty aakunnu  
      });

      setEditId(null); //edit nadanna shesham athu null aakunu

      fetchStudents(); //display cheyyunu
    }
    catch(error){
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
      //optional chaining
    }
  };


  //Cancel update
  const handleCancel=()=>{
    setEditId(null);
    setFormData({
        name:"",email:"",department:"",age:""
        //ella valuesum back to empty aakunnu  
      });
  }  
  // Edit Student
  const handleEdit = (student)=>{
    setFormData({
      name:student.name,
      email:student.email,
      department:student.department,
      age:student.age
    });
    setEditId(student._id)
  }
  // Delete Student
  const handleDelete = async(id)=>{
    try{
      await deleteStudent(id);
      alert("Student deleted Successfully");
      fetchStudents();
    }
    catch(error){
      console.log(error);
      alert("error deleting student");
    }
  };

  return(
    <div className='text-lg bg-orange-200 rounded-lg mb-5 mt-5 mx-5 p-5'>
      <h1 className='italic text-center font-bold'>Student Management System</h1>
      <h2 className='italic text-center font-bold'>{editId ? "Update Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>

        <input className="mb-1 mt-1 border border-gray-300 rounded-md p-2 bg-white"
           type="text"
           name="name"
           placeholder='Enter Name'
           value={formData.name}
           onChange={handleChange}
           required
        />  

        <br/><br/>

        <input className="border border-gray-300 rounded-md p-2 bg-white"
           type="email"
           name="email"
           placeholder='Enter Email'
           value={formData.email}
           onChange={handleChange}
           required
        /> 

        <br/><br/>


        <input className="border border-gray-300 rounded-md p-2 bg-white"
           type="name"
           name="department"
           placeholder='Enter Department'
           value={formData.department}
           onChange={handleChange}
           required
        /> 

        <br/><br/>

        <input className="border border-gray-300 rounded-md p-2 w-1/2 bg-white"
           type="number"
           name="age"
           placeholder='Enter Age'
           value={formData.age}
           onChange={handleChange}
           min="18"
           max="60"
           required
        /> 

        <br/><br/>

        <Button type="submit">
          {editId?"Update Student" : "Add Student"}
        </Button>
        {editId && (<Button type="button" onClick={handleCancel}>Cancel</Button>
        )}

      </form>

      <hr/> 
      <h2 className='italic text-center font-bold'>Student List</h2>
      <table className='bg-gray-200 rounded-lg mb-5 mt-5 mx-5 p-5 text-sm text-left border-collapse'>
        <thead>
          <tr>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Department</th>
            <th className="px-4 py-2">Age</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        
        <tbody>
          {students.map((student)=>(
            <tr key={student._id}>
              <td className="px-4 py-2">{student.name}</td>
              <td className="px-4 py-2">{student.email}</td>
              <td className="px-4 py-2">{student.department}</td>
              <td className="px-4 py-2">{student.age}</td>
              <td>

                <Button onClick={()=> {
                  handleEdit(student);
                }}>Edit</Button>

                <Button onClick={()=>{
                  handleDelete(student._id);}}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Student;
//const allowedDomain="https://jsonplaceholder.typicode.com"

// const api=axios.create({
//baseURL:allowedDomain 
// })

//Domain whitelisting only alow approved domains

// api.interceptors.request.use((config)=>
//   {
//   const url=new URL(config.url,config.baseURL);

//   if(url.origin!==allowedDomain){
//     throw new Error("Request to unallowed domain");
//   }
//   return config;

//   }
// );
