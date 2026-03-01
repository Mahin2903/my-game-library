import React from 'react';
import Navbar from '../Header/Navbar';
import { Outlet } from 'react-router';
import PortfolioFooter from '../PortfolioFooter/PortfolioFooter';

const Root = () => {
    return (
        <div>
             <Navbar></Navbar>
            <Outlet></Outlet>
            <PortfolioFooter></PortfolioFooter>
        </div>
    );
};

export default Root;