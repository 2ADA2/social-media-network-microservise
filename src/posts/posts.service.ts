import { fetchAllPosts } from "./api/get-post-by-id.js";
import { Post } from "./types.js";
import { getAllPostsCount } from "./api/get-all-posts-count.js";

const chunkSize = 100;

export class PostsService {
  public async getPostById(id: number): Promise<Post | null> {
    const total: number = await getAllPostsCount();

    for (let current = 0; current < total; current += chunkSize) {
      const posts: Post[] = await fetchAllPosts(chunkSize, current);

      for (const currentPost of posts) {

        if (currentPost.id === id) {
          return currentPost;
        }
      }
    }

    return null;
  }
}
