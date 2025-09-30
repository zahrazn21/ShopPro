import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import img1 from "../../images/1.webp";
// import "swiper/css";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import { Link } from "react-router-dom";
import HeaderBox from "../ui/headerBox";
import type { Product } from "../../types/type";
import Skeleton from "@mui/material/Skeleton";
export default function StockItems() {
  const [stockData, setStockData] = useState<Product[]>([]);
  const [isloading, setIsLoading] = useState(false);
  const dataFetch = async () => {
    setIsLoading(true);
    const q = query(collection(db, "products"), where("in_stock", "==", true));
    const querySnap = await getDocs(q);

    const items: Product[] = querySnap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Product, "id">),
    }));
    setIsLoading(false);

    setStockData(items);
  };
  useEffect(() => {
    dataFetch();
  }, []);
  return (
    <div className="h-full ">
      <HeaderBox
        link={"allproducts"}
        state={stockData}
        title={"Top"}
        boldTitle={"Electronic Brands"}
      ></HeaderBox>
      {isloading ? (
        <div className="my-5 flex items-center gap-5">
          <Skeleton
            sx={{ borderRadius: 8 }}
            variant="rectangular"
            width={410}
            height={318}
          />
          <Skeleton
            sx={{ borderRadius: 8 }}
            variant="rectangular"
            width={410}
            height={318}
          />
          <Skeleton
            sx={{ borderRadius: 8 }}
            variant="rectangular"
            width={410}
            height={318}
          />
        </div>
      ) : (
        <div className="list my-4 h-50  bg-none bg-transparent">
          <Swiper
            slidesPerView={3}
            spaceBetween={10}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              "@0.00": {
                slidesPerView: 1,
                spaceBetween: 50,
              },
              "@0.75": {
                slidesPerView: 2,
                spaceBetween: 2,
              },
              "@1.00": {
                slidesPerView: 2,
                spaceBetween: 40,
              },
              "@1.50": {
                slidesPerView: 3,
                spaceBetween: 60,
              },
            }}
            modules={[Pagination]}
            className=""
          >
            {stockData &&
              stockData.slice(-10).map((res, i) => (
                <SwiperSlide
                  key={i}
                  className="text-center grid place-content-center place-items-center"
                >
                  <Link to={`/product/${res.id}`}>
                    <div className="place-items-center justify-center border-2 rounded-3xl bg-[#f5f5f5] w-80 lg:w-90 h-full border-[#ededed] hover:border-blue ">
                      <img src={res.image_url} alt="" className="rounded-3xl" />
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}
