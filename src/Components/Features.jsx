import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { GetFeature } from '../Redux/ActionCreators/Feature'

export default function Features() {
    let FeatureStateData = useSelector(state => state.FeatureStateData)
    let dispatch = useDispatch()

    useEffect(() => {
        (() => dispatch(GetFeature()))()
    }, [FeatureStateData.length])
    return (
        <>
            <section className="about-service product ">
                <div className="container">

                    <div className="about-service-section">
                        <div className="row">
                            {
                                FeatureStateData?.filter(x => x.status)?.map((item) => (
                                    <div key={item.id} className='col-lg-3 col-sm-6 col-md-4'>
                                        <div className="about-wrapper m-auto">
                                            <div className='bgbackground fs-1 px-5 py-4 text-light ' style={{borderRadius:"50%"}}>
                                                <span style={{fontSize:"30px"}}  dangerouslySetInnerHTML={{ __html: item.icon }}></span>
                                            </div>
                                            <div className="wrapper-info">
                                                <h5 className="wrapper-details about-details mt-2">{item.name}</h5>
                                                <p className='mt-2'>{item.shortdescription}</p>
                                            </div>
                                        </div>
                                        <div className="seperator">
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
