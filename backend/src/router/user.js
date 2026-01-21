import express from 'express';
import UsersController from '../controllers/UsersController.js';       

const UserRouter = express.Router();
const uInstance = new UsersController(); 
UserRouter.get('/', uInstance.index);    
UserRouter.post('/', uInstance.insert);  
UserRouter.get('/:id', uInstance.show);
UserRouter.put('/:id', uInstance.update);  
UserRouter.delete('/:id', uInstance.delete);  
export default UserRouter;