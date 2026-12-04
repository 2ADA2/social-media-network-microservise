import { API_URL } from "../../shared/config.js";

export const getAllPostsCount = async (): Promise<number> => {
  const response = await fetch(`${API_URL}graphql`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: "query PostsTotal { postsTotal }",
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();
  return json.data.postsTotal;
};
