const { type,contentType } = require('express/lib/response')
const mongoose =require ('mongoose')
const addcourseSchema = new mongoose.Schema({
    coursename: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    createdby: {
        type: String,
        required: true
    },
    createdbyid: {
        type: mongoose.Schema.Types.ObjectId, ref: 'users',
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        contentType: String,
        data: Buffer,
    
    },
    price: {
        type: Number,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    purchase: {
        type: Boolean,
        default: false
    }
})
module.exports = mongoose.model('AddCourse', addcourseSchema);

