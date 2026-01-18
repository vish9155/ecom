import React, { useEffect, useState } from 'react'
import AdminSidebar from '../../Components/Admin/AdminSidebar'
import { useNavigate } from 'react-router-dom'

export default function AdminHome() {
    let [data, setdata] = useState({})
    let navigate = useNavigate()
    async function getdata() {
       
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user/${localStorage.getItem('userid')}`, {
            method: "GET", headers: { "content-type": "application/json" }
        })
        response = await response.json();
   
        if (response) {
            setdata(response)
        }
        else {
            navigate("/login")
        }
    }
    useEffect(
        () => {
          getdata()
        }, [])
    return (
        <>
            <div className="container-fluid my-3">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bgbackground text-light p-1 text-center'>Admin Profile</h5>
                        <table className='table table-bodered table-striped'>

                            <tbody>
                                <tr>
                                    <th>Name</th>
                                    <td>{data.name}</td>
                                </tr>
                                <tr>
                                    <th>User</th>
                                    <td>{data.username}</td>
                                </tr>
                                <tr>
                                    <th>Email</th>
                                    <td>{data.email}</td>
                                </tr>
                                <tr>
                                    <th>Phone</th>
                                    <td>{data.phone}</td>
                                </tr>
                                <tr>
                                    <th>Role</th>
                                    <td>{data.role}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div style={{ height: "150px" }}>

            </div>
        </>
    )
}
