import {redisClient } from "./redis.connection.js";

export const revokeTokenKeyPrefix = ({userId}) =>{
    return `user : revokeToken : ${userId}`;
};

export const revokeTokenKey = ({ userId , jti })=>{
    return`${revokeTokenKeyPrefix({ userId })}:${jti}`
};

// set a key by Redis
export const set = async ({ key, value, ttl = null }) => {
    try{
    const data = typeof value != "string" ? JSON.stringify(value) : value ;
        if(ttl){
          return await redisClient.set( key , value ,{ expiration :{ type : "EX", value : ttl}
          })

        }else{
            return await redisClient.set(key , data)
        }
        

    }catch(error){
        console.error("Redis set Error :", error);
    }

};

// get a key by Redis
export const get = async ({ key }) =>{
    try {
        const data = await redisClient.get( key );
        return data;
    } catch (error) {
        console.log("Redis get Error :", error);
  
    }
};

// Update a key by Redis
export const update = async ({ key, value, ttl = null }) =>{
    try {
        const isExists = await redisClient.exists(key);
        if(!isExists) return false
        const data = typeof value != "string" ? JSON.stringify(value) : value ;

        if(ttl){
          return await redisClient.set( key , value ,{ expiration :{ type : "EX", value : ttl}
          })

        }else{
            return await redisClient.set(key , data)
        }
    } catch (error) {
        console.log("Redis Update Error :", error);
  
    }
};

// Delete By Redis
export const del = async ({ key }) =>{
    try {
        const isExists = await redisClient.exists( key );
         if(!isExists) return false;
        return await redisClient.del(key)

        
    } catch (error) {
        console.log("Redis Delete Error :", error);
  
    }
};

// Expire 
export const expire = async ({ key,ttl }) =>{
    try {
        const isExists = await redisClient.exists( key );
         if(!isExists) return false;
        return await redisClient.expire( key , ttl )

        
    } catch (error) {
        console.log("Redis Expire Error :", error);
  
    }
};

// ttl
export const ttl = async ({ttl }) =>{
    try {
        const isExists = await redisClient.exists( key );
         if(!isExists) return false;
        return await redisClient.ttl(  ttl )

        
    } catch (error) {
        console.log("Redis TTL Error :", error);
  
    }
};

// key Pattern 
export const keys = async ({ Pattern })=>{
    try {
        return await redisClient.keys(Pattern)
    } catch (error) {
        console.log("Redis keys Error :", error);
        
        
    }
}