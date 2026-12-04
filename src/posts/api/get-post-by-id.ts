import { API_URL } from "../../shared/config.js";
import { Post } from "../types.js";

const ALL_POSTS_QUERY = `
  query AllPosts($limit: Int, $offset: Int) {
    allPosts(limit: $limit, offset: $offset) {
      id
      title
      content
      image
      authorId
      likesCount
      commentsCount
      creationDate
      modifiedDate
      author {
        id
        username
        firstName
        secondName
        profileImage
      }
      likedByUsers {
        id
        username
      }
    }
  }
`;

export async function fetchAllPosts(limit?: number, offset?: number):Promise<Post[]> {
  const response = await fetch(`${API_URL}graphql`, { 
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: ALL_POSTS_QUERY,
      variables: {
        limit,
        offset,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(result.errors[0].message);
  }

  return result.data.allPosts;
}
