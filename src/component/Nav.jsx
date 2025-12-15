import React, { useContext, useState } from 'react';
import { MdOutlineSearch } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { dataContext } from '../context/Context';


const Nav = () => {

    const [name, isScroll, handlePanel, isActive, handleClose, , , , wish, , , , , totCart] = useContext(dataContext)
    // console.log(name)

    const [search, setSerarch] = useState('')

    const clear = () => {
        // clear input and broadcast empty search so products reset
        setSerarch('')
        try {
            window.dispatchEvent(new CustomEvent('product-search', { detail: '' }))
        } catch (err) { /* no-op */ }
    }
    const handleFocus = () => {
        const focus = document.getElementById('focus');

        if (focus) {
            focus.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <div className={`bg-black text-white sticky left-0 top-0 z-50`}>
            <div className='max-w-7xl px-4 py-4 mx-auto'>
                <div className='flex items-center justify-between'>
                    <img src='https://images.unsplash.com/photo-1649180566282-9a7f37782f74?q=80&w=1162&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' className='h-12 w-12 rounded-full '></img>

                    <div className='flex items-center gap-8'>
                        <div className='relative'>
                            <form>
                                <input onFocus={handleFocus} onChange={(e) => {
                                    const val = e.target.value
                                    setSerarch(val)
                                    // broadcast the search so Product.jsx can listen and filter by name
                                    try {
                                        window.dispatchEvent(new CustomEvent('product-search', { detail: val }))
                                    } catch (err) {
                                        // no-op in environments that restrict CustomEvent
                                    }
                                }} type='text' placeholder='search..' value={search} className='text-gray-600
                         bg-white rounded-full w-72 pl-10 py-2 outline-none font-medium'></input>
                            </form>
                            <MdOutlineSearch className='size-6 absolute left-2 top-[25%] text-gray-600' />
                            {search.length > 0 &&
                                <RxCross2 onClick={clear} className='size-5 absolute right-4 top-[25%] text-gray-600' />
                            }
                        </div>

                        <div onClick={() => {
                            handlePanel('wishlist')
                        }} className='relative cursor-pointer'>
                            <FaHeart className='size-5' />
                            {
                                wish.length > 0 && 
                                <p className='absolute left-4 text-[12px] bottom-2.5 text-whtie rounded-full px-1.5 bg-red-600 font-bold'>{wish.length}</p>
                            }  
                        </div>
                        <div onClick={()=> {
                            handlePanel('cart')
                        }} className='relative cursor-pointer'>
                            {
                                totCart > 0 && 
                                <p className='absolute left-4 bottom-2.5 text-[12px] font-bold text-white rounded-full px-1.5 bg-red-600 '>{totCart}</p>
                            }
                            <FaShoppingCart className='size-5' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nav;
