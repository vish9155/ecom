import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminSidebar() {
    return (
        <>

            <div className="list-group">

                <Link to={"/admin"} className="list-group-item  text-light bgbackground " arial-current="true" >
                    <i className='bi bi-house fs-2'></i><span className='float-end '>Home</span>
                </Link>
                <Link to={"/admin/maincategory"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-card-checklist fs-2'></i><span className='float-end mt-2'>MainCategory</span>
                </Link>
                <Link to={"/admin/subcategory"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-card-list fs-2'></i><span className='float-end mt-2'>SubCategory</span>
                </Link>

                <Link to={"/admin/brand"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-list-stars fs-2'></i><span className='float-end mt-2'>Brand</span>
                </Link>
                <Link to={"/admin/product"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-list-ol fs-2'></i><span className='float-end mt-2'>Product</span>
                </Link>
                <Link to={"/admin/feature"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-list-check fs-2'></i><span className='float-end mt-2'>Features</span>
                </Link>
                <Link to={"/admin/faq"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-question-circle fs-2'></i><span className='float-end mt-2'>FAQ</span>
                </Link>

                <Link to={"/admin/privacy-policie"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-bookmark-check fs-2'></i><span className='float-end mt-2'>Privacy-Policy</span>
                </Link>
                <Link to={"/admin/term-condition"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-person-raised-hand fs-2'></i><span className='float-end mt-2'>Term & Condition</span>
                </Link>
                <Link to={"/admin/setting"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-house-gear fs-2'></i><span className='float-end mt-2'>Setting</span>
                </Link>
                <Link to={"/admin/newsletters"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-envelope fs-2'></i><span className='float-end mt-2'>Newsletters</span>
                </Link>
                <Link to={"/admin/contact"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-headphones fs-2'></i><span className='float-end mt-2'>Contact Us</span>
                </Link>
                <Link to={"/admin/checkout"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-cart-check fs-2'></i><span className='float-end mt-2'>Checkout</span>
                </Link>
                <Link to={"/admin/user"} className="list-group-item bgbackground text-light" arial-current="true" >
                    <i className='bi bi-person fs-2'></i><span className='float-end mt-2'>User</span>
                </Link>
            </div>
        </>
    )
}
