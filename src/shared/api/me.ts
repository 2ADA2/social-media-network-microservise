import { API_URL } from "../config.js";

export async function me(token: string) {
  const response = await fetch(`${API_URL}me`, {
    headers: {
      "Authorization": token,
    }
  });

  if (!response.ok) {
    if(response.status === 401 ) {
      return null;
    }

    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(result.errors[0].message);
  }

  return result
}