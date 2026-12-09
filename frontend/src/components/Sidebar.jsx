import { Link } from "react-router-dom"

const Sidebar = ()=>{
    return (
        <div className="w-48 h-200 bg-gray-200 p-5 mt-2 mb-2 rounded-lg ml-2 flex flex-col">
            <h2 className="font-bold">Menu</h2>
            <Link to="/dashboard" className="mt-3 font-bold italic">DASHBOARD</Link>
            <Link to="/student" className="mt-3 font-bold italic">STUDENTS</Link>
            <Link to="/settings" className="mt-3 font-bold italic">SETTINGS</Link>
            <Link to="/about" className="mt-3 font-bold italic">ABOUT</Link>
            <Link to="/" className="mt-3 font-bold italic">REGISTER</Link>
            <Link to="/login" className="mt-3 font-bold italic">LOGIN</Link>
            <Link to="/ai/ask" className="mt-3 font-bold italic">ASK AI</Link>
            <Link to="/crash" className="mt-3 font-bold italic">CRASH TEST</Link>
        </div>
    )
}
export default Sidebar
