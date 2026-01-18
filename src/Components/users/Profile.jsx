import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Profile({option}) {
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
        }, [option])
    return (
        <>
            <div className="container">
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
                    </tbody>
                </table>
            </div>
        </>
    )
}
