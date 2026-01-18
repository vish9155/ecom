import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import { useDispatch, useSelector } from 'react-redux'
import { DeleteProduct, GetProduct } from '../../../Redux/ActionCreators/Product';

export default function AdminProductPage() {
    let [data, setdata] = useState([])
    let ProductStateData = useSelector(state => state.ProductStateData)
    
    let dispatch = useDispatch()
    let navigate = useNavigate()
    function getdata() {
        dispatch(GetProduct())
        if (ProductStateData.length) {
            setdata(ProductStateData)
        }
        let timer = setTimeout(() => {
            $('#myTable').DataTable()
        }, 500);
        return timer
    }
    useEffect(() => {
        let timer = getdata()
        return () => clearTimeout(timer)
    }, [ProductStateData.length])

    function deletedata(id) {
        if (window.confirm("are you sure to delete data!")) {
            dispatch(DeleteProduct({ id: id }))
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

                        <h5 className='bgbackground text-light p-3 text-center'>Main Product <NavLink to={'/admin/createproduct'}><i className='bi bi-plus text-light float-end fs-1'></i></NavLink></h5>
                        <div className="table-responsive">
                            <table id='myTable' className='table table-bordered'>
                                <thead>
                                    <tr>
                                        <th>Id</th>
                                        <th>Name</th>
                                        <th>MainCategory</th>
                                        <th>SubCategory</th>
                                        <th>Brand</th>
                                        <th>Color</th>
                                        <th>Size</th>
                                        <th>BasePrice</th>
                                        <th>Discount</th>
                                        <th>FinalPrice</th>

                                        <th>StockQuantity</th>
                                        <th>Stock</th>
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
                                                <td>{item.maincategory}</td>
                                                <td>{item.subcategory}</td>
                                                <td>{item.brand}</td>
                                                <td>{item.color.join(',')}</td>
                                                <td>{item.size.join(',')}</td>
                                                <td>&#8377;{item.basePrice}</td>
                                                <td>{item.discount}%</td>
                                                <td>&#8377;{item.finalPrice}</td>

                                                <td>{item.stockQuantity}</td>
                                                <td>{item.stock}</td>
                                                <td>
                                                    <div style={{ width: 500 }}>
                                                        {
                                                            item?.pic?.map((i, index) => (
                                                                <Link key={index} to={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${i}`} target='_blank'>
                                                                    <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${i}`} height={70} width={100} className='m-1' alt=""  />
                                                                </Link>
                                                            ))
                                                        }
                                                    </div>
                                                </td>
                                                <td>{item.status ? "active" : "inactive"}</td>
                                                <td><button className='bg-danger w-100 text-center p-3' button onClick={() => deletedata(item.id)}><i className='bi bi-trash fs-1 text-light p-5 '></i></button></td>
                                                <td><button className='bg-success w-100 p-3' onClick={() => navigate(`/admin/updateproduct/${item.id}`)}><i className='bi bi-pencil fs-1 text-light text-center p-5'></i></button></td>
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
