

import React, { useEffect, useState } from 'react';
import { productList } from '../../../public/productList';
import Category from './Category';
import ProductCard from './ProductCard';

const Product = () => {

    // console.log(productList)
    const [product, setProduct] = useState([]);
    const [category, setCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        let filtered = productList;

        if (category) {
            // handle boolean-based special categories
            if (category === 'New Arrivals') {
                filtered = productList.filter(item => item.newArrival === true)
            } else if (category === 'On Sale') {
                filtered = productList.filter(item => item.onSale === true)
            } else {
                filtered = productList.filter(item => item.category === category)
            }
        }

        // if there is an active search query, filter by product name only
        if (searchQuery && searchQuery.trim().length > 0) {
            const q = searchQuery.trim().toLowerCase()
            filtered = filtered.filter(item => (item.name || '').toLowerCase().includes(q))
        }

        setProduct(filtered)
    }, [productList, category, searchQuery])

    // listen for search events broadcast from Nav; only filter by product name
    useEffect(() => {
        const onSearch = (e) => {
            const val = e?.detail ?? ''
            setSearchQuery(String(val))
        }

        window.addEventListener('product-search', onSearch)
        return () => window.removeEventListener('product-search', onSearch)
    }, [])

    const handleCategory = (cat) => {
        setCategory(cat)
    }

    console.log('product', product.length)
    const len = product.length;

    return (
        <div id='focus' className='max-w-7xl px-4 mx-auto'>
            <Category product={productList} onSelect={handleCategory} active={category}></Category>


            {len === 0 ? (
                <p className="text-center text-red-600 font-bold py-10 text-xl">
                    No Products Found
                </p>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
                    {product.map((pro, idx) => (
                        <div key={idx} >
                            <ProductCard product={pro}></ProductCard>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Product;