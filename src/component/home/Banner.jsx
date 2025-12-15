import React, { useEffect, useState } from 'react';

const Banner = () => {

    const initialTime = 12 * 60 * 60;

    
    const [leftTime, setLeftTime] = useState(() => {
        const storeTime = localStorage.getItem('remainingTime');
        return storeTime && parseInt(storeTime, 10) > 0 ?
        parseInt(storeTime, 10) : initialTime
    })

    // localStorage.removeItem('remainingTime')


    const formetTime = (time) => {

        useEffect(() => {
            if(leftTime <= 0) return
            const timer = setInterval(() => {
                setLeftTime(prev => {
                    if(prev <= 1 ){
                        clearInterval(time)
                        localStorage.setItem('remainingTime', 0)
                        return 0
                    }
                    const remaining = prev - 1
                    localStorage.setItem('remainingTime', remaining)
                    return remaining
                })
            }, 1000);
            return () => {
                clearInterval(timer)
            }
        }, [leftTime])

        const hours = Math.floor(time/3600);
        const minutes = Math.floor((time % 3600) /60);
        const second = Math.floor(time % 60)

        return {
            hours: String(hours).padStart(2,'0'),
            minutes : String(minutes).padStart(2,'0'),
            second: String(second).padStart(2, '0')
        }

    }

    const {hours, minutes, second} = formetTime(leftTime)

    return (
        <div className=' bg-gray-100'>
            <div className='flex items-center justify-between max-w-7xl mx-auto px-4'>
                <div className='w-1/2 px-8'>
                <h2 className='text-8xl font-bold uppercase text-red-700'>Big Sale!</h2>
                <p className='mt-3 text-xl text-gray-600 '>Up to 50% OFF - Limited Time Only!</p>
                <div className='mt-4 flex gap-2 items-center text-4xl'>
                    <p className='bg-black px-2 py-1 text-white font-bold '>{hours}</p> <span>:</span>
                    <p className='bg-black px-2 py-1 text-white font-bold '>{minutes}</p> <span>:</span>
                    <p className='bg-black px-2 py-1 text-white font-bold'>{second}</p> 
                </div>
            </div>
            <img src='https://images.unsplash.com/photo-1713256683892-5bab22f76be0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' className='w-1/2'></img>
            </div>
        </div>
    );
};

export default Banner;