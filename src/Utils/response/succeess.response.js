export const successResponse = ( {
    res ,
    statusCode=200 , 
    message = "success" , 
    data ={} 
}) => {
    return res.status(statusCode).json({message,data});


}