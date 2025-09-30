import React from "react";
import products from "../../data/db.json";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";
export async function uploadProducts() {
  try {
    for (const product of products) {
      await addDoc(collection(db, "products"), {
        name: product.name,
        price: product.price,
        category: product.category,
        stock: product.stock,
        image: product.image,
        description:product.description,
        raiting:product.raiting,
        createdAt: new Date()
      });
    }
  } catch (error) {
    console.log('error',error);
    
  }
}
// uploadProducts();
