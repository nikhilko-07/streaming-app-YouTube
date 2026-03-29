import { createClient } from "redis";

const redisClient = createClient({
    url: "jjjnfhsguxyasgdfsfsshdfgasiydgfyasudfgasdf"
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

export default redisClient;