import React, { useContext } from 'react';
import { RxCross2 } from "react-icons/rx";
import { FaMinus, FaPlus } from "react-icons/fa";
import { dataContext } from '../context/Context';

const WishList = () => {

    // dataContext contains many values; pull what we need and isInCart helper
    const [, , , isActive, handleClose, addToCart, cart, , wish, , , , , , , , , , , , , setWish] = useContext(dataContext);

    return (
        <div className={`flex px-4 py-4 flex-col justify-between fixed right-0 top-20 backdrop-blur-lg bg-white/80 shadow-2xl rounded-xl z-40 w-[400px] h-[550px] transform transition-transform duration-400 ${isActive === 'wishlist' ? 'translate-x-0' : 'translate-x-full'}`}>
            <RxCross2 onClick={handleClose} className='size-6 absolute right-2 top-2 bg-gray-200 rounded-full' />
            <p className='text-2xl font-bold absolute left-1/2 transform -translate-x-1/2 top-4'>My Wishlist</p>
            <div className='overflow-auto mt-8'>
                {
                    wish.length === 0 ? (
                        (<p className='text-center text-gray-600 mt-8'>Wishlisht Not Added</p>)
                    ) : (
                        wish.map((product, idx) => {
                            return (
                                <div key={idx} className='flex flex-col justify-between'>
                                    <div className={`flex justify-between items-center ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                                        <div className={`w-2/3 mt-0 flex items-center justify-between `}>
                                            <div className='flex items-center gap-3 p-1.5'>
                                                <img src={product.image} className='w-16 h-18 rounded object-cover'></img>
                                                <div className='flex flex-col gap-1'>
                                                    <h3 className='text-[14px] leading-tight font-medium line-clamp-1 text'>{product.name}</h3>
                                                    <div className='flex items-center'>
                                                        <p className='font-bold text-[12px] text-green-700 px-2 '>${product.price.toFixed(2)}</p>
                                                        {(typeof product.oldPrice === 'number' && product.oldPrice > 0) && (
                                                            <p className='font-bold text-[12px] line-through text-red-700  px-2 '>${product.oldPrice.toFixed(2)}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                        </div>

                                        <div className='w-1/3 flex flex-col gap-2 items-center '>
                                            <p className='text-xs'>{product.addedDate}</p>
                                            <button
                                            onClick={()=> { addToCart(product) }}
                                            disabled={cart.some(item => item.id === product.id)}
                                            className={`font-medium text-sm px-4 py-0.5 rounded-full ${cart.some(item => item.id === product.id) ? 'bg-gray-200 text-orange-700' : 'text-white bg-orange-700' } `}>
                                               {cart.some(item => item.id === product.id) ? 'Added' : "Add to Cart"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    )
                }
            </div>

            <button
                onClick={() => {
                    console.log('clicked')
                    setWish([])
                }}
                disabled={wish.length === 0}
                className={` mt-1 rounded-2xl py-2 text-md font-bold ${wish.length === 0 ? "bg-gray-200 text-gray-600 cursor-not-allowed" : "bg-orange-600 active:bg-orange-700 cursor-pointer text-white"}`}>
                Clear All
            </button>
        </div>
    );
};

export default WishList;