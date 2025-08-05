const express = require('express')
const userController= require('../controllers/UserController')
const projectController= require('../controllers/ProjectController')

const multerMiddleware = require('../middleware/multerMiddleware')
const jwtMiddleware = require('../middleware/jwtMiddleware')


const router =new express.Router()

// reg
router.post('/register',userController.registerController)

router.post('/login',userController.loginController)

// router.post('/addcourse',multerMiddleware.single("image" ),projectController.AddCourseContrller)
router.post('/addcourse',multerMiddleware.single("image" ),projectController.uploadFile)


// edit

router.put('/user/edit',jwtMiddleware,userController.editProfileController)

// search
router.get('/courses/search',jwtMiddleware,userController.searchCoursesController);
// update course
router.put('/courses/edit/:id',jwtMiddleware,multerMiddleware.single("image" ),userController.updateCoursesController);
// delete course
router.delete('/deletecourse/:id',jwtMiddleware,userController.DeleteoursesController);







module.exports=router