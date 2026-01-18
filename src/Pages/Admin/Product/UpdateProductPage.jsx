import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import Form from '../../../Components/Admin/Validators/Form'
import imageValidtion from '../../../Components/Admin/Validators/imageValidtion'
import { useDispatch, useSelector } from 'react-redux'
import { GetProduct, UpdateProduct } from '../../../Redux/ActionCreators/Product'
import { CreateProduct } from '../../../Redux/ActionCreators/Product'
import { GetMainCategory } from '../../../Redux/ActionCreators/MainCategory'
import { GetBrand } from '../../../Redux/ActionCreators/Brand'
import { GetSubCategory } from '../../../Redux/ActionCreators/SubCategory'
let color = ['Red', 'Blue', 'Yellow', 'White', 'Pink', 'Navy', 'Orange', 'Purple', 'Gray', 'Black', 'Brown', 'Magenta'];
let size = ['XXXL', 'XXL', 'XL', 'L', 'M', 'S', '24', '26', '28', '30', '32', '34', '36', '38', '40', '42', '48', 'N/A'];
var rte;
export default function UpdateProductPage() {
    let [data, setdata] = useState({
        name: '',
        maincategory: "",
        subcategory: '',
        brand: '',
        color: [],
        size: [],
        basePrice: 0,
        discount: 0,
        finalPrice: 0,
        stock: true,
        stockQuantity: 0,
        pic: [],
        status: true
    })

    let [flag, setFlag] = useState(false)
    let { id } = useParams()
    let divref = useRef(null)
    let MainCategoryStateData = useSelector(state => state.MainCategoryStateData)
    let BrandStateData = useSelector(state => state.BrandStateData)
    let SubCategoryStateData = useSelector(state => state.SubCategoryStateData)
    let ProductStateData = useSelector(state => state.ProductStateData)

    

    let dispatch = useDispatch()
    let [errorMessage, setError] = useState({
        name: '',
        size: '',
        color: '',
        basePrice: '',
        discount: '',
        stockQuantity: '',
        pic: ''
    })
    
    let navigate = useNavigate()
    let [show, setShow] = useState(false)
    function getdata(e) {
        let name = e.target.name;
        let value = name == 'pic' ? data.pic.concat(Array.from(e.target.files).map(x => "product/" + x.name)) : e.target.value
        //   let value = name == 'pic' ? e.target.files: e.target.value
        setdata({ ...data, [name]: (name == "status" || name == 'stock') ? (value === '1' ? true : false) : value })
        setError({ ...errorMessage, [name]: name == "pic" ? imageValidtion(e) : Form(e) })
    }
    //
    function postdata(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x != "")
        if (error) {
            setShow(true)
        }
        else {
            let bp = parseInt(data.basePrice)
            let d = parseInt(data.discount)
            let stockQuantity = parseInt(data.stockQuantity)
            let fp = parseInt(bp - bp * d / 100)
            dispatch(UpdateProduct({
                ...data,
                'maincategory': data.maincategory ? data.maincategory : MainCategoryStateData[0].name,
                'subcategory': data.subcategory ? data.subcategory : SubCategoryStateData[0].name,
                'brand': data.brand ? data.brand : BrandStateData[0].name,
                'basePrice': bp,
                'discount': d,
                'finalPrice': fp,
                'stockQuantity': stockQuantity,
                'description': rte.getHTMLCode()
            }))
            // let formData = new FormData()
            // formData.append("name", data.name)
            // formData.append("maincategory", data.maincategory)
            // formData.append("subcategory", data.subcategory)
            // formData.append("brand", data.brand)
            // formData.append("color", data.color)
            // formData.append("size", data.size)
            // formData.append("basePrice", data.basePrice)
            // formData.append("discount", data.discount)
            // formData.append("finalPrice", data.finalPrice)
            // formData.append("stock", data.stock)
            // formData.append("stockQuantity", data.stockQuantity)
            // formData.append("status", data.status)
            // formData.append("pic", data.pic)
            // dispatch(CreateProduct(formData))
            navigate("/admin/product")
        }
    }
    function populatedata() {
        dispatch(GetProduct(ProductStateData))
        rte = new window.RichTextEditor(divref.current)
        if (ProductStateData.length) {
            let item = ProductStateData.find(i => i.id === id)
            if (item) {
                setdata({ ...data, ...item })
                rte.setHTMLCode(item.description)
            }
            else {
                navigate("/admin/product")
            }
        }
    }
    function getcheckbox(filed, value) {
        let arr = filed === "color" ? data.color : data.size;
        if (arr.includes(value)) {
            arr = arr.filter(i => i !== value)
        }
        else {
            arr.push(value)
        }
        setError({ ...errorMessage, [filed]: arr.length == 0 ? `please selectat least one ${filed}` : "" })
        setdata({ ...data, [filed]: arr })
    }
    useEffect(() => {
        populatedata()
    }, [ProductStateData.length])

    useEffect(() => {
        dispatch(GetMainCategory())
    }, [MainCategoryStateData.length])
    useEffect(() => {
        dispatch(GetSubCategory())
    }, [SubCategoryStateData.length])
    useEffect(() => {
        dispatch(GetBrand())
    }, [BrandStateData.length])
    return (
        <>
            <div className="container-fluid my-3">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bgbackground text-light p-3 text-center'> Update Product<NavLink to={'/admin/product'}><i className='bi bi-arrow-left float-start text-light fs-1'></i></NavLink></h5>
                        <form onSubmit={postdata}>
                            <div className="row mt-3">
                                <div className="col-12 mb-2">
                                    <label >Name*</label>
                                    <input type="text" name="name" onChange={getdata} placeholder='Enter ProductName' className={`form-control ${show && errorMessage.name ? "border-danger" : 'myborder'}`} value={data.name} />
                                    {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                                </div>
                                <div className='col-lg-3  col-sm-6 mt-3'>
                                    <label>MainCategory*</label>
                                    <select name="maincategory" value={data.maincategory} onChange={getdata} className='form-select border-dark'>
                                        {
                                            MainCategoryStateData.filter(s => s.status).map(item => {
                                                return <option key={item.id} value={item.maincategory} >{item.name}</option>
                                                // return <option key={item.id} value={item.id}>{item.name}</option>
                                            })
                                        }
                                    </select>
                                </div>
                                <div className='col-lg-3  col-sm-6 mt-3'>
                                    <label>SubCategory*</label>
                                    <select name="subcategory" value={data.subcategory} onChange={getdata} className='form-select border-dark'>
                                        {
                                            SubCategoryStateData.filter(s => s.status).map(item => {
                                                return <option key={item.id} value={item.subcategory} >{item.name}</option>
                                                // return <option key={item.id} value={item.id}>{item.name}</option>
                                            })
                                        }
                                    </select>
                                </div>
                                <div className='col-lg-3 col-sm-6 mt-3'>
                                    <label>Brand*</label>
                                    <select name="brand" value={data.brand} onChange={getdata} className='form-select border-dark'>
                                        {
                                            BrandStateData.filter(s => s.status).map(item => {
                                                return <option key={item.id} value={item.brand} >{item.name}</option>
                                                // return <option key={item.id} value={item.id}>{item.name}</option>
                                            })
                                        }
                                    </select>
                                </div>
                                <div className="col-12 mt-3 ">
                                    <label>Color*</label>
                                    <div className="border border-dark rounded row">
                                        {
                                            color.map((item, index) => {
                                                return <div key={index} className='col-lg-2 col-md-3 col-sm-4 col-6  '>
                                                    <input type="checkbox" onChange={() => getcheckbox('color', item)} checked={data.color.includes(item)} name={item} id={item} />
                                                    <label htmlFor={item} className='ms-3'>{item}</label>
                                                </div>

                                            })
                                        }
                                    </div>
                                    {show && errorMessage.color ? <p className='text-danger'>{errorMessage.color}</p> : null}
                                </div>
                                <div className="col-12 mt-3 ">
                                    <label>Size*</label>
                                    <div className="border border-dark rounded row">
                                        {
                                            size.map((item, index) => {

                                                return <div key={index} className='col-lg-2 col-md-3 col-sm-4 col-6  '>
                                                    <input type="checkbox" onChange={() => getcheckbox('size', item)} checked={data.size.includes(item)} name={item} id={item} />
                                                    <label htmlFor={item} className='ms-3'>{item}</label>

                                                </div>
                                            })
                                        }
                                    </div>
                                    {show && errorMessage.size ? <p className='text-danger'>{errorMessage.size}</p> : null}
                                </div>
                                <div className="col-12 mt-3">
                                    <label>Description*</label>
                                    <div type="text" name='description' ref={divref} className='form-control border-dark mb-3' placeholder='Enter your Description........' ></div>
                                </div>

                                <div className="col-lg-3 col-sm-6 mt-3">
                                    <label >Stock*</label>
                                    <select name="stock" value={data.stock ? "1" : "0"} onChange={getdata} className='form-select myborder'>
                                        <option value="1">In Stock</option>
                                        <option value="0">Out Of Stock</option>
                                    </select>

                                </div>
                                <div className="col-lg-6 mt-3">
                                    <label >BasePrice*</label>
                                    <input type="Number" name="basePrice" onChange={getdata} placeholder='Enter BasePrice' className={`form-control ${show && errorMessage.basePrice ? "border-danger" : 'myborder'}`} value={data.basePrice} />
                                    {show && errorMessage.basePrice ? <p className='text-danger'>{errorMessage.basePrice}</p> : null}
                                </div>
                                <div className="col-lg-6 mt-3">
                                    <label >Discount*</label>
                                    <input type="Number" name="discount" onChange={getdata} placeholder='Enter Discount' className={`form-control ${show && errorMessage.discount ? "border-danger" : 'myborder'}`} value={data.discount} />
                                    {show && errorMessage.discount ? <p className='text-danger'>{errorMessage.discount}</p> : null}
                                </div>
                                <div className="col-lg-6 mt-3">
                                    <label>Stock Quantity*</label>
                                    <input
                                        type="number"
                                        name="stockQuantity"
                                        onChange={getdata}
                                        className={`form-control ${show && errorMessage.stockQuantity ? "border-danger" : ""}`}
                                        value={data.stockQuantity}
                                    />
                                </div>

                                <div className="col-md-6 mt-3">
                                    <label >Status*</label>
                                    <select name="status" onChange={getdata} className='form-select myborder p-4'>
                                        <option value="1">Yes</option>
                                        <option value="0">No</option>
                                    </select>

                                </div>
                                <div className="col-md-6 mt-3">
                                    <label >Pic*</label>
                                    <input type="file" multiple name="pic" onChange={getdata} className={`form-control ${show && errorMessage.name ? "border-danger" : 'myborder'}`} />
                                    <ul >
                                        {show && errorMessage.pic ? errorMessage.pic.split("|").map((item, index) => {
                                            return <li className='text-danger' style={{ listStyleType: "circle" }} key={index}>{item}</li>
                                        }) : null}
                                    </ul>

                                </div>
                                <div className="col-md-6 mt-3">
                                    <label>Old pics (Click On Image To Remove)</label>
                                    <div>
                                        {data.pic.map((item, index) => {
                                            return <img onClick={() => {
                                                data.pic.splice(index, 1)
                                                setFlag(!flag)
                                            }} key={index} src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item}`} height={90} width={100} className='m-2' />
                                        })
                                        }
                                    </div>
                                </div>
                                <div className="col-12 mb-2 mt-3">
                                    <button type='submit' className='btn btn-primary p-3 w-100 bgbackground'>Update</button>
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
