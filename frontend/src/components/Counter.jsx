import { useState,useEffect } from "react";
import { Button } from "./ui/button";
function Counter() {
    const [count,setcount]=useState(0);
    function increase(){
        setcount(count+1);
    }
    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
            console.log("Count value changed:",count);
        },[count]);
    return(
        <>
        <div className="bg-blue-200 p-4 rounded-lg h-fit mx-5 mt-10">
        <h3 className="text-center">Counter App</h3>
        <p className="text-center">{count}</p>
        <Button onClick={increase}>Increase</Button>
        <Button onClick={decrease}>Decrease</Button>
        
        </div>
        </>

    )
}
export default Counter
// import (useState)