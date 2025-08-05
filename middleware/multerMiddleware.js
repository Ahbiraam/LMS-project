const multer =require('multer')

// const storage =multer.diskStorage({
//     destination:(req,file,callback)=>{
//         callback(null,"./uploads")
//     },
//     filename:(req,file,callback)=>{
//         callback(null,`image-${Date.now()}-${file.originalname}`)
//     }
// })
const storage = multer.memoryStorage();
const multerMiddleware =multer({
    storage

})

module.exports =multerMiddleware