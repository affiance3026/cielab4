const express=require('express');
const app=express();
const port=3000;

app.get('/',(req,res)=>{
res.send('Hello from program4');
});

app.listen(port,()=>console.log('server is runnig in port 3000'));
