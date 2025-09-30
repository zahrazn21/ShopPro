import React, { useEffect, useState } from "react";
import { collection, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import type { Product } from "../../types/type";
import { getAuth } from "firebase/auth";

interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image_url: string;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const auth = getAuth();
  const user = auth.currentUser;
  const cartCollection = user
    ? collection(db, "users", user.uid, "cart")
    : collection(db, "cart"); 

  const fetchCart = async () => {
    setLoading(true);
    try {
      const querySnap = await getDocs(cartCollection);
      const items = querySnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as CartItem[];
      setCartItems(items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

    const updateQuantity = async (item: CartItem, delta: number) => {
    const newQty = item.quantity + delta;
    if (newQty < 1) return;
    try {
      await updateDoc(doc(cartCollection, item.id), { quantity: newQty });
      setCartItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, quantity: newQty } : i))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (item: CartItem) => {
    try {
      await deleteDoc(doc(cartCollection, item.id));
      setCartItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch (err) {
      console.error(err);
    }
  };

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (loading) return <div>Loading...</div>;
  if (cartItems.length === 0) return <div>your cart is empthy</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4"> your cart </h2>
      <div className="grid gap-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center border p-2 rounded">
            <img src={item.image_url} alt={item.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1 mx-4">
              <h3 className="font-bold">{item.name}</h3>
              <p>price: {item.price.toLocaleString()} $</p>
              <div className="flex items-center mt-2 gap-2">
                <button
                  onClick={() => updateQuantity(item, -1)}
                  className="border px-2 rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item, 1)}
                  className="border px-2 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item)}
                  className="text-red-500 ml-4"
                >
                  delet
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 font-bold text-lg">
        total: {total.toLocaleString()} 
      </div>
    </div>
  );
}
