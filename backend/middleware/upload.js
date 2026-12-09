import path from "path"
import { fileURLToPath } from "url"
import multer from "multer"

const middlewareDirectory = path.dirname(fileURLToPath(import.meta.url));
const uploadDirectory = path.resolve(middlewareDirectory, "../uploads");

const storage = multer.memoryStorage();

// const storage=multer.diskStorage({
//     destination:uploadDirectory,
//     filename:(req,file,cb )=>{
//         cb(null,Date.now()+'-'+path.extname(file.originalname));
//     }
// })

const fileFilter=(req,file,cb )=>{
    const allowed=['.jpeg','.png','.gif','.jpg']
    if(allowed.includes(path.extname(file.originalname).toLowerCase())){
        cb(null,true); //null bcox theres no error
    }else{
        const error = new Error("Invalid File Type");
        error.statusCode = 400;
        cb(error,false);
    }
}

const upload=multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{fileSize:2*1024*1024}
})

export default upload;