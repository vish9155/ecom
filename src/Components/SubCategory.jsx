import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { GetSubCategory } from '../Redux/ActionCreators/SubCategory';
import { NavLink } from 'react-router-dom';
export default function SubCategorySlider() {
    let SubCategoryStateData = useSelector(state => state.SubCategoryStateData)

    let dispatch = useDispatch(); 
    useEffect(() => {
        (() => {
            dispatch(GetSubCategory())
        })()
    }, [SubCategoryStateData.length])
    return (
        <section className="product-category m-5">
            <div className="container">
                <div className="section-title">
                    <h5>Our SubCategories</h5>
                </div>
                <div className="category-section">
                    {
                        SubCategoryStateData?.filter(s=>s.status)?.map((item, index) => {
                            return <div className="product-wrapper" data-aos="fade-right" data-aos-duration="100">
                                <div className="wrapper-img">
                                    <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic}`} alt="dress" />
                                </div>
                                <div className="wrapper-info">
                                    <NavLink to={`/mc?shop=${item.name}`} className="wrapper-details">{item.name}</NavLink>
                                </div>
                            </div>
                        })
                    }


                </div>
            </div>
        </section>
    )
}
