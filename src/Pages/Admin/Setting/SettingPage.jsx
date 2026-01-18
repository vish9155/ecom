import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import { useDispatch, useSelector } from 'react-redux'
import { ToastContainer, toast } from 'react-toastify';
import { CreateSetting, GetSetting, UpdateSetting } from '../../../Redux/ActionCreators/Setting';
var ret1;
var rte2;
export default function AdminSettingPage() {
    var refdiv1 = useRef(null);
    var refdiv2 = useRef(null);
    let [data, setdata] = useState({
        map1: '',
        map2: '',
        siteName: '',
        logoTop: '',
        logoBottom: '',
        address: '',
        email: '',
        phone: '',
        whatsapp: '',
        privacyPolicy: "",
        termCondition: '',
        facebook: '',
        twitter: '',
        linkedin: "",
        youtube: "",
        instagram: ''
    })


    let SettingStateData = useSelector(state => state.SettingStateData)
   
    let dispatch = useDispatch()
    let navigate = useNavigate()
    function getdata(e) {
        let name = e.target.name;
        let value = (name === "logoTop" || name === "logoBottom") ? "logo/" + e.target.files[0].name : e.target.value
        //   let value = name == 'pic' ? e.target.files[0]: e.target.value
        setdata({ ...data, [name]: value })

    }
    function postdata(e) {
        e.preventDefault()
        if (SettingStateData.length) {
            dispatch(UpdateSetting({ ...data, privacyPolicy: ret1.getHTMLCode(), termCondition: rte2.getHTMLCode() }))
        }
        else {
            dispatch(CreateSetting({ ...data, privacyPolicy: ret1.getHTMLCode(), termCondition: rte2.getHTMLCode() }))
        }

        // let formdata = new FormData()
        // formdata.append("map1", data.map1)
        // formdata.append("map2", data.map2)
        // formdata.append("siteName", data.siteName)
        // formdata.append("logoTop", data.logoTop)
        // formdata.append("logoBottom", data.logoBottom)
        // formdata.append("address", data.address)
        // formdata.append("email", data.email)
        // formdata.append("phone", data.phone)
        // formdata.append("whatsapp", data.whatsapp)
        // formdata.append("privacyPolicy", ret1.getHTMLCode())
        // formdata.append("termCondition", rte2.getHTMLCode())
        // formdata.append("facebook", data.facebook)
        // formdata.append("twitter", data.twitter)
        // formdata.append("youtube", data.youtube)
        // formdata.append("linkedin", data.linkedin)
        // formdata.append("instagram", data.instagram)
        // formdata.append("id", data.id)
        // if (SettingStateData.length) {
        //     dispatch(UpdateSetting(formdata))
        // }
        // else {
        //     dispatch(CreateSetting(formdata))
        // }

        toast("WebSite Setting Data has been updated!");

    }
    useEffect(() => {
        ret1 = new window.RichTextEditor(refdiv1.current)
        rte2 = new window.RichTextEditor(refdiv2.current)
        dispatch(GetSetting())
        if (SettingStateData.length) {
            setdata({ ...data, ...SettingStateData[0] })
            ret1.setHTMLCode(SettingStateData[0].privacyPolicy)
            rte2.setHTMLCode(SettingStateData[0].termCondition)
        }
        else {
            ret1.setHTMLCode('')
            rte2.setHTMLCode('')
        }
    }, [SettingStateData.length])


    return (
        <>
            <div className="container-fluid my-3">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <ToastContainer />
                        <h5 className='bgbackground text-light fs-1 mb-3 p-3 text-center'>Setting</h5>
                        <form onSubmit={postdata}>
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label>Map1*</label>
                                    <input type="text" onChange={getdata} name='map1' value={data.map1} placeholder='Enter your Map 1' className='form-control border-dark ' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Map2*</label>
                                    <input type="text" onChange={getdata} name='map2' className='form-control border-dark mb-3' value={data.map2} placeholder='Enter your Map 2' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Address*</label>
                                    <input type="text" onChange={getdata} name='address' className='form-control border-dark mb-3' value={data.address} placeholder='Enter your Address' />
                                </div>
                                <div className="col-lg-4 mb-3">
                                    <label>SiteName*</label>
                                    <input type="text" onChange={getdata} name='siteName' className='form-control border-dark mb-3' value={data.siteName} placeholder='Enter your SiteName' />
                                </div>
                                <div className="col-lg-4 mb-3">
                                    <label>logoTop*</label>
                                    <input type="file" name='logoTop' onChange={getdata} className='form-control border-dark mb-3' placeholder='Enter your logoTop' />
                                </div>
                                <div className="col-lg-4 mb-3">
                                    <label>logoBottom*</label>
                                    <input type="file" onChange={getdata} name='logoBottom' className='form-control border-dark mb-3' placeholder='Enter your logoBottom' />
                                </div>
                                <div className="col-lg-4 mb-3">
                                    <label>Email*</label>
                                    <input type="email" name='email' onChange={getdata} className='form-control border-dark mb-3' value={data.email} placeholder='Enter your Email' />
                                </div>
                                <div className="col-lg-4 mb-3">
                                    <label>Phone*</label>
                                    <input type="text" name='phone' onChange={getdata} className='form-control border-dark mb-3' value={data.phone} placeholder='Enter your phone' />
                                </div>
                                <div className="col-lg-4 mb-3">
                                    <label>Whatsapp*</label>
                                    <input type="text" name='whatsapp' onChange={getdata} className='form-control border-dark mb-3' value={data.whatsapp} placeholder='Enter your whatsapp' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>PrivacyPolicy*</label>
                                    <div type="text" name='privacyPolicy' ref={refdiv1} onChange={getdata} className='form-control border-dark mb-3' value={data.privacyPolicy} placeholder='Enter your PrivacyPolicy........'></div>
                                </div>
                                <div className="col-12 mb-3">
                                    <label>TermCondition*</label>
                                    <div type="text" name='termCondition' ref={refdiv2} onChange={getdata} className='form-control border-dark mb-3' value={data.termCondition} placeholder='Enter your TermCondition........'></div>
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Facebook Page url*</label>
                                    <input type="url" name='facebook' onChange={getdata} className='form-control border-dark mb-3' value={data.facebook} placeholder='Enter your facebook' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Linkedin Page url*</label>
                                    <input type="url" name='linkedin' onChange={getdata} className='form-control border-dark mb-3' value={data.linkedin} placeholder='Enter your linkedin' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Twitter Page url*</label>
                                    <input type="url" name='twitter' onChange={getdata} className='form-control border-dark mb-3' value={data.twitter} placeholder='Enter your twitter' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Youtube Page url*</label>
                                    <input type="url" name='youtube' onChange={getdata} className='form-control border-dark mb-3' value={data.youtube} placeholder='Enter your youtube' />
                                </div>
                                <div className="col-12 mb-3">
                                    <label>Instagram Page url*</label>
                                    <input type="url" name='instagram' onChange={getdata} className='form-control border-dark mb-3' value={data.instagram} placeholder='Enter your instagram' />
                                </div>
                                <div>
                                    <button className='p-3 text-light w-100 bgbackground rounded'>Submit</button>
                                </div>

                            </div>
                        </form>

                    </div>

                </div>
            </div>
            <div style={{ height: "100px" }}>

            </div>
        </>
    )
}
