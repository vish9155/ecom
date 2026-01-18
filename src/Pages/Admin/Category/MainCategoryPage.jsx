import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import { useDispatch, useSelector } from 'react-redux'
import { DeleteMainCategory, GetMainCategory } from '../../../Redux/ActionCreators/MainCategory';


export default function MainCategoryPage() {
    let [data, setdata] = useState([])
    let MainCategoryStateData = useSelector(state => state.MainCategoryStateData)
    
    let dispatch = useDispatch()
    let navigate = useNavigate()
    function getdata() {
        dispatch(GetMainCategory())
        if (MainCategoryStateData.length) {
            setdata(MainCategoryStateData)
        }
        let timer = setTimeout(() => {
            $('#myTable').DataTable()
        }, 500);
        return timer
    }
    useEffect(() => {
        let timer = getdata()
        return () => clearTimeout(timer)
    }, [MainCategoryStateData.length])

    function deletedata(id) {
        if (window.confirm("are you sure to delete data!")) {
            dispatch(DeleteMainCategory({ id: id }))
            getdata()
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

                        <h5 className='bgbackground text-light p-3 text-center'>Main Category <NavLink to={'/admin/createmaincategory'}><i className='bi bi-plus text-light float-end fs-1'></i></NavLink></h5>
                        <div className="table-responsive">
                            <table id='myTable' className='table table-bordered'>
                                <thead>
                                    <tr>
                                        <th>Id</th>
                                        <th>Name</th>
                                        <th>Pic</th>
                                        <th>Status</th>
                                        <th>Delete</th>
                                        <th>Edit</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        data.map((item) => (
                                            <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td><NavLink to={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic}`} target='_blank'>
                                                    <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic}`} height={50} alt="" style={{ objectFit: "cover" }} />
                                                </NavLink></td>
                                                <td>{item.status ? "active" : "inactive"}</td>
                                                <td><button className='bg-danger w-100 text-center p-3' button onClick={() => deletedata(item.id)}><i className='bi bi-trash fs-1 text-light p-5 '></i></button></td>
                                                <td><button className='bg-success w-100 p-3' onClick={() => navigate(`/admin/updatemaincategory/${item.id}`)}><i className='bi bi-pencil fs-1 text-light text-center p-5'></i></button></td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div style={{ height: "100px" }}></div>

            </div>
        </>
    )
}
