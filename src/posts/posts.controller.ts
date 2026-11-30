import { Router } from "express";
import { PostsService } from "./posts.service.js";


const router = Router();
const postsService = new PostsService();


router.get('/posts/:id', async (req, res) => {
  const postId = req.params.id;
  const post = await postsService.getPostById(+postId);

  if(post === null) {
    res.status(404).json({message: "Not Found"});
    return;
  }

  res.status(200).json(post);
});

export const postsRouter = router;