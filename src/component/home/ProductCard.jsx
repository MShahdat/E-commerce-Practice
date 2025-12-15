import React, { useContext, useState } from 'react';
import { FaHeart } from "react-icons/fa";
import { dataContext } from '../../context/Context';
import { toast } from 'react-toastify';


const ProductCard = (props) => {
    // console.log(props.product)

    const [, , , , , addToCart, cart, addToWish, wish] = useContext(dataContext)

    const isAddedCart = cart.some(item => item.id === props.product.id);

    const price = Number(props.product.price ?? 0).toFixed(2)
    // console.log(price)

    const addCartToast = () => {
        toast.success('successfully added cart');
    } 

    const addWishToast = () => {
        toast.success('Successfully added wishlist');
    }



    return (
        <div className='py-8'>
            <div className='bg-gray-100 relative w-52 h-76'>
                <div className='relative'>
                    <img src={props.product.image} className='h-46 w-full object-cover mx-auto rounded-t'></img>

                    <FaHeart 
                    onClick={() => {
                        addToWish(props.product)
                        addWishToast()
                    }} 
                    className={`absolute left-2 top-2 size-6 bg-black/20 backdrop-blue-md rounded-xl shadow-xl px-.5 py-0.5 text-gray-50 ${wish.some(item => item.id === props.product.id) ? 'text-red-700' : ''}`} />

                    {
                        (props.product.onSale || props.product.newArrival) && (
                            <h2 className={`absolute right-2 top-2 text-white px-1 rounded ${props.product.onSale ? " bg-red-600": "bg-green-700"}`}>
                               {props.product.onSale ? 'Sale': 'New'} 
                            </h2>
                        )
                    }
                </div>
                <h2 className='text-lg font-medium mt-2 px-2 line-clamp-1 leading-tight'>{props.product.name}</h2>
                <div className='absolute left-0 bottom-0 w-full'>
                    <div className='flex items-center'>
                        <p className='font-bold text-[17px] text-green-700 px-2 '>${price}</p>
                        {(typeof props.product.oldPrice === 'number' && props.product.oldPrice > 0) && (
                            <p className='font-bold text-[17px] line-through text-red-700  px-2 '>${props.product.oldPrice.toFixed(2)}</p>
                        )}
                    </div>
                    
                    <button
                    onClick={() => {
                        addToCart(props.product)
                        addCartToast()    
                    }}
                    disabled = {isAddedCart}
                    className={` ${isAddedCart ? "bg-gray-300 text-orange-600 cursor-not-allowed" : "text-white bg-orange-600"} font-semibold w-full text-center py-1 text-lg mt-1`}>{isAddedCart? 'Cart Added': 'Add to Cart'}</button>
                    
                </div>
            </div>
        </div>
    );
};

export default ProductCard;