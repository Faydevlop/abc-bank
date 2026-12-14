import { Request, Response } from "express";

export const checkHealth =(
    req:Request,
    res:Response
):void=>{

    res.status(200).json({
        success:true,
        message:"Server is healty",
        uptime:process.uptime(),
        timestamp:new Date().toISOString()
    })

}