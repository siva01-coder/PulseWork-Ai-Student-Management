
const errorHandler = (err, req, res, next) => {
    console.error("Error:", err);

    const statusCode =
        err.code === "LIMIT_FILE_SIZE" ||
        err.message === "Malformed part header" ||
        err.message === "Multipart: Boundary not found"
            ? 400
            : Number.isInteger(err.statusCode) && 
        err.statusCode >= 400 &&
        err.statusCode <= 599
            ? err.statusCode
            : 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

export default errorHandler;
