const { validationResult } = require('express-validator');
const multer = require('multer');
const jwt = require('jsonwebtoken'); 
const AddCourse = require('../models/AddCourseModel');
const users = require('../models/UserModel')


const storage = multer.memoryStorage();
const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if (!allowedTypes.includes(file.mimetype)) {
            return cb(new Error('Unsupported file type!'), false);
        }
        cb(null, true);
    }
});


const validateToken = (req, res, next) => {
    const token = req.headers.authorization && req.headers.authorization.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({ message: 'Token is not provided. Please log in to continue.' });
    }

    jwt.verify(token, 'supersecretkey12345', (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Token is not valid. Please log in to continue.' });
        }
        req.user = decoded; 
        next(); 
    });
};

const uploadFile = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    if (!req.file) {
        return res.status(400).json({ error: 'No image uploaded' });
    }

    const existingCourse = await AddCourse.findOne({ url: req.body.url });
    if (existingCourse) {
        return res.status(400).json({ message: 'Course already exists' });
    }


    const newFormData = new AddCourse({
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
    });

   
    try {
        await newFormData.save();
        console.log(res)
        res.status(200).json({ message: 'Course added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error saving course data', error });
    }
};


module.exports = {
    uploadFile,
    upload: upload.single('image'), 
    validateToken 
};
