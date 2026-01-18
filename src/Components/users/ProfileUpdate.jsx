import React, { useEffect, useState } from 'react'
import Form from '../../Components/Admin/Validators/Form';
import { useNavigate } from 'react-router-dom'
export default function ProfileUpdate({ setOption }) {
  let navigate = useNavigate()
  let [data, setData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
  })

  let [errorMessage, seterrorMessage] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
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
    else {
      let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user`)
      response = await response.json();
      let item = response.find(x => x.id !== data.id && (x.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() || x.email.toLocaleLowerCase() === data.email.toLocaleLowerCase()))

      if (item) {
        setShow(true)
        seterrorMessage({
          ...errorMessage,
          username: item.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() ? "username already exits" : "",
          email: item.email.toLocaleLowerCase() === data.email.toLocaleLowerCase() ? "email already exist" : ""
        })
      }
      else {
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user/${localStorage.getItem('userid')}`, {
          method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data })
        })
        response = await response.json();
        setOption(`profile`)
      }
    }
  }

  async function getdata() {

    let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user/${localStorage.getItem('userid')}`, {
      method: "GET", headers: { "content-type": "application/json" }
    })
    response = await response.json();
  
    if (response) {
      setData(response)
    }
    else {
      navigate("/login")
    }
  }
  useEffect(() => {
    getdata()
  }, [])
 
  return (
    <>
      <section className="account footer-padding">
        <div className="container">
          <div className="login-section account-section">
            <div className="review-form rounded shadow h-50">
              <h5 className="comment-title">Update Profile</h5>
              <form onSubmit={postdata}>
                <div className=" account-inner-form">
                  <div className="review-form-name mb-3">
                    <label htmlFor="name" className="form-label">Full Name*</label>
                    <input value={data.name} onChange={getInputData} type="text" id="name" name='name' className="form-control" placeholder="First Name" />
                    {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                  </div>
                  <div className="review-form-name mb-3">
                    <label htmlFor="phone" className="form-label">Phone*</label>
                    <input value={data.phone} onChange={getInputData} type="tel" id="phone" name='phone' className="form-control" placeholder="+880388**0899" />
                    {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                  </div>
                </div>

                <div className="review-form-name mb-3">
                  <label htmlFor="username" className="form-label">UserName*</label>
                  <input value={data.username} onChange={getInputData} type="text" id="username" name='username' className="form-control" placeholder="username" />
                  {show && errorMessage.username ? <p className='text-danger'>{errorMessage.username}</p> : null}
                </div>
                <div className="review-form-name mb-3">
                  <label htmlFor="email" className="form-label">Email*</label>
                  <input value={data.email} onChange={getInputData} type="email" id="email" name='email' className="form-control" placeholder="user@gmail.com" />
                  {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                </div>
                <div className="login-btn text-center">
                  <button type='submit' className="shop-btn" >Update Profile</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
