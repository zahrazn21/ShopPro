import React, { useEffect } from "react";
import Header from "../header/header";
import BestItems from "../lists/bestItems";
import TopItems from "../lists/topCategory";
import TopElectrinicBrands from "../lists/stockItems";
import SlickSlider from "../../slider/SlickSlider";
import DailyEssentials from "../lists/dailyEssentials";
import Footer from "../footer/Footer";
import ProductList from "../products/ProductList";
import Login from "../login/login";
import SignUp from "../signUp/signUp";
import { useAuth } from "../../firebase/useAuth";
import { uploadProducts } from "../products/uploadProducts";
import { addDoc, collection, doc, getDoc } from "firebase/firestore";
import data from "../../data/db.json";
import { db } from "../../firebase";

export default function Dasboard() {
  // const user = useAuth();

  // useEffect(() => {
  //   const products = data.products; // ✅ حالا آرایه‌ست

  //   const uploadProducts = async () => {
  //     console.log(products); // باید یه آرایه باشه

  //     try {
  //       for (const product of products) {
  //                   const ref = doc(collection(db, "products"), product.id.toString());


  //         const snap = await getDoc(ref);
  //           if (!snap.exists()) {
  //           await addDoc(collection(db, "products"), {
  //             ...product,
  //             createdAt: new Date(),
  //           });
  //           console.log(`✅ محصول ${product.name} اضافه شد`);
  //         } else {
  //           console.log(`⚠️ محصول ${product.name} از قبل وجود داره`);
  //         }
        
  //       }
  //     } catch (err) {
  //       console.error("❌ خطا:", err);
  //     }
  //   };

  //   uploadProducts();
  // }, []);

  // useEffect(() => {
  //   const products = data.categories; // ✅ حالا آرایه‌ست

  //   const uploadProducts = async () => {
  //     console.log(products); // باید یه آرایه باشه

  //     try {
  //       for (const product of products) {
  //                   const ref = doc(collection(db, "categories"), product.id.toString());


  //         const snap = await getDoc(ref);
  //           if (!snap.exists()) {
  //           await addDoc(collection(db, "categories"), {
  //             ...product,
  //             createdAt: new Date(),
  //           });
  //           console.log(`✅ محصول ${product.title} اضافه شد`);
  //         } else {
  //           console.log(`⚠️ محصول ${product.title} از قبل وجود داره`);
  //         }
        
  //       }
  //     } catch (err) {
  //       console.error("❌ خطا:", err);
  //     }
  //   };

  //   uploadProducts();
  // }, []);

  return (
    <>
      <div className="max-w-full">
        <Header></Header>
      </div>
      {/* <div className='h-75 flex justify-center items-center w-screen px-40 my-5'> */}
      <SlickSlider></SlickSlider>
      {/* </div> */}
      <div className="lg:mx-40">
        <BestItems></BestItems>
      </div>
      <div className="lg:mx-40">
        <TopItems></TopItems>
      </div>
      <div className="lg:mx-40 ">
        <TopElectrinicBrands></TopElectrinicBrands>
      </div>
      <div className="lg:mx-40 ">
        <DailyEssentials></DailyEssentials>
      </div>
      <ProductList></ProductList>
      <Footer></Footer>
    </>
  );
}
