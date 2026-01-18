import React, { useState } from 'react'
import Form from '../../Components/Admin/Validators/Form';
import { Link, useNavigate } from 'react-router-dom'
export default function LoginPage() {
    let navigate = useNavigate()
    let [data, setData] = useState({
        username: "",
        password: "",
    })
    let [errorMessage, seterrorMessage] = useState("")
    function getInputData(e) {
        let { name, value } = e.target;
       
        setData({ ...data, [name]: value });
    }
    async function postdata(e) {
        e.preventDefault();
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user`, {
            method: "GET", headers: {
                "content-type": "application/json"
            }
        })
        response = await response.json();
        let item = response.find(x => x.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() || x.email.toLocaleLowerCase() === data.username.toLocaleLowerCase())
        if (item && item.password === data.password) {
            localStorage.setItem("login", true)
            localStorage.setItem("role", item.role)
            localStorage.setItem("userid", item.id)
            localStorage.setItem("name", item.name)
            localStorage.setItem("username", item.username)
            if (item.role == 'buyer')
                navigate("/profile")
            else
                navigate("/admin")
        }
        else {
            seterrorMessage("username or password is invalid")
        }
    }
   
    return (
        <>
            <section className="login account footer-padding">
                <div className="container">
                    <div className="login-section account-section">
                        <div className="review-form h-50">
                            <h5 className="comment-title">Login Your Account</h5>
                            <form onSubmit={postdata}>
                                <div className="review-form-name mb-3">
                                    <label htmlFor="username" className="form-label">UserName*</label>
                                    <input onChange={getInputData} type="text" id="username" name='username' className="form-control" placeholder="username" />
                                    {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
                                </div>
                                <div className="review-form-name mb-3">
                                    <label htmlFor="password" className="form-label">Password*</label>
                                    <input onChange={getInputData} type="password" id="password" name='password' className="form-control" placeholder="Enter Your Password" />
                                </div>
                                <div className="login-btn text-center">
                                    <button type='submit' className="shop-btn" >Login an Account</button>
                                    <span className="shop-account">Do Not have an account ?<Link to={'/signup'}>Create</Link></span>
                                    <span className="shop-account mx-5">Forgot Password ?<Link to={'/forgot'}>Reset</Link></span>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
