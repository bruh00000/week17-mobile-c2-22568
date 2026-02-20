// const express = require('express');
import express from 'express';
import morgan from 'morgan';
import config from './config/index.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = config.PORT;

app.use(morgan('dev'));

//Method:GET=> Routing: Client request to server
app.get('/', (req, res) => {
    // return res.send('API is working with Express');
    return res.status(200).json({ message: 'API is working with Express' });
})

app.post('/', (req, res) => {
    console.log('received data: ', req.body);
    console.log("Name : ", req.body.name);
    console.log("Laser ID : ", req.body.laserID);

    
    return res.status(200).json({
         message: 'Data received successfully',
         data: req.body
    });
})

app.listen(PORT, () => {
    return console.log(`Server is running on port ${PORT}`);
})