import helmet from "helmet";
import connectDB from "./DB/connection.js";
import { connectRedis } from "./DB/redis.connection.js";
import { authRouter , MessageRouter, userRouter } from "./Modules/index.js";
import { corsOptions } from "./Utils/cors/cors.utils.js";
import { globalErrorHandler , NotFoundException } from "./Utils/response/error.response.js";
import { successResponse } from "./Utils/response/succeess.response.js";
import cors from "cors";
import path from "node:path";
import morgan from "morgan";
import { attachRouterWithLogger } from "./Utils/loggers/morgan.logger.js"; 
import { customRateLimiter } from "./Middlewares/rateLimitter.middleware.js";

const bootstrap = async ( app , express ) => {

    app.use(
        express.json(), 
        cors(corsOptions()), 
        helmet(), 
        customRateLimiter
    );

    await connectDB();
    await connectRedis();
    attachRouterWithLogger(app , "/api",authRouter,"access.log")
    app.use("/uploads", express.static(path.resolve("./src/uploads")));
    app.use("/api/auth", authRouter);
    app.use("/api/user", userRouter);
    app.use("/api/message", MessageRouter);
    app.all("/*dummy", (req, res) => {
        throw NotFoundException({ message: " Not Found this route  check the route" });
        
    });


    

    app.use(globalErrorHandler);
 
}

export default bootstrap;