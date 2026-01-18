import React, { useEffect, useState } from 'react'
import Form from '../Admin/Validators/Form'
import { ToastContainer, toast } from 'react-toastify'
export default function ChangePassword() {
    let [user, setUser] = useState({})
    let [data, setdata] = useState({
        oldPassword: "",
        newPassword: "",
        cPassword: ""
    })

    let [errorMessage, setErrorMessage] = useState("")
    let [show, setShow] = useState(false)

    function inputData(e) {

        let { value, name } = e.target;
        setShow(true)
        setdata({ ...data, [name]: value })
        setErrorMessage(Form(e))
    }
    async function postData(e) {
        e.preventDefault
        if (errorMessage) {
            setShow(true)
        }
        else if (user.password !== data.oldPassword) {
            setErrorMessage("Current Password Is Invalid ! Please Enter Valid Password")
            setShow(true)
        }
        else if (data.newPassword !== data.cPassword) {
            setErrorMessage("New Password And Confirm Password Not Match")
        }
        else if (user.password == data.newPassword) {
            setErrorMessage("Current Password And New Password is Same")
        }
        else {
            let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user/${localStorage.getItem('userid')}`, {
                method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data })
            })
            response = await response.json();
           

            toast("Your Password is Updated")


        }

    }
    async function getdata() {
    
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/user/${localStorage.getItem('userid')}`, {
            method: "GET", headers: { "content-type": "application/json" }
        })
        response = await response.json();

        if (response) {
            setUser(response)

        }

    }

    useEffect(
        () => {
            getdata()
        }, [])
    return (
        <>
            <ToastContainer />
            <div className="row align-items-center">
                <div className="col-lg-6">
                   <h4 className='text-center text-danger '>{show && errorMessage?<p>{errorMessage}</p>:null}</h4>
                    <div className="form-section">
                        <form onSubmit={postData}>
                            <div className="currentpass form-item">
                                <label for="currentpass" className="form-label">Current Password*</label>
                                <input type="password" onChange={inputData} name='oldPassword' className="form-control" id="currentpass"
                                    placeholder="Current Password" />
                                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                            </div>
                            <div className="password form-item">
                                <label for="pass" className="form-label">Password*</label>
                                <input type="password" onChange={inputData} name='newPassword' className="form-control" id="pass"
                                    placeholder="New Password" />
                                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                            </div>
                            <div className="re-password form-item">
                                <label for="repass" className="form-label">Re-enter Password*</label>
                                <input type="password" onChange={inputData} name='cPassword' className="form-control" id="repass"
                                    placeholder="Confirm Password" />
                                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                            </div>
                            <div className="form-btn">
                                <button className="shop-btn">Upldate Password</button>
                            </div>
                        </form>

                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="reset-img text-end">
                        <img src="/images/logout.svg" alt="reset" />
                    </div>
                </div>
            </div>
        </>
    )
}
