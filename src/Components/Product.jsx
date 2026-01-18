import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Product({ maincategory, product }) {
    let [selected, setSelected] = useState("")
    let navigate=useNavigate()
  
    return (
        <>
            <section className="product flash-sale">
                <div className="container">
                    <div className="section-title">
                        <h5>Flash Sale</h5>
                        <div className="countdown-section">
                            {
                                maincategory?.filter(x => x.status)?.slice(0, 6)?.map((item) => (
                                    <div className="countdown-items" key={item.id}>
                                        <button id="day" style={{ cursor: "pointer" }} className="btn btn-primary bgbackground w-100 text-light fs-1" onClick={() => setSelected(item.name)} >{item.name}</button>
                                    </div>
                                ))
                            }

                        </div>
                        <a href="flash-sale.html" className="view">View All</a>
                    </div>
                    <div className="flash-sale-section">
                        <div className="row g-5">
                            {
                                product?.filter(x => x.status && (selected == "" || x.maincategory == selected))?.slice(0, 12).map((item) => (
                                    <div className="col-lg-3 col-md-6">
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
                                                <button onClick={() => navigate(`/product/${item.id}`)} className="product-btn">Add To Cart</button>
                                            </div>
                                        </div>
                                    </div>

                                ))
                            }

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
