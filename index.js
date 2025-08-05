require('dotenv').config()
const express = require('express')
const mongoose =require ('mongoose')
const multer = require('multer')
const bodyParser = require('body-parser')
const cors =require('cors')
const router=require('./router/router')
const AddCourse = require('./models/AddCourseModel')
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const { MongoClient } = require('mongodb');
const users = require('./models/UserModel')
const  authenticateToken =require('./middleware/jwtMiddleware')

require('./dbconncetion/Connection')

const server =express()
dotenv.config();
server.use(cors())
server.use(express.json())
server.use(router)
server.use(bodyParser.json());
server.use(express.urlencoded({ extended: true }));
const PORT =3000 || process.env.PORT
// Set up Multer storage configuration
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });
server.listen(PORT,()=>{
    console.log(`pf server started at port ${PORT }and waitng for client server`);
    
})
// function authenticateToken(req, res, next) {
//     const token = req.headers['authorization'] && req.headers['authorization'].split(' ')[1];

//     if (!token) return res.sendStatus(401);

//     jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
//         // console.log("req",req)
//         // console.log("req user",req.user)
//         if (err) return res.sendStatus(403);
//         req.user = user;
//         next();
//     });
// }
server.get('/',authenticateToken,(req,res)=>{
res.status(200).send(`<h1 style="color:red">pf srevere started and wiatiing for client request</h1>`)
})
server.post('/addcourse', authenticateToken,upload.single('image'), async (req, res) => {
   
    const newFormData = new AddCourse({
        coursename : req.body.coursename,
        content : req.body.content,
        createdby : req.body.createdby,
        createdbyid : req.body.createdbyid,
        description : req.body.description,
        price : req.body.price,
        url : req.body.url,
        image: {
            data: req.file.buffer,
            contentType: req.file.mimetype
        },
    });

    try {
        await newFormData.save();
        res.status(200).json({ message: 'Data submitted successfully!' });
    } catch (error) {
        res.status(500).json({ error: 'Error submitting data' });
    }
});
// Endpoint to retrieve courses
server.get('/courses', authenticateToken,async (req, res) => {
    try {
        const courses = await AddCourse.find({});
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ error });
    }
});

// to retrieve course uismh id
server.get('/courses/:id', authenticateToken,async (req, res) => {
    try {
        // console.log("req:", req.params.id)
        const courseId = req.params.id;
        const course = await AddCourse.findById(courseId); 
        // console.log("course",course)
        if (!course) {
            return res.status(404).send({ message: 'Course not found' });
        }

        res.send(course);
    } catch (error) {
        res.status(500).send({ message: 'Error fetching course', error });
    }
});
// const url = process.env.CONNECTION_STRING
// const dbName = 'lmsData'
// async function main() {
//     const client = new MongoClient(url);
//     await client.connect();
//     console.log('Connected to database');
//     const db = client.db(dbName);
//     // Call your function to add a new field here
//     await addNewField(db);
//     await client.close();
// }

// main().catch(console.error);
// async function addNewField(db) {
//     const collection = db.collection('addcourses');

//     const result = await collection.updateMany(
//         {},
//         { $set: { purchase: false } }
//     );
//     console.log(db)
//     console.log(`${result.modifiedCount} documents were updated`);
// }

// purchase update

// Endpoint to purchase a course
server.post('/user/:uid/purchase/:id',authenticateToken, async (req, res) => {
    // const courseId = req.params.id;
    console.log(req.params)
    const { userId, courseId } = req.params;
    console.log(req.params.uid)
    try {
        console.log(userId)
        const user = await users.findById(req.params.uid);
        if (!user) throw new Error('User not found');

        user.purchasedCourses.push(req.params.id);
        await user.save();
        console.log('Course added successfully');

        res.status(200).send("Course added successfully");
        // Update the purchased field to true for the specified course
        // const result = await AddCourse.updateOne(
        //     { _id: req.params.id },
        //     { $set: { purchase: true } }
           
        // );
        // console.log(result)
        // purchaseCourse(req.params.uid,req.params.id)
        // if (result.modifiedCount === 0) {
        //     return res.status(404).send('Course not found or already purchased');
        // }

        // res.send('Course purchased successfully');
    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
});
// purchase course
async function purchaseCourse(userId, courseId) {
    try {
        console.log(userId)
        const user = await users.findById(userId);
        if (!user) throw new Error('User not found');

        user.purchasedCourses.push(courseId);
        await user.save();
        
        console.log('Course added successfully');
    } catch (error) {
        console.error(error);
    }
}
// fetch purchased courses user specific
server.get('/user/:uid',authenticateToken, async (req, res) => {
    // const courseId = req.params.id;
    console.log(req.params)
    console.log(req.params.uid)
    try {
        const user = await users.findById(req.params.uid).populate('purchasedCourses');
        if (!user) throw new Error('User not found');
        console.log(user)
        return res.send(user.purchasedCourses);
        // return user.purchasedCourses; 
        // getPurchasedCourses(req.params.uid)
    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
});
async function getPurchasedCourses(userId) {
    try {
        const user = await users.findById(userId).populate('purchasedCourses');
        if (!user) throw new Error('User not found');
        console.log(user)
        // return res.send(user.purchasedCourses);
        return user.purchasedCourses; 
    } catch (error) {
        console.error(error);
    }
}


// Get all courses created by the logged-in user
server.get('/usercourses/:uid', authenticateToken, async (req, res) => {
    console.log("uid",req.params.uid)
    const courses = await AddCourse.find({ createdbyid: req.params.uid }).populate('createdbyid','username');
    console.log("courses",courses)
    res.send(courses);
});
server.post('/',authenticateToken,(req,res)=>{
    res.status(200).send(`post request recived`)
    })

   