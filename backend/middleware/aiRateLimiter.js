import {rateLimit} from "express-rate-limit";
const aiRateLimiter = rateLimit({
    //time limit:1 minute
    windowMs: 1*60*1000, 
    // allow only 5 requests
    limit:5, 
    // send rate limit information in headers
    standardHeaders:true,
    legacyHeaders: false, message:{
        success:false,
        message:"Too many AI requests. Please try again later"
    }
});
export default aiRateLimiter;