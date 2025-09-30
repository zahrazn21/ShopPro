import React from "react";
import { FiSearch } from "react-icons/fi";
import { GrList } from "react-icons/gr";
import { RiListUnordered } from "react-icons/ri";
import { RiUser3Line } from "react-icons/ri";
import { BsCartDash } from "react-icons/bs";
import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav
      dir="rtl"
      className="w-full lg:py-14 py-4  flex place-content-center  items-center lg:h-[40px]"
    >
      <div className="leftbar flex-1 flex items-center">
        <div className="bar">
          <ul className="items-center flex">
            <li dir="ltr" className="flex gap-1 items-center">
              <p className="title text-blue text-[20px]">
                <BsCartDash />
              </p>
              <Link to={"/cart"}>
                <div className="icon text-black">market</div>
              </Link>
            </li>
            <li
              dir="ltr"
              className=" lg:flex md:flex hidden  gap-1 items-center border-r-2 px-2 mx-2 border-r-border"
            >
              <div className="icon text-blue text-[20px]">
                <RiUser3Line />
              </div>
              <Link to={"/"}>
                <p className="title text-black">signup / signin</p>
              </Link>
            </li>
          </ul>
        </div>
        <div
          dir="ltr"
          className="search h-12 rounded-xl items-center px-2 flex bg-lightBlue xl:w-[60%] w-[90%]"
        >
          <div className="logosearch text-blue text-[20px]">
            <FiSearch />
          </div>
          <input type="text" className="w-full outline-none mx-2 " />
          <div className="menu text-[20px] text-blue">
            <RiListUnordered />
          </div>
        </div>
      </div>
      <div className="rightbar  gap-2 items-center place-content-center g:flex md:flex hidden">
        <p className="text-[20px] text-[#207cd7] font-bold">MegaMart</p>
        <div className="text-[30px] text-blue rounded-xl p-3  bg-lightBlue">
          <GrList></GrList>
        </div>
      </div>
    </nav>
  );
}
