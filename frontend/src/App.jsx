import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
//import Login from './pages/Login'
//import Counter from "./components/Counter";
//import UserInput from "./components/UserInput";
import { Routes,Route } from "react-router-dom";
import About from "./components/About";
import Settings from "./components/Settings";
import Students from "./components/Students"
import Crash from "./pages/Crash";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Chatbot from "./pages/Chatbot";


const App = ()=> {
  return (
    <>
    <Navbar/>
    <div className="flex">
    <Sidebar/>
    
    <Routes>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/settings" element={<Settings/>}/>
      <Route path="/student" element={<Students/>}/>
      <Route path="/" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/crash" element={<Crash/>}/>
      <Route path="/ai/ask" element={<Chatbot />} />
    </Routes>

    </div>
    {/*<Counter/>*/}
    {/*<UserInput/>*/}
    <Footer/>
    {/*<Login/>*/}
    </>
  )
}
export default App
