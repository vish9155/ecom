import React, { useEffect, useState } from 'react'
import Breadcum from '../Components/Breadcum'
import { GetMainCategory } from '../Redux/ActionCreators/MainCategory';
import { GetSubCategory } from '../Redux/ActionCreators/SubCategory';
import { GetBrand } from '../Redux/ActionCreators/Brand';
import { GetProduct } from '../Redux/ActionCreators/Product';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

export default function ShopPage() {

    let colors = ['Red', 'Blue', 'Yellow', 'White', 'Pink', 'Navy', 'Orange', 'Purple', 'Gray', 'Black', 'Brown', 'Magenta'];
    let sizes = ['XXXL', 'XXL', 'XL', 'L', 'M', 'S', '24', '26', '28', '30', '32', '34', '36', '38', '40', '42', '48', 'N/A'];
    let [data, setdata] = useState([])
    let [sort, setSort] = useState("1")
    let [flag, setflag] = useState(false)
    let [selected, setSeleceted] = useState({
        mc: [],
        sc: [],
        br: [],
        color: [],
        size: []
    })
    let [searchParams] = useSearchParams()
    let [filteroption, setFilterOption] = useState(false)
    let [min, setMin] = useState(0)
    let [max, setMax] = useState(1000000)
    let navigate = useNavigate()
    let MainCategoryStateData = useSelector(state => state.MainCategoryStateData)
    let SubCategoryStateData = useSelector(state => state.SubCategoryStateData)
    let BrandStateData = useSelector(state => state.BrandStateData)
    let ProductStateData = useSelector(state => state.ProductStateData)
    let dispatch = useDispatch();
    useEffect(() => {
        (() => {
            dispatch(GetMainCategory())
        })()
    }, [MainCategoryStateData.length])
    useEffect(() => {
        (() => {
            dispatch(GetSubCategory())
        })()
    }, [SubCategoryStateData.length])
    useEffect(() => {
        (() => {
            dispatch(GetBrand())
        })()
    }, [BrandStateData.length])
    useEffect(() => {
        (() => {
            dispatch(GetProduct())
            if (ProductStateData.length) {
                if (searchParams.get('search')) {
                    searchProductFilter(searchParams.get('search'))
                }
                else {
                    let selected = {
                        mc: searchParams.get("mc") ? [searchParams.get('mc')] : [],
                        sc: searchParams.get("sc") ? [searchParams.get('sc')] : [],
                        br: searchParams.get("br") ? [searchParams.get('br')] : [],
                        size: [],
                        color: []
                    }
                    setSeleceted({ ...selected })
                    filterProduct(selected)
                }
                //  setdata(ProductStateData.filter(x => x.status))
            }
        })()
    }, [ProductStateData.length, searchParams])
    function toggleCheckboxes(field, value) {
        let arr = selected[field]
        if (arr.includes(value)) {
            arr = arr.filter((item) => item != value)
        }
        else {
            arr.push(value)
        }
        setSeleceted({ ...selected, [field]: arr })
        filterProduct({ ...selected, [field]: arr })
    }
    function checkIntersection(arr1, arr2) {
        if (!Array.isArray(arr2)) return false

        return arr1.some(item => arr2.includes(item))
    }
    // function checkIntersection(arr1, arr2) {
    //     let set1 = new Set(arr1)
    //     let set2 = new Set(arr2)
    //     return (set1.intersection(set2)).size == 0 ? false : true
    // }
    function filterProduct(selected) {
        let data = ProductStateData?.filter(x => x.status &&
            (selected?.mc?.length === 0 || selected?.mc?.includes(x.maincategory)) &&
            (selected?.sc?.length === 0 || selected?.sc?.includes(x.subcategory)) &&
            (selected?.br?.length === 0 || selected?.br?.includes(x.brand)) &&
            (selected?.color?.length === 0 || checkIntersection(selected.color, x.color)) &&
            (selected?.size?.length === 0 || checkIntersection(selected.size, x.size)))
        if (min !== -1 && max !== -1) {
            data = data.filter(x => x.finalPrice >= min && x.finalPrice <= max)
            setflag(!flag)
        }
        sortProduct(data, sort)
    }
    function sortProduct(data, option) {
        setSort(option)
        if (option == '1') {
            setdata(data.sort((x, y) => y.id.localeCompare(x.id)))
        }
        else if (option == '2') {
            setdata(data.sort((y, x) => x.finalPrice - y.finalPrice))
        }
        else if (option == '3') {
            setdata(data.sort((x, y) => y.finalPrice - x.finalPrice))
        }
        setflag(!flag)
    }
    useEffect(() => {
        filterProduct(selected)
    }, [min, max])

    function searchProductFilter(search) {
        let ch = search.toLocaleLowerCase()
        let data = ProductStateData.filter(x => x.status &&
            (x.name?.toLocaleLowerCase().includes(ch)) ||
            (x.maincategory?.toLocaleLowerCase() === ch) ||
            (x.subcategory?.toLocaleLowerCase() === ch) ||
            (x.brand?.toLocaleLowerCase() === ch) ||
            (x.description?.toLocaleLowerCase().includes(ch))
        )
        sortProduct(data, sort)
    }

    return (
        <>
            <Breadcum title={"Shop"} />
            <button className='d-block d-md-none ms-5 btn btn-primary text-light f-1 p-3 bgbackground' onClick={() => setFilterOption(!filteroption)}>Apply Filter</button>
            <section className="product product-sidebar footer-padding">
                <div className="container">
                    <div className="row g-5">
                        <div className={`${filteroption ? 'd-block' : 'd-none'} d-md-block col-md-3`}>
                            <div className="sidebar" data-aos="fade-right">
                                <div className="sidebar-section">
                                    <div className="sidebar-wrapper">
                                        <h5 className="wrapper-heading">Product Categories</h5>
                                        <div className="sidebar-item">
                                            <ul className="sidebar-list">
                                                {
                                                    MainCategoryStateData?.filter(x => x.status)?.map((item) => (
                                                        <li key={item.id}>
                                                            <input type="checkbox" id={`${item.name}`} onChange={() => toggleCheckboxes("mc", item.name)} checked={selected.mc.includes(item.name)} name={`${item.name}`} />
                                                            <label htmlFor={`${item.name}`}>{item.name}</label>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="price-range-box border rounded-3 p-3 bg-light">

                                        {/* Min Price */}
                                        <div className="mb-3">
                                            <div className="d-flex justify-content-between mb-1">
                                                <small className="fw-semibold text-muted">Min Price</small>
                                                <span className="badge bg-dark fs-6">&#8377;{min}</span>
                                            </div>

                                            <input
                                                type="range"
                                                className="form-range"
                                                min="0"
                                                name='min'
                                                max={"100000"}
                                                step="100"
                                                value={min}
                                                onChange={(e) => setMin(Number(e.target.value))}
                                            />
                                        </div>

                                        {/* Max Price */}
                                        <div>
                                            <div className="d-flex justify-content-between mb-1">
                                                <small className="fw-bold text-muted">Max Price</small>
                                                <span className="badge bg-dark fs-6">&#8377;{max}</span>
                                            </div>

                                            <input
                                                type="range"
                                                className="form-range"
                                                min={"0"}
                                                max="100000"
                                                step="100"
                                                name='max'
                                                value={max}
                                                onChange={(e) => setMax(Number(e.target.value))}
                                            />
                                        </div>

                                        {/* Display */}
                                        <div className="text-center mt-3 fw-bold fs-4">
                                            &#8377;{min} — &#8377;{max}
                                        </div>

                                    </div>

                                    <hr />
                                    <div className="sidebar-wrapper">
                                        <h5 className="wrapper-heading">SubCategory</h5>
                                        <div className="sidebar-item">
                                            <ul className="sidebar-list">
                                                {
                                                    SubCategoryStateData?.filter(x => x.status)?.map((item) => (
                                                        <li key={item.id}>
                                                            <input type="checkbox" id={`${item.name}`} onChange={() => toggleCheckboxes("sc", item.name)} checked={selected.sc.includes(item.name)} name={`${item.name}`} />
                                                            <label htmlFor={`${item.name}`}>{item.name}</label>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="sidebar-wrapper">
                                        <h5 className="wrapper-heading">Brand's</h5>
                                        <div className="sidebar-item">
                                            <ul className="sidebar-list">
                                                {
                                                    BrandStateData?.filter(x => x.status)?.map((item) => (
                                                        <li key={item.id}>
                                                            <input type="checkbox" id={`${item.name}`} onChange={() => toggleCheckboxes("br", item.name)} checked={selected.br.includes(item.name)} name={`${item.name}`} />
                                                            <label htmlFor={`${item.name}`}>{item.name}</label>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="sidebar-wrapper">
                                        <h5 className="wrapper-heading">Color</h5>
                                        <div className="sidebar-item">
                                            <ul className="sidebar-list">
                                                {
                                                    colors?.map((item, index) => (
                                                        <li key={index}>
                                                            <input type="checkbox" id={`${item}`} onChange={() => toggleCheckboxes("color", item)} checked={selected.color.includes(item)} name={`${item}`} />
                                                            <label htmlFor={`${item}`}>{item}</label>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="sidebar-wrapper">
                                        <h5 className="wrapper-heading">Size</h5>
                                        <div className="sidebar-item">
                                            <ul className="sidebar-list">
                                                {
                                                    sizes?.map((item, index) => (
                                                        <li key={index}>
                                                            <input type="checkbox" id={`${item}`} onChange={() => toggleCheckboxes("size", item)} checked={selected.size.includes(item)} name={`${item}`} />
                                                            <label htmlFor={`${item}`}>{item}</label>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="sidebar-shop-section">
                                    <span className="wrapper-subtitle">TRENDY</span>
                                    <h5 className="wrapper-heading">Best wireless Shoes</h5>
                                    <a href="seller-sidebar.html" className="shop-btn deal-btn">Shop Now </a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9">
                            <div className="product-sidebar-section" data-aos="fade-up">
                                <div className="row g-5">
                                    <div className="col-lg-12">
                                        <div className="product-sorting-section">
                                            <div className="result">
                                                <p>Showing <span>1–{data.length} of {data.length} results</span></p>
                                            </div>
                                            <div className="product-sorting">
                                                <span className="product-sort">Sort by:</span>
                                                <div className="product-list">
                                                    <select onChange={(e) => sortProduct(data, e.target.value)} className='default' name="sort" id="">
                                                        <option value="1">Latest</option>
                                                        <option value="2">Price_Low_High</option>
                                                        <option value="3">Price_High_Low</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {
                                        data?.filter(x => x.status)?.map((item) => (
                                            <div className="col-lg-4 col-sm-6">
                                                <div className="product-wrapper" data-aos="fade-right" data-aos-duration="100">
                                                    <div className="product-img">
                                                        <img src={`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}${item.pic[0]}`} style={{ height: "300px" }}
                                                            alt="product-img" />
                                                        <div className="product-cart-items">
                                                            <Link to={`/shop?br=${item.brand}`} className="cart cart-item">
                                                                <span className='bg-light bgbackground text-dark p-4 fs-3 rounded-pill'>
                                                                    {item.brand}
                                                                </span>
                                                            </Link>

                                                        </div>
                                                        <div className="product-info">
                                                            <div className="ratings" style={{ position: "absolute", right: 30, bottom: -30 }}>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                                <i className='bi bi-star-fill text-warning'></i>
                                                            </div>
                                                            <div className="product-description">
                                                                <span className=" text-muted">{item.discount}%off
                                                                </span>

                                                                <h6 className="product-details fs-3" onClick={() => navigate(`/product/${item.id}`)}>{item.name}
                                                                </h6>
                                                                <div className="price">
                                                                    <span className="price-cut">&#8377;{item.basePrice}</span>
                                                                    <span className="new-price">&#8377;{item.finalPrice}</span>
                                                                    <span className="new-price">{item.status ? "In Stock" : "Out Of Stock"}</span>

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="product-cart-btn">
                                                        <button onClick={() => navigate(`/product/${item.id}`)} className="product-btn">Add To Cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    }

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
