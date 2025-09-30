import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { useParams } from "react-router-dom";
import type { Product } from "../../types/type";

export default function ShowProduct() {
  const [product, setProduct] = useState<Product>({});
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const q = query(
          collection(db, "products"),
          where("id", "==", Number(id))
        );
        const querySnap = await getDocs(q);
        querySnap.forEach((doc) => {
          setProduct({ id: doc.id, ...doc.data() });
        });
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchData();
  }, [id]);

  const addToCart = async (product: Product) => {
    try {
      const docRef = await addDoc(collection(db, "cart"), {
        productId: product.id,
        name: product.name,
        price: product.final_price,
        quantity: 1,
        image_url: product.image_url,
      });
      console.log("Added to cart: ", docRef.id);
    } catch (e) {
      console.error("Error adding to cart: ", e);
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className=" w-screen h-screen left-0 lg:px-40">
      <div className="grid  grid-cols-2 justify-around mx-2 px-5 py-3">
        <div className="img">
          {product.image_url ? (
            <img
              className="rounded-3xl"
              src={product.image_url}
              alt={product.image_alt || product.name}
            />
          ) : (
            <p>No image</p>
          )}
        </div>
        <div className="descriptions grid gap-5 text-left mx-5">
          <h2 className="text-[22px] font-bold">{product.name}</h2>
          <p>Price: {product.price}</p>
          <div>
            <p>{product.rating}</p>
          </div>
          <p>{product.description}</p>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white"
          >
            add to basket
          </button>
        </div>
      </div>
    </div>
  );
}
