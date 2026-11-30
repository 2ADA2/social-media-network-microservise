import 'dotenv/config';

interface DataInterface {
  name: string,
  age: number,
  role?: string,
}

const data: DataInterface = {
  name: "ada",
  age: 10,
}

console.log(data.name, data.age, process.env.SOCIAL_API_URL);
