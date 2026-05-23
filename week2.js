require('dotenv').config();
const express= require('express');
const path=require('path');
const app= express();
const PORT = process.env.PORT||3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log('[${new Date().toISOString()}] ${req.method} request to ${req.url]');
    next();

});

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) =>{
    res.send("My week 2 API!");
});

app.post('/user', (req, res) =>{
    const{name, email}= req.body;
    if(!name||!email){
        return res.status(400).json({error:"missing data: both name and email are required."});
    }
    res.send(`hello,${name}!`);

});

app.get('/user/:id', (req,res) =>{
    res.send(`user ${req.params.id} profile`);
});

app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`);
});


