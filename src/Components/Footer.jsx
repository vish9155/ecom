import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Footer() {
    return (
        <>
            <section className="product footer">
                <div className="container">
                    <div className="footer-service-section">
                        <div className="row gy-4">
                            <div className="col-lg-3  col-sm-6">
                                <div className="service-wrapper free-shipping">
                                    <div className="service-img">
                                        <span>
                                            <svg width="32" height="37" viewBox="0 0 36 37" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 1H5.63636V24.1818H35" stroke="#F9FFFB" stroke-width="2"
                                                    stroke-miterlimit="10" stroke-linecap="square" />
                                                <path
                                                    d="M8.72763 35.0021C10.4347 35.0021 11.8185 33.6183 11.8185 31.9112C11.8185 30.2042 10.4347 28.8203 8.72763 28.8203C7.02057 28.8203 5.63672 30.2042 5.63672 31.9112C5.63672 33.6183 7.02057 35.0021 8.72763 35.0021Z"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10"
                                                    stroke-linecap="square" />
                                                <path
                                                    d="M31.9073 35.0021C33.6144 35.0021 34.9982 33.6183 34.9982 31.9112C34.9982 30.2042 33.6144 28.8203 31.9073 28.8203C30.2003 28.8203 28.8164 30.2042 28.8164 31.9112C28.8164 33.6183 30.2003 35.0021 31.9073 35.0021Z"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10"
                                                    stroke-linecap="square" />
                                                <path d="M34.9982 1H11.8164V18H34.9982V1Z" stroke="#F9FFFB" stroke-width="2"
                                                    stroke-miterlimit="10" stroke-linecap="square" />
                                                <path d="M11.8164 7.17969H34.9982" stroke="#F9FFFB" stroke-width="2"
                                                    stroke-miterlimit="10" stroke-linecap="square" />
                                            </svg>

                                        </span>
                                    </div>
                                    <div className="service-content">
                                        <h5 className="service-info service-title">Free Shipping</h5>
                                        <p className="service-info service-details">When ordering over &#8377;1000</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <div className="service-wrapper free-shipping">
                                    <div className="service-img">
                                        <span>
                                            <svg width="32" height="37" viewBox="0 0 32 34" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M31 17.4492C31 25.6992 24.25 32.4492 16 32.4492C7.75 32.4492 1 25.6992 1 17.4492C1 9.19922 7.75 2.44922 16 2.44922C21.85 2.44922 26.95 5.74922 29.35 10.6992"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10" />
                                                <path d="M30.7 2L29.5 10.85L20.5 9.65" stroke="#F9FFFB" stroke-width="2"
                                                    stroke-miterlimit="10" stroke-linecap="square" />
                                            </svg>
                                        </span>
                                    </div>
                                    <div className="service-content">
                                        <h5 className="service-info service-title">Free Return</h5>
                                        <p className="service-info service-details">Get Return within 7 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <div className="service-wrapper free-shipping">
                                    <div className="service-img">
                                        <span>
                                            <svg width="32" height="37" viewBox="0 0 32 38" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path d="M22.6654 18.668H9.33203V27.0013H22.6654V18.668Z" stroke="#F9FFFB"
                                                    stroke-width="2" stroke-miterlimit="10" stroke-linecap="square" />
                                                <path
                                                    d="M12.668 18.6654V13.6654C12.668 11.832 14.168 10.332 16.0013 10.332C17.8346 10.332 19.3346 11.832 19.3346 13.6654V18.6654"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10"
                                                    stroke-linecap="square" />
                                                <path
                                                    d="M31 22C31 30.3333 24.3333 37 16 37C7.66667 37 1 30.3333 1 22V5.33333L16 2L31 5.33333V22Z"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10"
                                                    stroke-linecap="square" />
                                            </svg>
                                        </span>
                                    </div>
                                    <div className="service-content">
                                        <h5 className="service-info service-title">Secure Payment</h5>
                                        <p className="service-info service-details">100% Secure Online Payment</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <div className="service-wrapper free-shipping">
                                    <div className="service-img">
                                        <span>
                                            <svg width="32" height="37" viewBox="0 0 32 35" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7 13H5.5C2.95 13 1 11.05 1 8.5V1H7" stroke="#F9FFFB" stroke-width="2"
                                                    stroke-miterlimit="10" />
                                                <path d="M25 13H26.5C29.05 13 31 11.05 31 8.5V1H25" stroke="#F9FFFB"
                                                    stroke-width="2" stroke-miterlimit="10" />
                                                <path d="M16 28V22" stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10" />
                                                <path d="M16 22C11.05 22 7 17.95 7 13V1H25V13C25 17.95 20.95 22 16 22Z"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10"
                                                    stroke-linecap="square" />
                                                <path d="M25 34H7C7 30.7 9.7 28 13 28H19C22.3 28 25 30.7 25 34Z"
                                                    stroke="#F9FFFB" stroke-width="2" stroke-miterlimit="10"
                                                    stroke-linecap="square" />
                                            </svg>
                                        </span>
                                    </div>
                                    <div className="service-content">
                                        <h5 className="service-info service-title">Best Quality</h5>
                                        <p className="service-info service-details">Original Product Guarenteed</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-section">
                        <div className="row gy-5">
                            <div className="col-lg-3 col-sm-6">
                                <div className="footer-order">
                                    <div className="logo">
                                        <img src="assets/images/logos/footer-logo.webp" alt="logo" />
                                    </div>
                                    <div className="contact-info">

                                        <div className="footer-link contact-link">
                                            <div className="address">
                                                <div className="icon">
                                                    <i className='border border-light rounded-circle p-3 bi bi-geo-alt text-light fs-1'></i>
                                                </div>
                                                <div className="details">
                                                    <h4 className="footer-heading">Address:</h4>
                                                    <NavLink target='_blank' rel='noreferrer' to={`${import.meta.env.VITE_APP_MAP1}`}>{import.meta.env.VITE_APP_ADDRESS}</NavLink>
                                                </div>
                                            </div>
                                            <div className="address">
                                                <div className="icon">
                                                    <i className='border border-light rounded-circle p-3 bi bi-envelope text-light fs-1'></i>
                                                </div>
                                                <div className="details">
                                                    <h4 className="footer-heading">EMAIL:</h4>
                                                    <NavLink target='_blank' rel='noreferrer' to={`mailto:${import.meta.env.VITE_APP_EMAIL}`}>{import.meta.env.VITE_APP_EMAIL}</NavLink>
                                                </div>
                                            </div>
                                            <div className="address">
                                                <div className="icon">
                                                    <i className='border border-light rounded-circle p-3 bi bi-phone text-light fs-1'></i>
                                                </div>
                                                <div className="details">
                                                    <h4 className="footer-heading">PHONE:</h4>
                                                    <NavLink target='_blank' rel='noreferrer' to={`tel:${import.meta.env.VITE_APP_PHONE}`}>{import.meta.env.VITE_APP_PHONE}</NavLink>
                                                </div>
                                            </div>
                                            <div className="address">
                                                <div className="icon">
                                                    <i className='border border-light rounded-circle p-3 bi bi-whatsapp text-light fs-1'></i>
                                                </div>
                                                <div className="details">
                                                    <h4 className="footer-heading">Whatsapp:</h4>
                                                    <NavLink target='_blank' rel='noreferrer' to={`http://wa.me/${import.meta.env.VITE_APP_WHATSAPP}`}>{import.meta.env.VITE_APP_WHATSAPP}</NavLink>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <div className="about-us">
                                    <h4 className="footer-heading footer-title">
                                        Quick Links
                                    </h4>
                                    <div className="footer-link about-link">
                                        <ul>
                                            <li><NavLink><i className="bi bi-caret-right-fill"></i>Home</NavLink></li>
                                            <li>
                                                <NavLink to="/about">
                                                    <i className="bi bi-caret-right-fill"></i>  About
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/shop">
                                                    <i className="bi bi-caret-right-fill"></i> Shop
                                                </NavLink>
                                            </li>

                                            <li>
                                                <NavLink to="/features">
                                                    <i className="bi bi-caret-right-fill"></i>  Features
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/faq">
                                                    <i className="bi bi-caret-right-fill"></i>     FAQ
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/contact">
                                                    <i className="bi bi-caret-right-fill"></i>   Contact Us
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/profile">
                                                    <i className="bi bi-caret-right-fill"></i>    Profile
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/privacy-policies">
                                                    <i className="bi bi-caret-right-fill"></i>    Privacy-Policies
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/term-condition">
                                                    <i className="bi bi-caret-right-fill"></i>   Term And Condition
                                                </NavLink>
                                            </li>

                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-sm-6">

                                <h4 className="footer-heading footer-title">
                                    Newslester
                                </h4>
                                <p className='text-light' style={{ textAlign: "justify" }}>Subscribe to our newsletter for a premium shopping experience. Receive updates on new collections, top brands, and exclusive offers across fashion, electronics, and home essentials. Be the first to discover deals, limited-time sales, and curated picks designed to enhance your lifestyle—right in your inbox.</p>
                                <p className="about-info text-light">
                                    Shudhati Fashion is NavLink premium fashion brand that blends elegance, comfort, and modern trends. We focus on delivering stylish clothing that enhances confidence and fits every lifestyle. Our goal is to provide NavLink smooth and trustworthy shopping experience with quality you can rely on.</p>
                                <form action="/" method='post'>
                                    <div className="btn-group mt-5 w-100">
                                        <input className='form-control form-input w-100  p-3 fs-4' type="email" name="email" id="email" placeholder='Enter Your Email....' />
                                        <button style={{ backgroundColor: "#AE1C9A", textAlign: 'center' }} className='btn pe-3'><i className='bi bi-send fs-1 text-light '></i></button>

                                    </div>
                                </form>
                                <div className="header-contact mt-5 fs-1 text-light ">

                                    <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_FACEBOOK}>   <span className="text-light fs-1 m-5 "><i className='border border-light rounded-circle p-3 bgbackground bi bi-facebook '></i></span></NavLink>
                                    <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_INSTAGRAM}>  <span className="text-light fs-1 m-5"><i className='border border-light rounded-circle p-3 bgbackground bi bi-instagram'></i></span></NavLink>
                                    <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_TWITTER}>  <span className="text-light fs-1 m-5"><i className='border border-light rounded-circle p-3 bgbackground bi bi-twitter'></i></span></NavLink>
                                    <NavLink rel='noreferrer' target='_blank' to={import.meta.env.VITE_APP_YOUTUBE}>  <span className="text-light fs-1 m-5"><i className='border border-light rounded-circle p-3 bgbackground bi bi-youtube'></i></span></NavLink>
                                </div>
                            </div>

                        </div>
                    </div>
                    <hr />
               
                        <div className="container text-center">
                            <p className="mb-1 text-light fs-2">
                                © 2025 <strong>Apni Dukan</strong>. All Rights Reserved.
                            </p>
                            <p className="small mb-0 fs-4">
                                Your trusted online shopping destination for Fashion, Electronics, Home Essentials & More.
                            </p>
                        </div>
               
                </div>
            </section >
        </>
    )
}
