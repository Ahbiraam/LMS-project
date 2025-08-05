const mongoose = require('mongoose')

const dbConnection =process.env.CONNECTION_STRING

mongoose.connect(dbConnection).then(res=>{
   
    useNewUrlParser: true;
    useUnifiedTopology: true;
    serverSelectionTimeoutMS: 20000;
    console.log("mongo db atlass connected sucesssfully with pf server");
    
}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})