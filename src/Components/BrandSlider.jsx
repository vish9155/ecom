import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { NavLink } from 'react-router-dom';
import { GetBrand } from '../Redux/ActionCreators/Brand';

export default function BrandSlider() {
    let BrandStateData = useSelector(state => state.BrandStateData)
 
    let dispatch = useDispatch();
    useEffect(() => {
        (() => {
            dispatch(GetBrand())
        })()
    }, [BrandStateData.length])
    return (
        <section className="product-category m-3">
            <div className="container">
                <div className="section-title">
                    <h5>Our Brand</h5>
                </div>
                <div className="category-section">
                    {
                        BrandStateData?.filter(s=>s.status)?.map((item, index) => {
                            return <div key={index} className="product-wrapper" data-aos="fade-right" data-aos-duration="100">
                                <div className="wrapper-img">
                                    <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic}`} alt="dress" />
                                </div>
                                <div className="wrapper-info">
                                    <NavLink to={`/brand?shop=${item.name}`} className="wrapper-details">{item.name}</NavLink>
                                </div>
                            </div>
                        })
                    }


                </div>
            </div>
        </section>
    )
}
