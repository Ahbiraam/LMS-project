const jwt =require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{

    console.log("inside the jwt mddleware");
    
//     // get token from req header
//     const token =req.headers["authorization"].split(" ")[1]
//     console.log(token);
    
//     // verify token
//     if(token)
//    {
//     try {
//         const jwtResponse =jwt.verify(token,process.env.JWT_SECRET)
//         console.log(jwtResponse);
        
//         req.userId =jwtResponse.userId
//         next()

//     } catch  {
//         res.status(401).json("pleae login to procced this step")
//     }
//    }else{
//     res.status(406).json("Authantication failed misses token")
//    }
const token = req.headers['authorization'] && req.headers['authorization'].split(' ')[1];
console.log(token)
    if (!token) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        // console.log("req",req)
        // console.log("req user",req.user)
        if (err) return res.sendStatus(err);
        req.user = user;
        next();
    });
}
module.exports=jwtMiddleware