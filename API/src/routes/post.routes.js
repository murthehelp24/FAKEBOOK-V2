import express from 'express'
import { createPost, deletePost, getAllPost, updatePost } from '../controllers/post.controller.js'
import { createLike, deleteLike } from '../controllers/like.controller.js'


const postRoute = express.Router()

postRoute.get('/', getAllPost)
postRoute.post('/:id/like', createLike)
postRoute.delete('/:id/like', deleteLike)
postRoute.post('/', createPost)
postRoute.put('/:id', updatePost)
postRoute.delete('/:id', deletePost)






export default postRoute