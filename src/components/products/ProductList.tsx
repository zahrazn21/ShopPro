import { useEffect, useState } from "react";
import { addDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  description:string
}

export default function ProductList() {
//   const [products, setProducts] = useState<Product[]>([]);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const snapshot = await getDocs(collection(db, "products"));
//       setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
//     };
//     fetchProducts();
//   }, []);
// const addProduct = async () => {
//   try {
//     await addDoc(collection(db, "products"), {
//       name: "iPhone 15",
//       price: 35000,
//       category: "Mobile",
//       stock: 10,
//       description:"string",
//       image: "https://via.placeholder.com/150",
//       createdAt: serverTimestamp()
//     });
//     console.log("محصول اضافه شد ✅");
//   } catch (error) {
//     console.error("خطا در افزودن محصول:", error);
//   }
// };

  return (
    <div>
        {/* <div onClick={addProduct}>click me</div>
      {products.map(p => (
        <div key={p.id}>
          <img src={p.image} alt={p.name} width={100} />
          <p>{p.name} - {p.price} تومان</p>
        </div>
      ))} */}
    </div>
  );
}
