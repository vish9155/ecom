import React, { useEffect, useState } from 'react'
import Breadcum from '../Components/Breadcum'
import ProductSlider from '../Components/ProductSlider'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { GetProduct } from '../Redux/ActionCreators/Product'
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-creative';

// import required modules
import { EffectCreative, Autoplay } from 'swiper/modules';
export default function ProductPage() {
    let { id } = useParams()
    let [selected, setSeleceted] = useState({
        qty: 1,
        color: '',
        size: ''
    })
    let [product, setProduct] = useState({})
    let [ralatedProduct, setRelatedProduct] = useState([])
    let ProductStateData = useSelector(state => state.ProductStateData)
    let dispatch = useDispatch()
    useEffect(() => (
        (() => {
            dispatch(GetProduct())
            let item = ProductStateData.find(x => x.status && x.id == id)
            if (item) {
                setProduct(item)
                setSeleceted({ ...selected, color: item.color[0], size: item.size[0] })
                setRelatedProduct(ProductStateData.filter(x => x.status && x.maincategory == item.maincategory))
            }
            else {
                window.history.back()
            }
        })()
    ), [ProductStateData.length, id])

    let sliderOptions = {
        speed: 600,
        slidesPreview: 1,
        spaceBetween: 0,
        loop: true,
        grabCursor: true,
        effect: 'creative',
        creativeEffect: {
            prev: {
                shadow: true,
                translate: [0, 0, -400],
            },
            next: {
                translate: ['100%', 0, 0],
            },
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },
        modules: [EffectCreative, Autoplay]
    }
    return (
        <>
            <Breadcum title={product.maincategory ?? ""} />
            <section className="product product-info">
                <div className="container">
                    <div className="product-info-section">
                        <div className="row ">
                            <div className="col-md-6">
                                <Swiper {...sliderOptions} className="mySwiper">
                                    {
                                        product.pic?.map((item, index) => (
                                            <SwiperSlide>
                                              

                                                <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item}`} height={600} className='w-100' alt="" />
                                            </SwiperSlide>
                                        ))
                                    }
                                </Swiper>

                            </div>
                            <div className="col-md-6">
                                <div className="product-info-content" data-aos="fade-left">
                                    <span className="wrapper-subtitle">{product.maincategory}/{product.brand}/{product.subcategory}  Collection</span>
                                    <h5>{product.name}
                                    </h5>
                                    {/* <div className="ratings">
                                        <span>
                                            <svg width="75" height="15" viewBox="0 0 75 15" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M7.5 0L9.18386 5.18237H14.6329L10.2245 8.38525L11.9084 13.5676L7.5 10.3647L3.09161 13.5676L4.77547 8.38525L0.367076 5.18237H5.81614L7.5 0Z"
                                                    fill="#FFA800" />
                                                <path
                                                    d="M22.5 0L24.1839 5.18237H29.6329L25.2245 8.38525L26.9084 13.5676L22.5 10.3647L18.0916 13.5676L19.7755 8.38525L15.3671 5.18237H20.8161L22.5 0Z"
                                                    fill="#FFA800" />
                                                <path
                                                    d="M37.5 0L39.1839 5.18237H44.6329L40.2245 8.38525L41.9084 13.5676L37.5 10.3647L33.0916 13.5676L34.7755 8.38525L30.3671 5.18237H35.8161L37.5 0Z"
                                                    fill="#FFA800" />
                                                <path
                                                    d="M52.5 0L54.1839 5.18237H59.6329L55.2245 8.38525L56.9084 13.5676L52.5 10.3647L48.0916 13.5676L49.7755 8.38525L45.3671 5.18237H50.8161L52.5 0Z"
                                                    fill="#FFA800" />
                                                <path
                                                    d="M67.5 0L69.1839 5.18237H74.6329L70.2245 8.38525L71.9084 13.5676L67.5 10.3647L63.0916 13.5676L64.7755 8.38525L60.3671 5.18237H65.8161L67.5 0Z"
                                                    fill="#FFA800" />
                                            </svg>
                                        </span>
                                        <span className="text">6 Reviews</span>
                                    </div> */}
                                    <div className="price">
                                        <span className="price-cut">&#8377;{product.basePrice}</span>
                                        <span className="new-price">&#8377;{product.finalPrice}</span>
                                        <sup className='new-price fs-2'>{product.discount}%</sup>
                                    </div>
                                    <div className="product-availability">
                                        <span>Availabillity : </span>
                                        <span className="inner-text">{product.status ? `${product.stockQuantity} Avalable in the stock` : "Out Of Stock"}  </span>
                                    </div>
                                    <div className="product-availability">
                                        <span>size : </span>
                                        <div className="btn-group">
                                            {
                                                product.size?.map((item) => (
                                                    <button className={`btn btn-light btn-lg-mx-3 fs-3 w-100 ${selected.size === item ? 'bgbackground text-light' : ""}`} onClick={() => setSeleceted({ ...selected, size: item })}>
                                                        {item}
                                                    </button>
                                                ))}

                                        </div>
                                    </div>
                                    <div className="product-availability">
                                        <span>color : </span>
                                        <div className="btn-group">
                                            {
                                                product.color?.map((item) => (
                                                    <button className={`btn btn-light btn-lg-mx-5 fs-3 w-100 ${selected.color === item ? 'bgbackground text-light' : ""}`} onClick={() => setSeleceted({ ...selected, color: item })}>
                                                        {item}
                                                    </button>
                                                ))}

                                        </div>
                                    </div>
                                    <div className="product-quantity">
                                        <div className="quantity-wrapper ">
                                            <div className="quantity">
                                                <button className="fs-1 minus btn btn-light text-dark" onClick={() => selected.qty > 1 ? setSeleceted({ ...selected, qty: selected.qty - 1 }) : null}>
                                                    -
                                                </button>
                                                <span className="number">{selected.qty}</span>
                                                <button className="fs-1 plus btn btn-light text-dark " onClick={() => selected.qty < product.stockQuantity ? setSeleceted({ ...selected, qty: selected.qty + 1 }) : null}  >
                                                    +
                                                </button>
                                            </div>
                                            <div className="wishlist">
                                                <i className='bi bi-heart fs-2'></i>
                                            </div>
                                        </div>
                                        <a href="#" className="shop-btn">
                                            <span>
                                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                                                    xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M8.25357 3.32575C8.25357 4.00929 8.25193 4.69283 8.25467 5.37583C8.25576 5.68424 8.31536 5.74439 8.62431 5.74439C9.964 5.74603 11.3031 5.74275 12.6428 5.74603C13.2728 5.74767 13.7397 6.05663 13.9246 6.58104C14.2209 7.42098 13.614 8.24232 12.6762 8.25052C11.5919 8.25982 10.5075 8.25271 9.4232 8.25271C9.17714 8.25271 8.93107 8.25216 8.68501 8.25271C8.2913 8.2538 8.25412 8.29154 8.25412 8.69838C8.25357 10.0195 8.25686 11.3412 8.25248 12.6624C8.25029 13.2836 7.92603 13.7544 7.39891 13.9305C6.56448 14.2088 5.75848 13.6062 5.74863 12.6821C5.73824 11.7251 5.74645 10.7687 5.7459 9.81173C5.7459 9.41965 5.74754 9.02812 5.74535 8.63604C5.74371 8.30849 5.69012 8.2538 5.36204 8.25326C4.02235 8.25162 2.68321 8.25545 1.34352 8.25107C0.719613 8.24943 0.249902 7.93008 0.0710952 7.40348C-0.212153 6.57065 0.388245 5.75916 1.31017 5.74658C2.14843 5.73564 2.98669 5.74384 3.82495 5.74384C4.30779 5.74384 4.79062 5.74384 5.274 5.74384C5.72184 5.7433 5.7459 5.71869 5.7459 5.25716C5.7459 3.95406 5.74317 2.65096 5.74699 1.34786C5.74863 0.720643 6.0625 0.253102 6.58799 0.0704598C7.40875 -0.213893 8.21803 0.370671 8.25248 1.27349C8.25303 1.29154 8.25303 1.31013 8.25303 1.32817C8.25357 1.99531 8.25357 2.66026 8.25357 3.32575Z"
                                                        fill="white" />
                                                </svg>
                                            </span>
                                            <span>Add to Cart</span>
                                        </a>
                                    </div>
                                    <hr />
                                    <div className="product-details">
                                        <p className="category">Category :<span className="inner-text">{product.maincategory}</span></p>
                                        <p className="tags">Tags : <span className="inner-text">{product.brand}</span></p>
                                        <p className="sku">SKU : <span className="inner-text">KE-91039</span></p>
                                    </div>
                                    <hr />

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="product product-description">
                <div className="container">
                    <div className="product-detail-section">
                        <nav>
                            <div className="nav nav-tabs nav-item" id="nav-tab" role="tablist">
                                <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home"
                                    aria-selected="true">Description</button>
                                <button className="nav-link" id="nav-review-tab" data-bs-toggle="tab" data-bs-target="#nav-review"
                                    type="button" role="tab" aria-controls="nav-review" aria-selected="false">Reviews</button>
                                <button className="nav-link" id="nav-seller-tab" data-bs-toggle="tab" data-bs-target="#nav-seller"
                                    type="button" role="tab" aria-controls="nav-seller" aria-selected="false">Seller
                                    Info</button>

                            </div>
                        </nav>
                        <div className="tab-content tab-item" id="nav-tabContent">

                            <div className="tab-pane fade show active" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab"
                                tabindex="0" data-aos="fade-up">
                                <div className="product-intro-section">
                                    <h5 className="intro-heading">Introduction</h5>
                                    <p className="product-details" dangerouslySetInnerHTML={{ __html: product.description }}>

                                    </p>
                                </div>

                            </div>
                            <div className="tab-pane fade" id="nav-review" role="tabpanel" aria-labelledby="nav-review-tab"
                                tabindex="0">
                                <div className="product-review-section" data-aos="fade-up">
                                    <h5 className="intro-heading">Reviews</h5>

                                    <div className="review-wrapper">
                                        <div className="wrapper">
                                            <div className="wrapper-aurthor">
                                                <div className="wrapper-info">
                                                    <div className="aurthor-img">
                                                        <img src="./assets/images/homepage-one/aurthor-img-1.webp"
                                                            alt="aurthor-img" />
                                                    </div>
                                                    <div className="author-details">
                                                        <h5>Sajjad Hossain</h5>
                                                        <p>London, UK</p>
                                                    </div>
                                                </div>
                                                <div className="ratings">
                                                    <span>
                                                        <svg width="75" height="15" viewBox="0 0 75 15" fill="none"
                                                            xmlns="http://www.w3.org/2000/svg">
                                                            <path
                                                                d="M7.5 0L9.18386 5.18237H14.6329L10.2245 8.38525L11.9084 13.5676L7.5 10.3647L3.09161 13.5676L4.77547 8.38525L0.367076 5.18237H5.81614L7.5 0Z"
                                                                fill="#FFA800" />
                                                            <path
                                                                d="M22.5 0L24.1839 5.18237H29.6329L25.2245 8.38525L26.9084 13.5676L22.5 10.3647L18.0916 13.5676L19.7755 8.38525L15.3671 5.18237H20.8161L22.5 0Z"
                                                                fill="#FFA800" />
                                                            <path
                                                                d="M37.5 0L39.1839 5.18237H44.6329L40.2245 8.38525L41.9084 13.5676L37.5 10.3647L33.0916 13.5676L34.7755 8.38525L30.3671 5.18237H35.8161L37.5 0Z"
                                                                fill="#FFA800" />
                                                            <path
                                                                d="M52.5 0L54.1839 5.18237H59.6329L55.2245 8.38525L56.9084 13.5676L52.5 10.3647L48.0916 13.5676L49.7755 8.38525L45.3671 5.18237H50.8161L52.5 0Z"
                                                                fill="#FFA800" />
                                                            <path
                                                                d="M67.5 0L69.1839 5.18237H74.6329L70.2245 8.38525L71.9084 13.5676L67.5 10.3647L63.0916 13.5676L64.7755 8.38525L60.3671 5.18237H65.8161L67.5 0Z"
                                                                fill="#FFA800" />
                                                        </svg>
                                                    </span>
                                                    <span>(5.0)</span>
                                                </div>
                                            </div>
                                            <div className="wrapper-description">
                                                <p className="wrapper-details">Lorem Ipsum is simply dummy text of the printing and
                                                    typesetting industry. Lorem Ipsum has been the industry's standard dummy
                                                    text ever since the redi 1500s, when an unknown printer took a galley of
                                                    type and scrambled it to make a type specimen book. It has survived not only
                                                    five centuries but also the on leap into electronic typesetting, remaining
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <ProductSlider product={ralatedProduct} maincategory={"Related Products"} />
        </>
    )
}
