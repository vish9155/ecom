import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import Form from '../../../Components/Admin/Validators/Form'
import imageValidtion from '../../../Components/Admin/Validators/imageValidtion'
import { useDispatch, useSelector } from 'react-redux'
import { CreateMainCategory } from '../../../Redux/ActionCreators/MainCategory'

export default function CreateMainCategoryPage() {
    let [data, setdata] = useState({
        name: '',
        pic: '',
        status: true
    })
    let [errorMessage, setError] = useState({
        name: 'Name Field is mandatory',
        pic: 'Image field is mandatory'
    })

    let dispatch = useDispatch()
    let navigate = useNavigate()
    let [show, setShow] = useState(false)
    function getdata(e) {
        let name = e.target.name;
        let value = name == 'pic' ? "maincategory/" + e.target.files[0].name : e.target.value
        //   let value = name == 'pic' ? e.target.files[0]: e.target.value
        setdata({ ...data, [name]: name == "status" ? (value === '1' ? true : false) : value })
        setError({ ...errorMessage, [name]: name == "pic" ? imageValidtion(e) : Form(e) })
    }
   
    function postdata(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x != "")
        if (error) {
            setShow(true)
        }
        else {
            dispatch(CreateMainCategory({ ...data }))
            // let formData = new FormData()
            // formData.append("name", data.name)
            // formData.append("status", data.status)
            // formData.append("pic", data.pic)
            // dispatch(CreateMainCategory(formData))
            navigate("/admin/maincategory")

        }
    }
    return (

        <>
            <div className="container-fluid my-3">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bgbackground text-light p-3 text-center'> Create Main Category <NavLink to={'/admin/maincategory'}><i className='bi bi-arrow-left float-start text-light fs-1'></i></NavLink></h5>

                        <form onSubmit={postdata}>
                            <div className="row mt-3">
                                <div className="col-12 mb-2">
                                    <label >Name*</label>
                                    <input type="text" name="name" onChange={getdata} placeholder='Enter MainCategoryName' className={`form-control ${show && errorMessage.name ? "border-danger" : 'myborder'}`} />
                                    {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                                </div>
                                <div className="col-md-6 mt-3">
                                    <label >Pic*</label>
                                    <input type="file" name="pic" onChange={getdata} className={`form-control ${show && errorMessage.name ? "border-danger" : 'myborder'}`} />
                                    {show && errorMessage.pic ? <p className='text-danger'>{errorMessage.pic}</p> : null}
                                </div>
                                <div className="col-md-6 mt-3">
                                    <label >Status*</label>
                                    <select name="status" onChange={getdata} className='form-select myborder'>
                                        <option value="1">Yes</option>
                                        <option value="0">No</option>
                                    </select>

                                </div>
                                <div className="col-12 mb-2 mt-3">
                                    <button type='submit' className='btn btn-primary p-3 w-100 bgbackground'>Submit</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div style={{ height: "100px" }}></div>
            </div>
        </>
    )
}
