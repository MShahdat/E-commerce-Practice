import React, { useContext } from 'react';
import { RxCross2 } from "react-icons/rx";
import { FaMinus, FaPlus } from "react-icons/fa";
import { dataContext } from '../context/Context';

const Cart = () => {

    const [, , , isActive, handleClose, , cart, , , removeCart, quantityIncrement, quantityDecrement, subtot, totCart, shippingFee, tot, summary, setSummary] = useContext(dataContext)

    return (
        <div className={`flex px-4 py-4 flex-col justify-between fixed right-0 top-20 backdrop-blur-lg bg-white/80 shadow-2xl rounded-xl z-40 w-[400px] h-[550px] transform transition-transform duration-400 ${isActive === 'cart' ? 'translate-x-0' : 'translate-x-full'}`}>
            <RxCross2 onClick={handleClose} className='size-6 absolute right-2 top-2 bg-gray-200 rounded-full' />
            <p className='text-2xl font-bold absolute left-1/2 transform -translate-x-1/2 top-4'>My cards</p>
            <div className='overflow-auto mt-8'>
                {cart.length === 0 ?
                    (<p className='text-center text-gray-600 mt-8'>Product Not Added</p>)
                    : (
                        cart.map((product, idx) => {
                            return (
                                <div key={idx} className='flex flex-col justify-between'>
                                    <div className={`mt-0 p-1.5 flex items-center justify-between ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                                        <div className='flex items-center gap-3'>
                                            <img src={product.image} className='w-16 h-18 rounded object-cover'></img>
                                            <div className='-mt-1'>
                                                <h3 className='text-[14px] line-clamp-1 font-medium text pb-0.5'>{product.name}</h3>
                                                <div className='mt-0.5 flex items-center gap-2'>
                                                    <button
                                                        onClick={() => {
                                                            quantityDecrement(product)
                                                        }}
                                                        className=' px-0.5 py-0.5 text-xs bg-white font-bold'><FaMinus /></button>
                                                    <p className=' px-0.5 py-0 text-[15px] font-bold'>{product.quantity}</p>
                                                    <button
                                                        onClick={() => {
                                                            quantityIncrement(product)
                                                        }}
                                                        className=' px-0.5 py-0.5 text-xs bg-white font-bold'><FaPlus /></button>
                                                </div>
                                                <div className='flex items-center'>
                                                    <p className='font-bold text-[12px] text-green-700 px-2 '>${product.price.toFixed(2)}</p>
                                                    {(product.oldPrice > 0 || product.oldPrice !== null) &&
                                                        <p className='font-bold text-[12px] line-through text-red-700  px-2 '>${product.oldPrice.toFixed(2)}</p>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <RxCross2
                                                onClick={() => {
                                                    removeCart(product)
                                                }}
                                                className='size-5 text-gray-700' />
                                        </div>
                                    </div>

                                </div>
                            )
                        })
                    )
                }
            </div>

            <div className='flex flex-col gap-2'>
                <div className={`mt-2 px-2 flex items-center justify-between ${cart.length === 0 ? "hidden" : "block"}`}>
                    <p className='text-md font-medium text-gray-600'>Subtotal</p>
                    <p className='font-medium text-green-700'>$ {subtot.toFixed(2)}</p>
                </div>
                <button
                    onClick={() => {
                        handleClose()
                        console.log('clicked')
                        setSummary(true)
                    }}
                    disabled={cart.length === 0}
                    className={` mt-1 rounded-2xl py-2 text-md font-bold ${cart.length === 0 ? "bg-gray-200 text-gray-600 cursor-not-allowed" : "bg-orange-600 active:bg-orange-700 cursor-pointer text-white"}`}>Checkout</button>
                {/* <button onClick={handleClose} className='bg-gray-300 rounded-2xl py-2 text-black text-md font-bold'>Cancel</button> */}
            </div>
        </div>
    );
};

export default Cart;