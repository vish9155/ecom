import React from 'react'

export default function ContactForm() {
    return (
        <>
            <section>
                
                    <div className="question-section login-section " data-aos="fade-left">
                        <div className="review-form">
                            <h5 className="comment-title">Have Any Question</h5>
                            <div className=" account-inner-form">
                                <div className="review-form-name">
                                    <label for="fname" className="form-label">Name*</label>
                                    <input type="text" id="fname" className="form-control" placeholder="Name" />
                                </div>
                                <div className="review-form-name">
                                    <label for="email" className="form-label">Email*</label>
                                    <input type="email" id="email" className="form-control" placeholder="user@gmail.com" />
                                </div>
                                <div className="review-form-name">
                                    <label for="subject" className="form-label">Subject*</label>
                                    <input type="text" id="subject" className="form-control" placeholder="Subject" />
                                </div>
                            </div>
                            <div className="review-textarea">
                                <label for="floatingTextarea">Massage*</label>
                                <textarea className="form-control" placeholder="Write Massage..........."
                                    id="floatingTextarea" rows="3"></textarea>
                            </div>
                            <div className="login-btn">
                                <a href="#" className="shop-btn">Send Now</a>
                            </div>
                        </div>
                    </div>
           
            </section>
        </>
    )
}
