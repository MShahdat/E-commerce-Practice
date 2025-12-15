import React, { createContext, useEffect, useState } from 'react';
import { PiFileJsxBold } from 'react-icons/pi';

export const dataContext = createContext()

const Context = (props) => {

    const [name, setName] = useState('shahdat')

    const [isScroll, setIsScrool] = useState('');
    const [isActive, setIsActive] = useState(false);

    const [cart, setCart] = useState(() => {
        const storeCart = localStorage.getItem('cart')
        return storeCart ? JSON.parse(storeCart) : []
    });

    const [wish, setWish] = useState(() => {
        const storeWish = localStorage.getItem('wish')
        return storeWish ? JSON.parse(storeWish) : []
    });


    const [summary, setSummary] = useState(false)
    const [order, setOrder] = useState(false)

    const subtot = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const totCart = cart.reduce((acc, item) => acc + item.quantity, 0)

    const shippingFee = totCart * 2;
    const tot = subtot + shippingFee;

    useEffect(() => {
        console.log('asd')

        const changeNav = () => {
            setIsScrool(window.scrollY > 10)
        }
        window.addEventListener('scroll', changeNav);
    }, [])

    const handlePanel = (tabName) => {
        setIsActive(prev => (
            prev === tabName ? null : tabName
        ))
    }

    const handleClose = () => {
        setIsActive(null)
    }


    //wish part
    const addToWish = (product) => {
        const isInWish = wish.some(item => item.id === product.id)
        if(isInWish){
            setWish(wish.filter(item => item.id !== product.id))
        }else{
            const addedDate = new Date().toLocaleString('en-GB')
            setWish(prev => [...prev, {...product, addedDate}])
        }
    }


    //cart part
    const removeCart = (product) => {
        setCart(cart.filter(item => item.id !== product.id))
    }

    const addToCart = (product) => {
        setCart(prev => [...prev, { ...product, quantity: 1 }])
    }

    const quantityIncrement = (product) => {
        setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
    }

    const quantityDecrement = (product) => {
        setCart(cart.map(item => item.id === product.id && item.quantity > 1 ?
            { ...item, quantity: item.quantity - 1 } : item
        ))
    }

    //cart store
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
        localStorage.setItem('wish', JSON.stringify(wish))
    }, [cart, wish])

    return (
        <div>
            <dataContext.Provider 
            value={
                [
                    name,
                    isScroll,
                    handlePanel,
                    isActive,
                    handleClose,
                    addToCart,
                    cart, 
                    addToWish, 
                    wish, 
                    removeCart, 
                    quantityIncrement, 
                    quantityDecrement, 
                    subtot, 
                    totCart, 
                    shippingFee, 
                    tot, 
                    summary, 
                    setSummary, 
                    order, 
                    setOrder, 
                    setCart, 
                    setWish
                ]}>
                {props.children}
            </dataContext.Provider>
        </div>
    );
};

export default Context;