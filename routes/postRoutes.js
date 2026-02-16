const express = require('express');
const  postRoutes = express.Router();

const {addPosts,getPosts,delPosts,updatePost} = require('../controllers/postController')

postRoutes.post('/', addPosts);
postRoutes.get('/', getPosts);
postRoutes.delete('/:id', delPosts);
postRoutes.patch('/:id', updatePost);
module.exports = postRoutes;