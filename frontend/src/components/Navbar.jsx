import { Link } from "react-router-dom"
function Navbar(){
    return(
        <nav className="bg-blue-500 text-2xl p-4 text-white">
            <h1 className="text-xl font-bold text-center italic">STUDENT MANAGEMENT SYSTEM</h1>
            <div className="gap-4 flex flex-row justify-center mt-2">
            <Link to="/dashboard" className="mt-3 font-bold italic text-base">DASHBOARD</Link>
            <Link to="/student" className="mt-3 font-bold italic text-base">STUDENTS</Link>
            <Link to="/settings" className="mt-3 font-bold italic text-base">SETTINGS</Link>
            <Link to="/about" className="mt-3 font-bold italic text-base">ABOUT</Link>
            <Link to="/" className="mt-3 font-bold italic hover:underline">REGISTER</Link>
            <Link to="/login" className="mt-3 font-bold italic hover:underline">LOGIN</Link>
            <Link to="/ai/ask">AI Assistant</Link>
            </div>
        </nav>
    )
}
export default Navbar
