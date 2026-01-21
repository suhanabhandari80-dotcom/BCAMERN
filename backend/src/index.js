import express from 'express';
import dotenv from 'dotenv';
import WebRouter from './router/web.js';
import Connection from './config/DB.js';
dotenv.config();
Connection.run();
const app = express(); 
console.log(process.env.PORT);

const PORT = process.env.PORT || 3000;
app.use('/', WebRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${process.env.URL}:${PORT}`);
});                 
export default app;