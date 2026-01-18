import React, { useEffect, useState } from 'react'
import Cart from '../../Components/users/Cart'
import Profile from '../../Components/users/Profile'

import Review from '../../Components/users/Review'
import ChangePassword from '../../Components/users/ChangePassword'
import ProfileUpdate from '../../Components/users/ProfileUpdate'
import Address from '../../Components/users/Address'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Wishlist from '../../Components/users/Wishlist'

export default function ProfilePage() {
    let [searchParams, setSearchParams] = useSearchParams("profile")
    let [option, setOption] = useState("profile")
    let navigate = useNavigate()
    function logout() {
        localStorage.clear()
        navigate("/login")
    }
    useEffect(() => {
        setOption(searchParams.get("option") ?? "profile")
    }, [searchParams])
    // useEffect(() => {
    //     setSearchParams(prev =>{ 
    //         prev.set("option", option)
    //         return prev
    //     })
    // }, [option])
    return (
        <>
            <section className="user-profile footer-padding">
                <div className="container">
                    <div className="user-profile-section">
                        <div className="user-dashboard">
                            <div className="nav nav-item nav-pills  me-3" id="v-pills-tab" role="tablist"
                                aria-orientation="vertical">

                                <button className={`nav-link ${option == "profile" ? "active" : ""}`} onClick={() => setOption('profile')}>
                                    <i className='bi bi-person fs-2 text-dark'></i>
                                    <span className="text">
                                        Parsonal Info
                                    </span>
                                </button>
                                <button className={`nav-link ${option == "profile-update" ? "active" : ""}`} onClick={() => setOption('profile-update')}>
                                    <i className='bi bi-pencil fs-2 text-dark'></i>
                                    <span className="text">
                                        Profile Update
                                    </span>
                                </button>

                                <button className={`nav-link ${option == "order" ? "active" : ""}`} onClick={() => setOption('order')}>
                                    <i className='bi bi-bag fs-2 text-dark'></i>
                                    <span className="text">
                                        Order
                                    </span>
                                </button>

                                <button className={`nav-link ${option == "wishlist" ? "active" : ""}`} onClick={() => setOption('wishlist')}>
                                    <i className='bi bi-heart fs-2 text-dark'></i>
                                    <span className="text">
                                        Wishlist
                                    </span>
                                </button>

                                <button className={`nav-link ${option == "address" ? "active" : ""}`} onClick={() => setOption('address')}>
                                    <i className='bi bi-geo-alt fs-2 text-dark'></i>
                                    <span className="text">
                                        Address
                                    </span>
                                </button>

                                <button className={`nav-link ${option == "review" ? "active" : ""}`} onClick={() => setOption('review')}>
                                    <i className='bi bi-star fs-2 text-dark'></i>
                                    <span className="text">
                                        Reviews
                                    </span>
                                </button>

                                <button className={`nav-link ${option == "change-password" ? "active" : ""}`} onClick={() => setOption('change-password')}>
                                    <i className='bi bi-pencil fs-2 text-dark'></i>
                                    <span className="text">
                                        Change Password
                                    </span>
                                </button>


                                <div className="nav-link">
                                    <button onClick={logout}>
                                        <i className='bi bi-box fs-2 text-dark'></i>
                                        <span className="text ms-4">
                                            {localStorage.getItem('login') ? "Logout" : "Login"}
                                        </span>
                                    </button>
                                </div>

                            </div>

                            <div className="tab-content nav-content" id="v-pills-tabContent" style={{ flex: "1 0%" }}>

                                <div className={`tab-pane fade ${option === 'profile' ? 'show active' : ""}`} >
                                    <div className="seller-application-section">
                                        <div className="row ">
                                            <Profile option={option} />
                                        </div>
                                    </div>
                                </div>

                                <div className={`tab-pane fade ${option === 'profile-update' ? 'show active' : ""}`}>
                                    <ProfileUpdate setOption={setOption} />
                                </div>
                                <div className={`tab-pane fade ${option === 'profile-update' ? 'show active' : ""}`}>
                                    <ProfileUpdate setOption={setOption} />
                                </div>

                                <div className={`tab-pane fade ${option === 'order' ? 'show active' : ""}`}>
                                    <Cart />
                                </div>

                                <div className={`tab-pane fade ${option === 'wishlist' ? 'show active' : ""}`}>
                                    <Wishlist />
                                </div>

                                <div className={`tab-pane fade ${option === 'address' ? 'show active' : ""}`}>
                                    <Address />
                                </div>

                                <div className={`tab-pane fade ${option === 'review' ? 'show active' : ""}`}
                                >

                                    <div className="top-selling-section">
                                        <Review />

                                    </div>
                                </div>

                                <div className={`tab-pane fade ${option === 'change-password' ? 'show active' : ""}`}>
                                    <ChangePassword />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
