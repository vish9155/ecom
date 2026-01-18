import React from 'react'
import Breadcum from '../Components/Breadcum'

export default function ErrorPage() {
    return (
        <>
            <Breadcum title={"404Error"} />
            <section className="blog error-blog  footer-padding">
                <div className="container">
                    <div className="blog-item">
                        <div className="error-img">
                            <img src="./assets/images/homepage-one/404-error.webp" alt="404-error" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
