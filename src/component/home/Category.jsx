import React from 'react';

const Category = ({product, onSelect, active}) => {
    // console.log(props.product)
    // console.log(props.onSelect)
    // console.log(props.active)

    const uniCategory = [...new Set(product.map(item => item.category))];
    console.log(uniCategory)
    uniCategory.push('New Arrivals', 'On Sale');
    console.log(uniCategory)

    return (
        <div className='flex gap-2 md:gap-4 items-center flex-wrap py-4'>
            <button onClick={() => onSelect(null)} 
            className={`px-3 py-1 rounded text-[16px] lg:text-[18px] text-gray-800 font-semibold ${active === null ? "bg-orange-600 text-white font-bold" : 'bg-gray-100 text-black'}`}>ALL</button>
            {uniCategory.map((cat, idx) => (
                <button onClick={() => onSelect(cat)} key={idx} className={`px-3 py-1 rounded text-[16px] lg:text-[18px] font-semibold text-gray-800 ${active === cat ? "bg-orange-600 text-white font-bold" : 'bg-gray-100 text-black'}`}>
                    {cat}
                </button>
            ))}


            {/* <div className='flex items-center'>
                <button className='px-3 py-1 rounded text-[16px] lg:text-[18px] font-semibold text-gray-800'>New Arrivals</button>
                <button className='px-3 py-1 rounded text-[16px] lg:text-[18px] font-semibold text-gray-800'>On Sale</button>
            </div> */}
        </div>
    );
};

export default Category;