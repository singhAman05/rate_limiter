import { Router } from "express";
import { handleGetMessage } from "../controllers/message_controller";
import { rateLimiter } from "../middleware/rateLimiter_middleware";

const router = Router();

router.get('/message', rateLimiter, handleGetMessage);

export default router;