import React from 'react'

export default function Address() {
    return (
        <>
            <div className="profile-section address-section addresses ">
                <div className="row gy-md-0 g-5">
                    <div className="col-md-6">
                        <div className="seller-info">
                            <h5 className="heading">Address-01</h5>
                            <div className="info-list">
                                <div className="info-title">
                                    <p>Name:</p>
                                    <p>Email:</p>
                                    <p>Phone:</p>
                                    <p>City:</p>
                                    <p>Zip:</p>
                                </div>
                                <div className="info-details">
                                    <p>Sajjad</p>
                                    <p>demoemail@gmail.com</p>
                                    <p>023 434 54354</p>
                                    <p>Haydarabad, Rord 34</p>
                                    <p>3454</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="seller-info">
                            <h5 className="heading">Address-02</h5>
                            <div className="info-list">
                                <div className="info-title">
                                    <p>Name:</p>
                                    <p>Email:</p>
                                    <p>Phone:</p>
                                    <p>City:</p>
                                    <p>Zip:</p>
                                </div>
                                <div className="info-details">
                                    <p>Sajjad</p>
                                    <p>demoemail@gmail.com</p>
                                    <p>023 434 54354</p>
                                    <p>Haydarabad, Rord 34</p>
                                    <p>3454</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <a href="#" className="shop-btn" onclick="modalAction('.submit')">Add New
                            Address</a>

                        <div className="modal-wrapper submit">
                            <div onclick="modalAction('.submit')" className="anywhere-away"></div>


                            <div className="login-section account-section modal-main">
                                <div className="review-form">
                                    <div className="review-content">
                                        <h5 className="comment-title">Add Your Address</h5>
                                        <div className="close-btn">
                                            <img src="./assets/images/homepage-one/close-btn.png"
                                                onclick="modalAction('.submit')" alt="close-btn" />
                                        </div>
                                    </div>
                                    <div className=" account-inner-form">
                                        <div className="review-form-name">
                                            <label for="firstname" className="form-label">First
                                                Name*</label>
                                            <input type="text" id="firstname" className="form-control"
                                                placeholder="First Name" />
                                        </div>
                                        <div className="review-form-name">
                                            <label for="lastname" className="form-label">Last Name*</label>
                                            <input type="text" id="lastname" className="form-control"
                                                placeholder="Last Name" />
                                        </div>
                                    </div>
                                    <div className=" account-inner-form">
                                        <div className="review-form-name">
                                            <label for="useremail" className="form-label">Email*</label>
                                            <input type="email" id="useremail" className="form-control"
                                                placeholder="user@gmail.com" />
                                        </div>
                                        <div className="review-form-name">
                                            <label for="userphone" className="form-label">Phone*</label>
                                            <input type="tel" id="userphone" className="form-control"
                                                placeholder="+880388**0899" />
                                        </div>
                                    </div>
                                    <div className="review-form-name address-form">
                                        <label for="useraddress" className="form-label">Address*</label>
                                        <input type="text" id="useraddress" className="form-control"
                                            placeholder="Enter your Address" />
                                    </div>
                                    <div className=" account-inner-form city-inner-form">
                                        <div className="review-form-name">
                                            <label for="usercity" className="form-label">Town /
                                                City*</label>
                                            <select id="usercity" className="form-select">
                                                <option>Choose...</option>
                                                <option>Newyork</option>
                                                <option>Dhaka</option>
                                                <option selected>London</option>
                                            </select>
                                        </div>
                                        <div className="review-form-name">
                                            <label for="usernumber" className="form-label">Postcode /
                                                ZIP*</label>
                                            <input type="number" id="usernumber" className="form-control"
                                                placeholder="0000" />
                                        </div>
                                    </div>
                                    <div className="login-btn text-center">
                                        <a href="#" onclick="modalAction('.submit')"
                                            className="shop-btn">Add Address</a>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
