import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export default function ProductSlider({ maincategory, product }) {

    let navigate = useNavigate()
    let sliderOptions = {
    speed: 600,
    slidesPerView: 4,
    spaceBetween: 20,
    navigation: false,
    loop: true,
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        992: {
            slidesPerView: 3
        },
        1200: {
            slidesPerView: 4
        },
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    modules: [Autoplay]
}

    
    return (
        <>
            <section className="product arrival">
                <div className="container">
                    <div className="section-title">
                        <h5 className='text-capitalize'>{maincategory === 'Related Product' ? maincategory  : `NEW ARRIVALS FOR  ${maincategory}`} </h5>
                        <Link to={`/shop?mc=${maincategory}`} className="view">View All</Link>
                    </div>
                    <div className="arrival-section">
                        <div>
                            <Swiper className='mySwiper' {...sliderOptions}>
                                {
                                    product.map((item) => (
                                        <SwiperSlide key={item.id}>
                                            <div className="">
                                                <div className="product-wrapper" data-aos="fade-right" data-aos-duration="100">
                                                    <div className="product-img">
                                                        <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic[0]}`} style={{ height: "300px" }}
                                                            alt="product-img" />
                                                        <div className="product-cart-items">
                                                            <Link to={`/shop?br=${item.brand}`} className="cart cart-item">
                                                                <span className='bg-light bgbackground text-dark p-4 fs-3 rounded-pill'>
                                                                    {item.brand}
                                                                </span>
                                                            </Link>


                                                        </div>
                                                        <div className="product-info">
                                                            <div className="ratings">
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                            </div>
                                                            <div className="product-description">
                                                                <span className=" text-muted">{item.discount}%off
                                                                </span>

                                                                <h6 className="product-details fs-3" onClick={() => navigate(`/product/${item.id}`)} >{item.name}
                                                                </h6>
                                                                <div className="price">
                                                                    <span className="price-cut">&#8377;{item.basePrice}</span>
                                                                    <span className="new-price">&#8377;{item.finalPrice}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="product-cart-btn">
                                                        <button className="product-btn" onClick={() => navigate(`/product/${item.id}`)} >Add To Cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))
                                }
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

