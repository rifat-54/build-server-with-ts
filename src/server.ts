import { createServer, Server } from "http";
import { productRoutes } from "./routes/productRoutes";

const server:Server=createServer((req,res)=>{
    console.log('server is running -> '); 
    productRoutes(req,res); 
})

server.listen(5000,()=>{
    console.log(`server is running on port 5000`);
})