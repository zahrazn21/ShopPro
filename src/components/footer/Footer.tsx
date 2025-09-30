import React from "react";

export default function Footer() {
  const MostPopularCategories = [
    "Staples",
    "Beverages",
    "Personal Care",
    "Home Care",
    "Baby Care",
    "Vegetables & Fruits",
    "Snacks & Foods",
    "Dairy & Bakery",
  ];
  const CustomerServices = [
    "About Us",
    "Terms & Conditions",
    "FAQ",
    "Privacy Policy",
    "E-waste Policy",
    "Cancellation & Return Policy",
  ];
  return (
    <div dir="rtl" className="bg-blue w-full flex justify-between px-40   h-full py-5 lg-:h-[500px] mt-20">
      <div dir="ltr">
          <p className="border-b-2 w-fit text-white border-white py-2 my-2 text-[21px] ">
           Services
        </p>
        <ul  className="list-disc  text-left gap-2 grid">
          {MostPopularCategories.map((cat, i) => (
            <li key={i} className="text-white">
              {cat}
            </li>
          ))}
        </ul>
      </div>
      <div dir="ltr" className="">
        <p className="border-b-2 w-fit text-white border-white py-2 my-2 text-[21px] ">
          Customer Services
        </p>
        <ul  className="list-disc  text-left gap-2 grid">
          {CustomerServices.map((cat, i) => (
            <li key={i} className="text-white">
              {cat}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h1>MegaMart</h1>
        <p>Contact Us</p>
        <div className="flex items-center">
          <div className="logo"></div>
          <div>
            <p className="title"></p>
            <p className="number"></p>
          </div>
        </div>
        <p>Dowr load App</p>
      </div>
    </div>
  );
}
