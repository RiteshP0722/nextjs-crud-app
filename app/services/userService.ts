import axios from "axios";
 
 import users from '@/app/data/users.json'
 
const api = axios.create({
  baseURL: "/",
});

export const getUsers = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 500);
  });
};