import React, { useContext } from 'react';
import Banner from './Banner';
import Product from './Product';
import Cart from '../Cart';
import OrderSummary from './OrderSummary';
import { dataContext } from '../../context/Context';
import Order from './Order';
import WishList from '../WishList';

const Home = () => {

    const [, , , isActive, , , , , , , , , , , , , summary, setSummary, order] = useContext(dataContext)

    return (
        <>
            <Banner></Banner>
            <Product></Product>
            
            {
                summary &&
                <OrderSummary></OrderSummary>
            }

            {
                order &&
                <Order></Order>
            }

        </>
    );
};

export default Home;