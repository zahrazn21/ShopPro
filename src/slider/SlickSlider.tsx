import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { collection, doc, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Autoplay } from "swiper/modules";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";
interface Banner {
  id: string;
  image_url: string;
  title?: string;
  link?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PrevArrow = (props: any) => {
  const { style, onClick } = props;

  return (
    <div
      className="top-[35%]  left-[-30px] text-blue w-18 h-18 bg-lightBlue absolute"
      style={{
        ...style,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "50%",
        zIndex: 10,
      }}
      onClick={onClick}
    >
      <IoIosArrowBack></IoIosArrowBack>
    </div>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const NextArrow = (props: any) => {
  const { style, onClick } = props;
  return (
    <div
      className="top-[35%] right-[-30px] text-blue w-18 h-18 bg-lightBlue absolute"
      style={{
        ...style,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "50%",
        zIndex: 10,
      }}
      onClick={onClick}
    >
      <IoIosArrowForward></IoIosArrowForward>
    </div>
  );
};

export default function SlickSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    autoplay: true,
    autoplaySpeed: 5000,
  };
  const [banners, setBanners] = useState<string[]>([]);
  const [isloading, setIsLoading] = useState(false);
  const getBanners = async () => {
    setIsLoading(true);
    try {
      const res = await getDocs(collection(db, "baner"));
      if (!res.empty) {
        const docData = res.docs[0].data();
        setBanners(docData.img_url || []);
        setIsLoading(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getBanners();
    console.log(banners);
  }, []);
  return (
    <div
      className="w-[85%] lg:w-[80%] lg:h-[300px] h-[40%]"
      style={{ marginTop: "20px", borderRadius: "20px", margin: "0 auto" }}
    >
      {isloading ? (
        <div>
          <Skeleton sx={{borderRadius:8 , width:"100%"}} variant="rectangular"  height={350} />
          
        </div>
      ) : (
        <Slider {...settings}>
          {banners.map((res) => (
            <img
              src={res}
              alt=""
              className="rounded-3xl h-[350px] object-cover"
            />
          ))}
        </Slider>
      )}
    </div>
  );
}
