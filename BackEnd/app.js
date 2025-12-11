const express = require('express');
const app = express();
const cors = require('cors');
const {users} = require('./usersList')
app.use(cors())
app.use(express.urlencoded({extended: true}));
app.use(express.json())
app.get('/', (req, res)=>{
    res.status(200).send('Hello word')
})
app.post('/login', (req, res)=>{
    
    const {username, password}=req.body;
    const currUser = users.find(user=> user.name==username)
    if(currUser && currUser.password==password){
            res.status(200).json({success: true,
  token: "dummy-token",
  user: { name: currUser.name, id: currUser.id }
})
    }
    else{
        res.status(401).json({message: "Invalid username or password"})
    }

    
})


app.listen(3000, ()=>{
    console.log('server is running on port 3000')
})