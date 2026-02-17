
import express from 'express';
 const app = express();
import userdata from './user.json' with {type:'json'}

app.get('/',(req,resp)=>{
    resp.send(userdata)
});

app.get('/user/:id',(req,resp)=>{
    let id = req.params.id
    let filterdata = userdata.filter((user)=>user.id==id)
    resp.send(filterdata)
});

app.get('/username/:name',(req,resp)=>{
    let name = req.params.name
    let filterdata = userdata.filter((user)=>user.name.toLowerCase()==name.toLowerCase())
    
    // Check if any data found
    if (filterdata.length > 0) {
        resp.send(filterdata);
    } else {
        resp.status(404).send({ message: "User not found" });
    }

    
});

 app.listen(8000);