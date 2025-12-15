import React, { useContext } from 'react';
import { dataContext } from '../../context/Context';

const Order = () => {
    const [, , , , , , cart, , , , , , subtot, totCart, shippingFee, tot, , , , setOrder, setCart] = useContext(dataContext)


    return (
        <div className='flex items-center justify-center bg-black/10 backdrop-blur-lg fixed inset-0 z-40'>
            <div className='bg-zinc-100 rounded-lg p-8 w-[400px]'>
                <h2 className='text-3xl text-green-700 font-bold text-center pb-4'>Order Placed!</h2>

                <p className='text-center font-medium'>Thank you for your purches!</p>

                <div className='flex justify-center items-center gap-16 mt-4'>
                    <button
                    onClick={() => {
                        setOrder(false)
                        setCart([])
                    }}
                    className='bg-gray-500 cursor-pointer active:bg-gray-600 text-white font-bold  px-4 py-0.5 rounded text-lg'>Close</button>
                </div>

            </div>
        </div>
    );
};

export default Order;