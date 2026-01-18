import React from 'react'

export default function Breadcum({title}) {
  return (
    <>
     <section className="blog about-blog">
        <div className="container">
            <div className="blog-bradcrum">
                <span><a href="index.html">Home</a></span>
                <span className="devider">/</span>
                <span><a href="#">{title}</a></span>
            </div>
            <div className="blog-heading about-heading">
                <h1 className="heading">{title}</h1>
            </div>
        </div>
    </section>
    </>
  )
}
