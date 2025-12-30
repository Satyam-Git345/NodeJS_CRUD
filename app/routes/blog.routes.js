const express=require('express');
const { createBlog,findAllBlogs,getBlog,deleteBlog,updateBlog} = require('../controller/blog.controller');
const router=express.Router();


router.post('/create-blog',createBlog);
router.get('/findallblogs',findAllBlogs);
router.get('/getblog/:id',getBlog);
router.delete('/deleteblog/:id',deleteBlog);
router.put('/updateblog/:id',updateBlog);



module.exports=router