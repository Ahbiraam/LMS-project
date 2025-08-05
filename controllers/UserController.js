const users = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const Course =require('../models/AddCourseModel')

// Register Controller
exports.registerController = async (req, res) => {
    console.log("Inside register controller");
    const { username, email, password } = req.body;
    console.log(username, email, password);
    
    try {
        const existingUser = await users.findOne({ email });
        console.log(existingUser);

        if (existingUser) {
            return res.status(406).json("Account already exists, please login.");
        } else {
            const newUser = new users({
                username, email, password
            });
            await newUser.save();
            res.status(200).json(newUser);
        }
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
}

// Login Controller
exports.loginController = async (req, res) => {
    console.log("Inside login controller");
    // console.log("request",req)
    const { email, password } = req.body;
    console.log("login",email, password);

    try {
        const existingUser = await users.findOne({ email, password });
        if (existingUser) {
            const token = jwt.sign({ userId: existingUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.status(200).json({
                user: existingUser,
                token
            });
        } else {
            res.status(404).json("Invalid email/password");
        }
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
}

// edit profile
exports.editProfileController =async (req,res)=>{
    console.log("inside edit profile controller");
    const {username,email,password,userid}=req.body
    try {
        const updateUser = await users.findByIdAndUpdate({_id:userid},{ username,email,password },{new:true})
        await updateUser.save()
        res.status(200).json(updateUser)
        
    } catch (err) {
        res.status(401).json(err)
        
    }
}


// Search Courses Controller
exports.searchCoursesController = async (req, res) => {
    console.log(req.query)
    const { query } = req.query; 
    try {
    let courses;

        if (!query) {
            courses = await Course.find({});
            // return res.status(400).json({ message: "Search query is required" });
        }
        else{
        const regex = new RegExp(query, "i");

       
        courses = await Course.find({ coursename: regex });
        }

        if (courses.length === 0) {
            return res.status(404).json({ message: "No courses found" });
        }

        res.status(200).json(courses);
    } catch (error) {
        console.error("Error during course search:", error);
        res.status(500).json({ error: "Internal server error" });
        
    }
};
exports.updateCoursesController = async (req, res) => {
    console.log("test",req.body)
    console.log(req.params.id)
    const id = req.params.id;
    const { coursename,createdby, price, description, content, url } = req.body; 
   
    try {
        const updatedCourse = await Course.findByIdAndUpdate({_id:id}, { 
            coursename: req.body.coursename,
        content: req.body.content,
        createdby: req.body.createdby,
        createdbyid: req.body.createdbyid,
        description: req.body.description,
        price: req.body.price,
        url: req.body.url,
        image: {
            data: req.file.buffer,
            contentType: req.file.mimetype
        },
         }, { new: true });
        console.log(updatedCourse)
        res.json(updatedCourse);
    } catch (error) {
        console.log(res)
        console.log(error)
        res.status(400).json({ message: error.message });
    }
}
exports.DeleteoursesController = async (req, res) => {
    console.log("delete",req.params.id)
    const id = req.params.id;   
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        // console.log(course)
        if (!course) return res.status(404).send();
        res.send(course);
    } catch (error) {
        res.status(500).send(error);
    }
}