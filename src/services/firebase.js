

import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyD4ZacOrxCcUSpqgVz2k2Wm6s3qiryfRrI",
  authDomain: "course-app-f90cf.firebaseapp.com",
  projectId: "course-app-f90cf",
};


const app = initializeApp(firebaseConfig);
export const BASE_URL =
  "https://course-app-f90cf-default-rtdb.firebaseio.com/";
