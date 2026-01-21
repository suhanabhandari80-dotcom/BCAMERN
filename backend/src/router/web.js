import express from 'express';
import UserRouter from './user.js';    
import CategoryRouter from './category.js';    

const WebRouter = express.Router();     
WebRouter.use('/users', UserRouter);
WebRouter.use('/categories', CategoryRouter);

export default WebRouter;