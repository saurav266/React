import express from 'express';
import morgan from 'morgan';
const app = express();
 import connect from './db/db.js';


app.use(morgan('dev')); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



connect();

app.get('/', (req, res) => {
    res.send('Hello World!');
});

export default app;

