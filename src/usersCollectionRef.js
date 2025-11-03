import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

const usersCollectionRef = collection(db, "users");

await addDoc(usersCollectionRef, {
  name: "John Doe",
  email: "john@example.com",
  age: 25,       // new field
  status: "active" // new field
});
