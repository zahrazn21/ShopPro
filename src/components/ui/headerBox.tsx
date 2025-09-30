import React from "react";
import { Link } from "react-router-dom";
import { MdArrowForwardIos } from "react-icons/md";
import type { Product } from "../../types/type";

interface propsType{
    link:string
    title:string
    boldTitle:string
    state:Product[]
}
export default function HeaderBox({link,title,boldTitle,state}:propsType) {
  return (
    <header
      dir="rtl"
      className="flex  w-full border-b-2  border-border items-center justify-between mt-30"
    >
      <Link to={`/${link}`} state={{ state }}>
        <div dir="ltr" className="flex items-center gap-1">
          <div className="text-gray-500 text-[14px]">View All</div>
          <div className="text-blue">
            <MdArrowForwardIos />
          </div>
        </div>
      </Link>

      <div className="border-b-3 py-3   border-b-blue lg:text-[20px] text-[14px] px-1 font-bold">
        {title}{" "}
        <span className="text-blue" >
        {boldTitle}
        </span>
      </div>
    </header>
  );
}
