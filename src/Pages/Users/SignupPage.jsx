import React, { useState } from 'react'
import Form from '../../Components/Admin/Validators/Form';
import {useNavigate} from 'react-router-dom'
export default function SignupPage() {
  let navigate=useNavigate()
  let [data, setData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    cpassword: ""
  })

  let [errorMessage, seterrorMessage] = useState({
    name: "name field is mandatory",
    username: "username field is mandatory",
    email: "email field is mandatory",
    phone: "phone field is mandatory",
    password: "password field is mandatory",
    cpassword: "confirm password field is mandatory"
  })
  function getInputData(e) {
    let { name, value } = e.target;
   
    setData({ ...data, [name]: value });
    seterrorMessage({ ...errorMessage, [name]: Form(e) })

  }
  let [show, setShow] = useState(false)
  async function postdata(e) {
    e.preventDefault();
    setShow(true)
    let error = Object.values(errorMessage).find(x => x != "")
    if (error) {
      setShow(true)
    }
    else if (data.password !== data.cpassword) {
      setShow(true)
      seterrorMessage({ ...errorMessage, password: "Password and Confirm Password does not match " })
    }
    else {
      let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user`)
      response =await response.json();
      let item = response.find(x => x.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() || x.email.toLocaleLowerCase() === data.email.toLocaleLowerCase())

      if (item) {
        setShow(true)
        seterrorMessage({
          ...errorMessage,
          username: item.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() ? "username already exits" : "",
          email: item.email.toLocaleLowerCase() === data.email.toLocaleLowerCase() ? "email already exist" : ""
        })
      }
      else {
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user`, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
            name: data.name,
            email: data.email,
            username: data.username,
            password: data.password,
            phone: data.phone,
            role: "Buyer",
            status: true
          })
        })
        response = response.json();
        navigate(`/login`)
      }
    }

  }
 
  return (
    <>
      <section className="login account footer-padding">
        <div className="container">
          <div className="login-section account-section">
            <div className="review-form ">
              <h5 className="comment-title">Create Your Account Free</h5>
              <form onSubmit={postdata}>
                <div className=" account-inner-form">
                  <div className="review-form-name mb-3">
                    <label htmlFor="name" className="form-label">Full Name*</label>
                    <input onChange={getInputData} type="text" id="name" name='name' className="form-control" placeholder="First Name" />
                    {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                  </div>
                  <div className="review-form-name mb-3">
                    <label htmlFor="phone" className="form-label">Phone*</label>
                    <input onChange={getInputData} type="tel" id="phone" name='phone' className="form-control" placeholder="+880388**0899" />
                    {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                  </div>
                </div>

                <div className="review-form-name mb-3">
                  <label htmlFor="username" className="form-label">UserName*</label>
                  <input onChange={getInputData} type="text" id="username" name='username' className="form-control" placeholder="username" />
                  {show && errorMessage.username ? <p className='text-danger'>{errorMessage.username}</p> : null}
                </div>
                <div className="review-form-name mb-3">
                  <label htmlFor="email" className="form-label">Email*</label>
                  <input onChange={getInputData} type="email" id="email" name='email' className="form-control" placeholder="user@gmail.com" />
                  {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                </div>
                <div className="review-form-name mb-3">
                  <label htmlFor="password" className="form-label">Password*</label>
                  <input onChange={getInputData} type="password" id="password" name='password' className="form-control" placeholder="Enter Your Password" />
                  {show && errorMessage.password ? <p className='text-danger'>{errorMessage.password}</p> : null}
                </div>
                <div className="review-form-name mb-3">
                  <label htmlFor="cpassword" className="form-label">Confirm Password*</label>
                  <input onChange={getInputData} type="password" id="cpassword" name='cpassword' className="form-control" placeholder="Enter Confirm Password" />
                  {show && errorMessage.cpassword ? <p className='text-danger'>{errorMessage.cpassword}</p> : null}
                </div>


                <div className="login-btn text-center">
                  <button type='submit' className="shop-btn" >Create an Account</button>
                  <span className="shop-account">Already have an account ?<a href="login.html">Log In</a></span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
