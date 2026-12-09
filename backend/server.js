import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";
import { createServer } from "node:http";
import { Server } from "socket.io";
const server=createServer(app);
const io= new Server(server,{
  cors: {
    origin:process.env.CLIENT_URL ,
    credentials:true
  }
});
// when frontend connects
io.on("connection",(socket)=>{         //.on is a event listener
    console.log("User connected:",socket.id);
    
    //when frontend disconnects
    socket.on("disconnect",()=>{
        console.log("User disconnected:")
    });
});
async function startServer(){
  await connectDB();
  const PORT = process.env.PORT;

    server.listen(PORT, "0.0.0.0" ,() => {
      console.log(
        `Server running at http://localhost:${PORT}`
      );
    });
}
startServer();
