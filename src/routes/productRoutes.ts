import { IncomingMessage, ServerResponse } from "http";

export const productRoutes=(req:IncomingMessage,res:ServerResponse)=>{
    // console.log(req.url);
    // console.log(req.method);
    const url=req.url;
    const method=req.method;

    if(method==="GET" && url==="/"){
        // console.log("aita route route");
        res.writeHead(200,{"content-type":"application/json"})
        res.end(JSON.stringify({message:"send data from server"}))
    }else if(url?.startsWith("/products")){
        console.log("paise data");
    }
    else{
        res.writeHead(404,{"content-type":"application/json"})
        res.end(JSON.stringify({message:"Route not Found!"}))
    }
}