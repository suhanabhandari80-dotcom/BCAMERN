import express from 'express';
import CategoryController from '../controllers/CategoryController.js';
const CategoryRouter = express.Router();
const cInstance = new CategoryController(); 
CategoryRouter.get('/', cInstance.index);    
export default CategoryRouter;