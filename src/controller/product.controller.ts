import { IncomingMessage, ServerResponse } from "http";
import { readProduct } from "../service/productService";
import { Iporduct } from "../types/productInterface";

export const productController=(req:IncomingMessage,res:ServerResponse)=>{
    const url=req.url;
    const method=req.method;
    const urlPath=url?.split("/");
    const id=urlPath && urlPath[1]==="products"?Number(urlPath[2]):null;
    console.log("id-> ",id);
    
    if(method==="GET" && url=="/products"){
       const products= readProduct()

       console.log('pppp',products);
         res.writeHead(200,{"content-type":"application/json"})
        res.end(JSON.stringify({message:"send data from server",data:products}))
    }else if(method==="GET" && id!==null){
        const products= readProduct()
        const product=products.filter((item:Iporduct)=>item.id===id)
        console.log(product);
        res.writeHead(200,{"content-type":"application/json"})
        res.end(JSON.stringify(product))
    }
}