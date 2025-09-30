import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import img1 from "../../images/2.jpg";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import type { Product } from "../../types/type";
import { Link } from "react-router-dom";
import Skeleton from "@mui/material/Skeleton";
// import 'swiper/css';

export default function DailyEssentials() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isloading, setIsLoading] = useState(false);

  const getProducts = async () => {
    try {
      setIsLoading(true);
      const q = query(
        collection(db, "products"),
        where("category", "==", "Daily Essentials")
      );
      const querySnap = await getDocs(q);
      setProducts(
        querySnap.docs.map(
          (doc: { id: any; data: () => unknown }) =>
            ({ id: doc.id, ...doc.data() } as unknown as Product)
        )
      );
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <header
        dir="rtl"
        className="flex  w-full border-b-2  border-border items-center justify-between mt-30"
      >
        <div className="flex items-center">
          <div>View All</div>
          <div>logo </div>
        </div>
        <div className="border-b-3 py-3  border-b-blue lg:text-[20px] text-[14px] px-1 font-bold">
          Daily <span className="text-blue">Essentials</span>{" "}
        </div>
      </header>

      {
        isloading ?
         <div className="my-5 flex items-center gap-5 justify-between">
          <Skeleton
            sx={{ borderRadius: "20%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "20%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "20%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
           <Skeleton
            sx={{ borderRadius: "20%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "20%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
             <Skeleton
            sx={{ borderRadius: "20%" }}
            variant="rectangular"
            width={130}
            height={130}
          />
          <Skeleton
            sx={{ borderRadius: "20%" }}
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
          {products.map((res, i) => (
            <SwiperSlide key={i}>
              <Link
                to={`/product/${res.id}`}
                className="text-center grid place-items-center "
              >
                <div className="place-items-center justify-center border-2 rounded-3xl bg-[#f5f5f5] w-30 h-30  border-[#ededed] hover:border-blue ">
                  <img
                    src={res.image_url}
                    alt=""
                    className="object-cover rounded-3xl h-full w-full"
                  />
                </div>
                <p className="text-black">{res.name}</p>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      }

    </div>
  );
}
