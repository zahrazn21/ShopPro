import React from 'react'
import Navigation from './navigation'
import Menu from '../menu/menu'

export default function Header() {
  return (
    <header className=' '>
      <div className=" max-w-full  lg:mx-40  place-items-center">
        <Navigation></Navigation>
      </div>
      <div className=" border-b-2 border-b-border mt-2"></div>
      <div className=" px-40 place-items-center ">
        <Menu></Menu>
      </div>
      <div className="hidden lg:block mb-5 border-b-2 border-b-border mt-2"></div>
    </header>
  )
}
