import React, { useContext, useEffect, useState } from 'react';
import Nav from './component/Nav';
import Footer from './component/Footer';
import { Outlet } from 'react-router-dom';
import Cart from '../src/component/Cart'
import WishList from './component/WishList';
import { dataContext } from './context/Context';
import { ToastContainer, Zoom } from 'react-toastify';
const App = () => {

  // const [, , , isActive] = useContext(dataContext)

  return (
    <div>
      <Nav></Nav>
      <Cart></Cart>
      <WishList></WishList>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Zoom}
      />
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default App;