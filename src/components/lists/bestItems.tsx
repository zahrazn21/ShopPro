import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Box from "@mui/material/Box";
import { Pagination } from "swiper/modules";
import type { Product } from "../../types/type";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { Link } from "react-router-dom";
import HeaderBox from "../ui/headerBox";
import Skeleton from "@mui/material/Skeleton";
export default function BestItems() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isloading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      const snapshot = await getDocs(collection(db, "products"));
      setProducts(
        snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as unknown as Product)
        )
      );
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <div className="">
      <HeaderBox
        link={"allproducts"}
        state={products}
        title={"Consigue la mejor oferta en"}
        boldTitle={"smartphones"}
      ></HeaderBox>

      {isloading ? (
        <div className=" my-4 h-90 mx-5  bg-none  gird grid-cols-4 gap-5 flex">
          <div>
            <Skeleton variant="rectangular" width={210} height={118} />
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          </div>
          <div>
            <Skeleton variant="rectangular" width={210} height={118} />
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          </div>
          <div>
            <Skeleton variant="rectangular" width={210} height={118} />
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          </div>
          <div>
            <Skeleton variant="rectangular" width={210} height={118} />
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          </div>
          <div>
            <Skeleton variant="rectangular" width={210} height={118} />
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          </div>
        </div>
      ) : (
        <div className="list my-4 h-80 mx-5  bg-none bg-transparent">
          <Swiper
            slidesPerView={5}
            spaceBetween={2}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              "@0.00": {
                slidesPerView: 2,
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
                slidesPerView: 5,
                spaceBetween: 20,
              },
            }}
            modules={[Pagination]}
            className="h-75"
          >
            {products.map((res, i) => (
              <SwiperSlide
                key={i}
                className="border-2 border-[#ededed] w-[150px]  place-items-center hover:border-blue rounded-3xl"
              >
                <Link to={`/product/${res.id}`}>
                  <div className="text-black">
                    <div className="bg-[#f5f5f5] h-40 w-full rounded-t-3xl top-0 relative">
                      {Number(
                        (
                          ((res?.price - res?.final_price) / res?.price) *
                          100
                        ).toFixed(0)
                      ) > 0 && (
                        <div className="bg-blue  absolute right-0 top-0 w-18 h-18 place-content-center place-items-center rounded-tr-3xl rounded-bl-3xl text-white">
                          <div>
                            {(
                              ((res.price - res.final_price) / res.price) *
                              100
                            ).toFixed(0)}
                            %
                          </div>
                          <div>off</div>
                        </div>
                      )}

                      <img
                        src={res.image_url}
                        alt=""
                        className="rounded-t-3xl"
                      />
                    </div>
                    <p className="font-bold my-2 text-[14px] ">{res.name}</p>
                    <div className="border-b-1 border-b-gray-100 my-2 py-2">
                      {res.final_price}
                    </div>
                    {Number(
                      (
                        ((res?.price - res?.final_price) / res?.price) *
                        100
                      ).toFixed(0)
                    ) > 0 && (
                      <div className="text-green-500 text-left px-2 absolute mb-3 bottom-0">
                        {(res.price - res.final_price).toFixed(0)}$ save
                      </div>
                    )}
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
