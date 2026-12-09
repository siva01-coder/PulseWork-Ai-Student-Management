
export const uploadToCloudinary = (buffer) => {
    return new Promise((resolve,reject)=>{
        const uploadStream=cloudinary.uploader.upload_stream(
            {folder:'student-image'},
            (error,result)=>{
            if(error){    
                reject(error);
            }else{
                resolve(result);
            }
          }   
        );
        readable(buffer).pipe(uploadStream);
    });
};

export default uploadToCloudinary;