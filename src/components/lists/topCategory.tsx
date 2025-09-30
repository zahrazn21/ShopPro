import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import type { Category } from "../../types/type";
import HeaderBox from "../ui/headerBox";
import { Link } from "react-router-dom";
import Skeleton from "@mui/material/Skeleton";
// import 'swiper/css';

export default function topCategory() {
  //   const [products, setProducts] = useState<Product[]>([]);
  const [isloading, setIsLoading] = useState(false);

  const [category, setCategory] = useState<Category[]>([]);
  //   const [click, setClick] = useState("");
  //   const getProducts = async () => {
  //     try {
  //       console.log("click", click);

  //       const q = query(
  //         collection(db, "products"),
  //         where("category", "==", click)
  //       );
  //       const querySnap = await getDocs(q);
  //       setProducts(
  //         querySnap.docs.map(
  //           (doc) => ({ id: doc.id, ...doc.data() } as unknown as Product)
  //         )
  //       );
  //       console.log(
  //         "ddd",
  //         querySnap.docs.map(
  //           (doc) => ({ id: doc.id, ...doc.data() } as unknown as Product)
  //         )
  //       );
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };

  const getCategory = async () => {
     setIsLoading(true);
    const res = await getDocs(collection(db, "categories"));
    setCategory(
      res.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as unknown as Category)
      )
    );
       setIsLoading(false);

  };

  useEffect(() => {
    getCategory();
  }, []);
  //   useEffect(() => {
  //     getProducts();
  //   }, [click]);
  return (
    <div>
      <HeaderBox
        link={"allproducts"}
        state={category}
        title={" Compra en las categorías"}
        boldTitle={"principales"}
      ></HeaderBox>



     {
      isloading?
      <div className="my-5 flex items-center gap-5 justify-between">
          <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
           <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
             <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "100%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
        </div>
        :
 <div className="list flex w-full  my-4 h-35  bg-none bg-transparent">
        <Swiper
          slidesPerView={7}
          spaceBetween={10}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            "@0.00": {
              slidesPerView: 3,
              spaceBetween: 5,
            },
            "@0.75": {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            "@1.00": {
              slidesPerView: 3,
              spaceBetween: 40,
            },
            "@1.50": {
              slidesPerView: 7,
              spaceBetween: 50,
            },
          }}
          modules={[Pagination]}
          className=""
        >
          {category.map((res, i) => (
            <SwiperSlide
              //  onClick={() => setClick(res.title)}
              key={i}
            >
              <Link
                className="text-center  grid place-items-center"
                to={"/allproducts"}
                state={{ category: res.title }}
              >
                <div className="place-items-center justify-center border-2 rounded-full bg-[#f5f5f5] w-30 h-30  border-[#ededed] hover:border-blue ">
                  <img
                    src={res.image_url}
                    alt=""
                    className="object-cover h-full w-full  rounded-full "
                  />
                </div>
                <p className="text-black">{res.title}</p>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
     }
     
    </div>
  );
}
