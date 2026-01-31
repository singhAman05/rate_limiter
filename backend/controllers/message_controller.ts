import {Request, Response} from 'express';
import { messageService } from '../services/message_service';

export const handleGetMessage = async (req: Request, res: Response) => {
    try{
        const message =  await messageService();
        res.status(200).json({message});
    }catch(err){
        res.status(500).json({message: "Internal Server Error"});
    }
}