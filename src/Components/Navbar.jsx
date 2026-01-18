import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { GetSubCategory } from '../Redux/ActionCreators/SubCategory'
import { GetBrand } from '../Redux/ActionCreators/Brand'
import { GetMainCategory } from '../Redux/ActionCreators/MainCategory'
import { useDispatch, useSelector } from 'react-redux'
export default function Navbar() {

    let [searchModal, setsearchModal] = useState(false)
    let [CatDropDown, setCatDropDown] = useState(false)
    let [search, setSearch] = useState('')
    let navigate = useNavigate()
    function searchData() {
        navigate(`/shop?search=${search}`)
        setSearch("")
        setsearchModal(false)
    }
    function logout() {
        localStorage.clear();
        navigate("/login")
    }
    let MainCategoryStateData = useSelector(state => state.MainCategoryStateData)
    let SubCategoryStateData = useSelector(state => state.SubCategoryStateData)
    let BrandStateData = useSelector(state => state.BrandStateData)
    let dispatch = useDispatch()
    useEffect(() => {
        (() => dispatch(GetSubCategory()))()
    }, [SubCategoryStateData.length])
    useEffect(() => {
        (() => dispatch(GetBrand()))()
    }, [BrandStateData.length])
    useEffect(() => {
        (() => dispatch(GetMainCategory()))()
    }, [MainCategoryStateData.length])

    return (
        <>
            <header id="header" className="header">
                <div className="header-top-section">
                    <div className="container">
                        <div className="header-top ">
                            <div className="header-contact ">

                                <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_FACEBOOK}>   <span className="contact-number fs-2 me-4"><i className='bi bi-facebook'></i></span></NavLink>
                                <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_INSTAGRAM}>  <span className="contact-number fs-2 me-4"><i className='bi bi-instagram'></i></span></NavLink>
                                <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_TWITTER}>  <span className="contact-number fs-2 me-4"><i className='bi bi-twitter'></i></span></NavLink>
                                <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_YOUTUBE}>  <span className="contact-number fs-2 me-4"><i className='bi bi-youtube'></i></span></NavLink>
                            </div>
                            <div className="header-contact  ">
                                <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_MAP1}> <span className="contact-number fs-2 me-4"><i className='me-2 bi bi-geo-alt'></i><span className='d-none d-lg-inline-block'>{import.meta.env.VITE_APP_ADDRESS}</span></span></NavLink>
                                <NavLink rel='noreferrer' target='_blank' to={`mailto:${import.meta.env.VITE_APP_EMAIL}`}> <span className="contact-number fs-2 me-4"><i className='me-2 bi bi-envelope'></i><span className='d-none d-lg-inline-block'>{import.meta.env.VITE_APP_EMAIL}</span></span></NavLink>
                                <NavLink rel='noreferrer' target='_blank' to={`tel:${import.meta.env.VITE_APP_PHONE}`}> <span className="contact-number fs-2 me-4"><i className='me-2 bi bi-phone'></i><span className='d-none d-lg-inline-block'>{import.meta.env.VITE_APP_PHONE}</span></span></NavLink>
                                <NavLink rel='noreferrer' target='_blank' to={`https://wa.me/${import.meta.env.VITE_APP_WHATSAPP}`}> <span className="contact-number fs-2 me-4"><i className='me-2 bi bi-whatsapp'></i><span className='d-none d-lg-inline-block'>{import.meta.env.VITE_APP_WHATSAPP}</span></span></NavLink>


                            </div>
                        </div>
                    </div>
                </div>
                <div className="header-center-section d-none d-lg-block">
                    <div className="container">
                        <div className="header-center">
                            <div className="logo">
                                <NavLink to="/">
                                    <img src="./assets/images/logos/logo.webp" style={{ height: "50px" }} alt="logo" />
                                </NavLink>
                            </div>
                            <div className="header-cart-items">
                                <div className="header-search">
                                    <button className="header-search-btn" onClick={() => setsearchModal(true)}>
                                        <span>
                                            <i className='bi bi-search fs-1'></i>
                                        </span>
                                    </button>
                                    <div className={`modal-wrapper search ${searchModal ? 'active' : ''}`}>
                                        <div className="anywhere-away"></div>
                                        <div className="modal-main">
                                            <div className="wrapper-close-btn" onClick={() => setsearchModal(false)}>
                                                <span>
                                                    <i className='bi bi-x ' style={{ fontSize: "40px" }}></i>
                                                </span>
                                            </div>
                                            <div className="wrapper-main">
                                                <div className="search-section">
                                                    <input type="text" name='search' placeholder="Search Products,Brand,Category...." onChange={(e) => setSearch(e.target.value)} />
                                                    <div className="divider"></div>
                                                    <a onClick={searchData} className="shop-btn">Search</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="header-favourite">
                                    <NavLink to="/profile?option=wishlist" className="cart-item">
                                        <span>
                                            <i className='bi bi-heart fs-2'></i>
                                        </span>
                                        <span className="cart-text">
                                            Wishlist
                                        </span>
                                    </NavLink>
                                </div>
                                <div className="header-cart me-4">
                                    <NavLink to="/cart" className="cart-item">
                                        <span>
                                            <i className='bi bi-cart fs-2'></i>
                                        </span>
                                        <span className="cart-text">
                                            Cart
                                        </span>
                                    </NavLink>

                                </div>
                                <div className="header-user">
                                    <NavLink to="/profile">
                                        <span>
                                            <i className='bi bi-person fs-2'></i>
                                        </span>
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <nav className="mobile-menu d-block d-lg-none">
                    <div className="mobile-menu-header d-flex justify-content-between align-items-center">
                        <button className="btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions"
                            aria-controls="offcanvasWithBothOptions">
                            <span>
                                <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="14" height="1" fill="#1D1D1D" />
                                    <rect y="8" width="14" height="1" fill="#1D1D1D" />
                                    <rect y="4" width="10" height="1" fill="#1D1D1D" />
                                </svg>
                            </span>
                        </button>
                        <NavLink to="/" className="mobile-header-logo" style={{ height: 90 }} >
                            <img src="./assets/images/logos/logo.webp" alt="logo" />
                        </NavLink>
                        <NavLink to="/cart" className="header-cart cart-item">
                            <span>
                                <i className='bi bi-cart fs-2'></i>
                                <span className="cart-text ms-2">Cart</span>
                            </span>
                        </NavLink>
                    </div>

                    <div className="offcanvas offcanvas-start" data-bs-scroll="true" tabindex="-1" id="offcanvasWithBothOptions">

                        <div className="offcanvas-body">
                            <div className="header-top">
                                <div className="header-cart ">
                                    <div className="header-favourite">
                                        <NavLink to="/wishlist" className="cart-item">
                                            <span>
                                                <i className='bi bi-heart fs-2'></i>
                                                <span className="cart-text ms-2">Wishlist</span>
                                            </span>
                                        </NavLink>
                                        <NavLink to="/cart" className="cart-item ms-5">
                                            <span>
                                                <i className='bi bi-cart fs-2'></i>
                                                <span className="cart-text ms-2">Cart</span>
                                            </span>
                                        </NavLink>
                                    </div>
                                </div>
                                <div className="shop-btn">
                                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close">

                                    </button>
                                </div>
                            </div>

                            <ul>
                                <li><NavLink>Home</NavLink></li>
                                <li>
                                    <NavLink to="/about">
                                        About
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/shop">
                                        Shop
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/features">
                                        Features
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/faq">
                                        FAQ
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/admin">
                                        Admin
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/contact">
                                        Contact
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/profile">
                                        Profile
                                    </NavLink>
                                </li>

                            </ul>

                        </div>
                    </div>
                </nav>

                <div className="header-bottom d-lg-block d-none">
                    <div className="container">
                        <div className="header-nav">
                            <div className="category-menu-section position-relative">
                                <div className={`empty position-fixed ${CatDropDown ? "active" : ''}`} onClick={() => setCatDropDown(!CatDropDown)}></div>
                                <button className="dropdown-btn" onClick={() => setCatDropDown(!CatDropDown)}>
                                    <span className="dropdown-icon">
                                        {CatDropDown ? <i className='bi bi-x fs-1 text-light'></i> : <i className='bi bi-list text-light fs-2'></i>}
                                    </span>
                                    <span className="list-text">
                                        All Categories
                                    </span>
                                </button>
                                <div className={`category-dropdown position-absolute ${CatDropDown ? 'open-dropdown' : ''}`} id="subMenu">
                                    <ul className="category-list">
                                        {
                                            MainCategoryStateData?.filter(x => x.status)?.map((item => (
                                                <li className="category-list-item">
                                                    <NavLink to={`/shop?mc=${item.name}`}>
                                                        <div className="dropdown-item">
                                                            <div className="dropdown-list-item">
                                                                <span className="dropdown-text">
                                                                    {item.name}
                                                                </span>
                                                            </div>
                                                            <div className="drop-down-list-icon">
                                                                <span>
                                                                    <svg width="6" height="9" viewBox="0 0 6 9" fill="none"
                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                        <rect x="1.5" y="0.818359" width="5.78538" height="1.28564"
                                                                            transform="rotate(45 1.5 0.818359)" fill="#1D1D1D" />
                                                                        <rect x="5.58984" y="4.90918" width="5.78538" height="1.28564"
                                                                            transform="rotate(135 5.58984 4.90918)" fill="#1D1D1D" />
                                                                    </svg>
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </NavLink>
                                                </li>
                                            )))
                                        }
                                        {
                                            SubCategoryStateData?.filter(x => x.status)?.map((item => (
                                                <li className="category-list-item">
                                                    <NavLink to={`/shop?sc=${item.name}`}>
                                                        <div className="dropdown-item">
                                                            <div className="dropdown-list-item">
                                                                <span className="dropdown-text">
                                                                    {item.name}
                                                                </span>
                                                            </div>
                                                            <div className="drop-down-list-icon">
                                                                <span>
                                                                    <svg width="6" height="9" viewBox="0 0 6 9" fill="none"
                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                        <rect x="1.5" y="0.818359" width="5.78538" height="1.28564"
                                                                            transform="rotate(45 1.5 0.818359)" fill="#1D1D1D" />
                                                                        <rect x="5.58984" y="4.90918" width="5.78538" height="1.28564"
                                                                            transform="rotate(135 5.58984 4.90918)" fill="#1D1D1D" />
                                                                    </svg>
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </NavLink>
                                                </li>
                                            )))
                                        }
                                        {
                                            BrandStateData?.filter(x => x.status)?.map((item => (
                                                <li className="category-list-item">
                                                    <NavLink to={`/shop?br=${item.name}`}>
                                                        <div className="dropdown-item">
                                                            <div className="dropdown-list-item">
                                                                <span className="dropdown-text">
                                                                    {item.name}
                                                                </span>
                                                            </div>
                                                            <div className="drop-down-list-icon">
                                                                <span>
                                                                    <svg width="6" height="9" viewBox="0 0 6 9" fill="none"
                                                                        xmlns="http://www.w3.org/2000/svg">
                                                                        <rect x="1.5" y="0.818359" width="5.78538" height="1.28564"
                                                                            transform="rotate(45 1.5 0.818359)" fill="#1D1D1D" />
                                                                        <rect x="5.58984" y="4.90918" width="5.78538" height="1.28564"
                                                                            transform="rotate(135 5.58984 4.90918)" fill="#1D1D1D" />
                                                                    </svg>
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </NavLink>
                                                </li>
                                            )))
                                        }
                                    </ul>
                                </div>
                            </div>
                            <div className="header-nav-menu">
                                <ul className="menu-list">
                                    <li>
                                        <NavLink to="/">
                                            <span className="list-text">Home</span>
                                        </NavLink>

                                    </li>

                                    <li>
                                        <NavLink to="/about">
                                            <span className="list-text">About</span>
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink to="/features">
                                            <span className="list-text">Features</span>
                                        </NavLink>
                                    </li>
                                    <li>
                                        <NavLink to="/faq">
                                            <span className="list-text">FAQ</span>
                                        </NavLink>
                                    </li>
                                    <li>
                                        <NavLink to="/admin">
                                            <span className="list-text">Admin</span>
                                        </NavLink>
                                    </li>
                                    <li>
                                        <NavLink to="/contact">
                                            <span className="list-text">Contact</span>
                                        </NavLink>
                                    </li>
                                    <li className="mega-menu">  <NavLink to="/shop">
                                        <span className="list-text">Shop</span>

                                    </NavLink>
                                        <div className="shop-menu">
                                            <div className="menu-wrapper" style={{ alignItems: "flex-start" }} >
                                                <div className="menu-list">
                                                    <h5 className="menu-title">MainCategory</h5>
                                                    <ul>
                                                        {
                                                            MainCategoryStateData?.filter(x => x.status)?.map((item => (
                                                                <li className="category-list-item">
                                                                    <NavLink to={`/shop?mc=${item.name}`}>
                                                                        {item.name}
                                                                    </NavLink>
                                                                </li>
                                                            )))
                                                        }
                                                    </ul>
                                                </div>
                                                <div className="menu-list">
                                                    <h5 className="menu-title">Brands</h5>
                                                    <ul>
                                                        {
                                                            BrandStateData?.filter(x => x.status)?.map((item => (
                                                                <li className="category-list-item">
                                                                    <NavLink to={`/shop?br=${item.name}`}>
                                                                        {item.name}
                                                                    </NavLink>
                                                                </li>
                                                            )))
                                                        }
                                                    </ul>
                                                </div>
                                                <div className="menu-list">
                                                    <h5 className="menu-title">SubCategory</h5>
                                                    <ul>
                                                        {
                                                            SubCategoryStateData?.filter(x => x.status)?.map((item => (
                                                                <li className="category-list-item">
                                                                    <NavLink to={`/shop?sc=${item.name}`}>
                                                                        {item.name}
                                                                    </NavLink>
                                                                </li>
                                                            )))
                                                        }
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="shop-menu-img">
                                                <img src="/images/banner10.jpg" alt="img" />
                                            </div>
                                        </div>
                                    </li>
                                    {
                                        localStorage.getItem("login") ? <li>
                                            <NavLink to="/profile">
                                                <span className="list-text">{localStorage.getItem("name")}</span>
                                            </NavLink>
                                            <ul className="header-sub-menu">
                                                <li><NavLink to="/profile">Profile</NavLink></li>
                                                <li><NavLink to="/profile?option=wishlist">Wishlist</NavLink></li>
                                                <li><NavLink to="/profile?option=order">Orders</NavLink></li>
                                                <li><NavLink to="/cart">Cart</NavLink></li>
                                                <li><NavLink to="/checkout">Checkout</NavLink></li>
                                                {localStorage.getItem("role") !== "buyer" ? <li><NavLink to="/admin">Admin Dashboard</NavLink></li> : null}
                                                <li><button onClick={logout}>Logout</button></li>
                                            </ul>
                                        </li> : <li>
                                            <NavLink to="/login">
                                                <span className="list-text">login</span>
                                            </NavLink>
                                        </li>

                                    }
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
