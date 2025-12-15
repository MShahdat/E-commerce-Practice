import React, { useContext } from 'react';
import { dataContext } from '../../context/Context';

const OrderSummary = () => {
    const [, , , , , , cart, , , , , , subtot, totCart, shippingFee, tot, , setSummary, ,setOrder] = useContext(dataContext)



    return (
        <div className='flex items-center justify-center backdrop-blur-lg bg-black/10 fixed inset-0 z-40'>
            <div className='bg-zinc-100 rounded-lg p-8 w-[500px]'>
                <h2 className='text-3xl font-bold text-center pb-8'>Order Summary</h2>
                <div>
                    <div>
                        {cart.map((item) => (
                            <div key={item.id}>
                                <div
                                className='flex space-y-1 justify-between font-medium '>
                                <div className=''>
                                    <p>{item.name} <span>(x{item.quantity})</span> </p>
                                </div>
                                <div>
                                    <p>$ {(item.price * item.quantity).toFixed(2)}</p>
                                </div>   
                            </div>
                            <h2 className='border-t-[1px] border-gray-300 w-full mx-auto pb-2'></h2>
                            </div>

                        ))}
                    </div>

                    <div className='mt-4 flex justify-between font-medium'>
                        <h1>Sub total</h1>
                        <h2>$ {subtot.toFixed(2)}</h2>
                    </div>

                    <div className='mt-2 flex justify-between font-medium'>
                        <h1>Shipping Fee</h1>
                        <h2>$ {shippingFee.toFixed(2)}</h2>
                    </div>
                    <h2 className='border-t-[1px] border-gray-300 w-full mx-auto mt-1 pb-2'></h2>
                    <div className='flex justify-between font-bold text-green-700'>
                        <h2>Total</h2>
                        <h3>$ {tot.toFixed(2)}</h3>
                    </div>
                </div>

                <div className='flex justify-between items-center gap-16 mt-8'>
                    <button
                    onClick={() => {
                        setSummary(false)
                    }}
                    className='bg-gray-500 w-full cursor-pointer active:bg-gray-600 text-white font-bold  px-4 py-0.5 rounded text-lg'>Close</button>
                    <button
                    onClick={() => {
                        setOrder(true)
                        setSummary(false)
                    }}
                    className='bg-orange-600 w-full text-white font-bold  px-4 py-0.5 rounded text-lg cursor-pointer active:bg-amber-700'>Place Order</button>
                </div>

            </div>
        </div>
    );
};

export default OrderSummary;