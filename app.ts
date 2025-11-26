import express from 'express'
import http from 'http';
import cors from 'cors'
import { routes } from './server/api/routes';
import mongoose from 'mongoose';
import * as config from "./server/environment/index";

const app = express();
const server = http.createServer(app);
app.use(cors({ origin: '*' }));
app.use(express.json())
app.use(express.urlencoded({ extended: false }));
routes(app);

app.get('/', (req, res)=> {
  res.send(`Server is running!`)
})

mongoose.connect(config.DB_URI as string).then(() => {
  console.log("DB conencted successfully...");
  server.listen(config.PORT, ()=> {
    console.log(`Server listening on: ${config.PORT}`);
  })
}).catch(error => {
  console.log('connection failed.', error);
})

export default app;
