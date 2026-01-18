import React, { useEffect } from 'react'
import MainCategorySlider from '../Components/MainCategorySlider'
import BrandSlider from '../Components/BrandSlider'
import ProductSlider from '../Components/ProductSlider'
import Product from '../Components/Product'
import About from '../Components/About'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import { Autoplay, Pagination } from 'swiper/modules';
import { NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { GetProduct } from '../Redux/ActionCreators/Product'
import { GetMainCategory } from '../Redux/ActionCreators/MainCategory'
import SubCategorySlider from '../Components/SubCategory'

let sliderOptions = {
    style: {
        ' --swiper-style-pagination': '#fff'
    },
    speed: 600,
    slidesPreview: 1,
    spaceBetween: 0,
    navigation: false,
    loop: true,
    pagination: {
        clickable: true
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    modules: [Pagination, Autoplay]
}

export default function Homepage() {
    let ProductStateData = useSelector(s => s.ProductStateData)
    let MainCategoryStateData = useSelector(s => s.MainCategoryStateData)
    let dispatch = useDispatch()
   
    useEffect(() => {
        (() => dispatch(GetProduct()))()
    }, [ProductStateData.length])
    useEffect(() => {
        (() => dispatch(GetMainCategory()))()
    }, [MainCategoryStateData.length])
    return (
        <>
            <section id="hero" className="hero">
                <div className="swiper hero-swiper">
                    <Swiper {...sliderOptions}>
                        <div className="swiper-wrapper hero-wrapper">
                            <SwiperSlide style={{ height: "750px" }} className="swiper-slide hero-slider-one">

                                <div className="container">
                                    <div className="col-lg-6">

                                        <div className="wrapper-section" data-aos="fade-up">
                                            <div className="wrapper-info">
                                                <h5 className="wrapper-subtitle text-light">UP TO <span className="wrapper-inner-title">70%</span> OFF
                                                </h5>
                                                <h4 className="wrapper-details text-light">Discover premium men’s fashion, footwear, and accessories crafted for comfort, confidence, and everyday modern style.</h4>
                                                <NavLink to="/shop?mc=men" className="shop-btn">Shop Now</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide style={{ height: "750px" }} className="swiper-slide hero-slider-two">
                                <div className="container">
                                    <div className="col-lg-6">
                                        <div className="wrapper-section">
                                            <div className="wrapper-info">
                                                <h5 className="wrapper-subtitle text-light">UP TO <span className="wrapper-inner-title">70%</span> OFF
                                                </h5>
                                                <h4 className="wrapper-details text-light">Shop the latest women’s trends, elegant outfits, chic accessories, and styles that bring beauty, comfort, and confidence together.</h4>
                                                <NavLink to="/shop?mc=women" className="shop-btn">Shop Now</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide style={{ height: "750px" }} className="swiper-slide hero-slider-three">
                                <div className="container">
                                    <div className="col-lg-6">
                                        <div className="wrapper-section">
                                            <div className="wrapper-info">
                                                <h5 className="wrapper-subtitle text-light">UP TO <span className="wrapper-inner-title">80%</span> OFF
                                                </h5>
                                                <h4 className="wrapper-details text-light">Cute, comfy, and colorful clothing for kids — perfect for daily wear, school, and playful moments.</h4>
                                                <NavLink to="/shop?mc=kids" className="shop-btn">Shop Now</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide style={{ height: "750px" }} className="swiper-slide hero-slider-fourth">
                                <div className="container">
                                    <div className="col-lg-6">
                                        <div className="wrapper-section">
                                            <div className="wrapper-info">
                                                <h5 className="wrapper-subtitle text-light">UP TO <span className="wrapper-inner-title">75%</span> OFF
                                                </h5>
                                                <h4 className="wrapper-details text-light">Upgrade your home with modern, stylish, and durable furniture designed for comfort, elegance, and long-lasting quality.</h4>
                                                <NavLink to="/shop?mc=furniture" className="shop-btn">Shop Now</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide style={{ height: "750px" }} className="swiper-slide hero-slider-five">
                                <div className="container">
                                    <div className="col-lg-6">
                                        <div className="wrapper-section">
                                            <div className="wrapper-info">
                                                <h5 className="wrapper-subtitle text-light">UP TO <span className="wrapper-inner-title">90%</span> OFF
                                                </h5>
                                                <h4 className="wrapper-details text-light">Explore top electronics including smartphones, laptops, appliances, and gadgets designed for smart, fast, and modern living.</h4>
                                                <NavLink to="/shop?mc=electronics" className="shop-btn">Shop Now</NavLink>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </div>
                    </Swiper>
                    <div className="swiper-pagination"></div>
                </div>
            </section>
            <section className="product fashion-style">
                <div className="container">
                    <div className="style-section">
                        <div className="row gy-4 gx-5 gy-lg-0">
                            {
                                ProductStateData?.filter(s => s.status)?.slice(0, 4)?.map((item) => {
                                    return <div className="col-lg-6">
                                        <div className="product-wrapper wrapper-one" data-aos="fade-right">
                                            <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic[0]}`} style={{ objectFit: "cover" }} className='w-100 h-100' alt="" />
                                            <div className="wrapper-info position-absolute" style={{ top: "30%", left: 40 }}>
                                                <span className="wrapper-subtitle text-light fs-2">{item.brand}</span>
                                                <h4 className="wrapper-details text-light">{item.discount}%Offer
                                                    <span className="wrapper-inner-title">{item.name}<del>&#8377;{item.basePrice}</del>&#8377;{item.finalPrice}</span>
                                                </h4>
                                                <NavLink to={`/product/${item.id}`} className="shop-btn">Shop Now

                                                </NavLink>
                                            </div>
                                        </div>
                                    </div>
                                })
                            }
                        </div>
                    </div>
                </div>
            </section>
           
            <MainCategorySlider />
            <SubCategorySlider />
            <BrandSlider />
            <About />
            <Product maincategory={MainCategoryStateData} product={ProductStateData} />
            {
             MainCategoryStateData?.filter(x=>x.status)?.map((item)=>{
                return  <ProductSlider maincategory={item.name} product={ProductStateData.filter(x=>x.maincategory===item.name)} />
             })
            }
        </>
    )
}
