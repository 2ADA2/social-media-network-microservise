import { API_URL } from "../../shared/config.js";

export async function getAllGroups () {
   const response = await fetch(`${API_URL}groups`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(result.errors[0].message);
  }

  console.log(result);
  return result;
}