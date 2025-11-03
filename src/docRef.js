import { doc, updateDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

// Reference to a specific document
const docRef = doc(db, "users", "USER_DOCUMENT_ID"); // replace with collection ID & document ID

// Add/update field
await updateDoc(docRef, {
  age: 25,       // new field
  status: "active" // another new field
});

console.log("Field added successfully!");
