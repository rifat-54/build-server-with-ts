import { IncomingMessage, ServerResponse } from "http";
import { readProduct, writeProduct } from "../service/productService";
import { Iporduct } from "../types/productInterface";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController=async(req:IncomingMessage,res:ServerResponse)=>{
    const url=req.url;
    const method=req.method;
    const urlPath=url?.split("/");
    const id=urlPath && urlPath[1]==="products"?Number(urlPath[2]):null;
    // console.log("id-> ",id);
    
    if(method==="GET" && url=="/products"){
       const products= readProduct()

       console.log('pppp',products);
        //  res.writeHead(200,{"content-type":"application/json"})
        // res.end(JSON.stringify({message:"send data from server",data:products}))

        

        try {
           return sendResponse(res,200,true,)
        } catch (error) {
            return error
        }

    }else if(method==="GET" && id!==null){
        const products= readProduct()
        const product=products.filter((item:Iporduct)=>item.id===id)
        console.log(product);
        // res.writeHead(200,{"content-type":"application/json"})
        // res.end(JSON.stringify(product))

        try {
            return sendResponse(res,200,true,product)
        } catch (error) {
            return error;
        }
       


    }else if(method==="POST" && url==="/products"){
        const body=await parseBody(req)
        const products=readProduct()
        const newProduct={
            id:Date.now(),
            ...body
        }
        products.push(newProduct)
        console.log(products);
        writeProduct(JSON.stringify(products))

        // res.writeHead(201,{"content-type":"application/json"})
        // res.end(JSON.stringify({message:"product created!",newProduct}))

       
        try {
            return sendResponse(res,201,true,newProduct)
        } catch (error) {
            return  sendResponse(res,201,false)
        }


    }else if(method==="PUT" && id!==null){
        const products=readProduct()
        const body=await parseBody(req);
        const index=products.findIndex((p:any)=>p.id===id)
        if(index<0){
            res.writeHead(202,{"content-type":"application/json"})
            res.end(JSON.stringify({message:"product not find!"}))
            return;
        }
        // console.log(product);
        products[index]={id:products[index].id,...body};
        writeProduct(JSON.stringify(products))
        // res.writeHead(201,{"content-type":"application/json"})
        // res.end(JSON.stringify({message:"product updated!",data:products[index]}))

        try {
            return sendResponse(res,202,true,products[index])
        } catch (error) {
            return sendResponse(res,405,false)
        }

    }else if(method==="DELETE" && id!==null){
        const products=readProduct()
        const index=products.findIndex((p:any)=>p.id===id)
        if(index<0){
            res.writeHead(202,{"content-type":"application/json"})
            res.end(JSON.stringify({message:"product not find!"}))
            return;
        }
        products.splice(index,1)
        writeProduct(JSON.stringify(products))
        // res.writeHead(201,{"content-type":"application/json"})
        // res.end(JSON.stringify({message:"product deleted!"}))

        try {
            return sendResponse(res,403,true)
        } catch (error) {
            return sendResponse(res,405,false)
        }
    }
}