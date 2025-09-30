import React from 'react'

export default function Menu() {
    const dataMenu = [
        { title: "Groceries" },
        { title: "Premium Fruits" },
        { title: "Home & Kitchen" },
        { title: "Fashion" },
        { title: "Electronics" },
        { title: "Beauty" },
        { title: "Home Improvement" },
        { title: "Sports, Toys & Luggage" },


    ]
    return (
        <div className='place-content-center place-items-center  hidden lg:flex'>
            <ul className='flex my-2 items-center w-full size-full lg:gap-6 gap-2'>
               {
                dataMenu.map((res,i)=>(
                    <li key={i} className='bg-lightBlue my-1  px-4 py-1 rounded-2xl'>{res.title}</li>
                ))
               }
            </ul>
        </div>
    )
}
