
import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatchCart, useCart } from './ContextReducer'
// import { Dropdown, DropdownButton } from 'react-bootstrap';
export default function Card(props) {
  let data = useCart();

  let navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [size, setSize] = useState("")
  // const [btnEnable, setBtnEnable] = useState(false);
  // let totval = 0
  // let price = Object.values(options).map((value) => {
  //   return parseInt(value, 10);
  // });
  let foodItem = props.item ?? {};
  const dispatch = useDispatchCart();

  const handleClick = () => {
    const token = localStorage.getItem("authToken") || localStorage.getItem("token");
    if (!token) {
      navigate("/login")
    }
  }
  const handleQty = (e) => {
    setQty(e.target.value);
  }
  const handleSize = (e) => {
    setSize(e.target.value);
  }
  const resolveImgSrc = (value) => {
    if (!value) return "/images/placeholder.svg";
    if (Array.isArray(value)) {
      value = value.find(v => v && typeof v === 'string' && v.trim().length > 0) || value[0];
    }
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return "/images/placeholder.svg";
    }
    if (typeof value === 'string' && (value.startsWith("http://") || value.startsWith("https://") || value.startsWith("data:") || value.startsWith("/"))) {
      return value;
    }
    if (typeof value === 'string' && value.startsWith("images/")) {
      return `/${value}`;
    }
    if (typeof value === 'string') {
      return `/images/${value}`;
    }
    return "/images/placeholder.svg";
  };
  const imgSrc = resolveImgSrc(props.ImgSrc);
  const handleAddToCart = async () => {
    if (!foodItem._id) return;
    let food = []
    for (const item of data) {
      if (item.id === foodItem._id) {
        food = item;

        break;
      }
    }
    if (food.length !== 0) {
      if (food.size === size) {
        await dispatch({ type: "UPDATE", id: foodItem._id, price: finalPrice, qty: qty })
        return
      }
      else if (food.size !== size) {
        await dispatch({ type: "ADD", id: foodItem._id, name: foodItem.name, price: finalPrice, qty: qty, size: size, img: imgSrc })
        return
      }
      return
    }

    await dispatch({ type: "ADD", id: foodItem._id, name: foodItem.name, price: finalPrice, qty: qty, size: size, img: imgSrc })


    // setBtnEnable(true)

  }

  const normalizePrice = (value) => {
    if (value == null) return 0;
    if (typeof value === "number") return Number.isFinite(value) ? value : 0;
    if (typeof value === "string") {
      const cleaned = value.replace(/[^0-9.]/g, "");
      if (cleaned === "") return 0;
      const parsed = Number(cleaned);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    if (typeof value === "object" && value.price != null) {
      return normalizePrice(value.price);
    }
    return 0;
  };
  
  // Get sizes from the sizes array
  const sizeOptions = useMemo(() => {
    return (foodItem.sizes && Array.isArray(foodItem.sizes)) ? foodItem.sizes : [];
  }, [foodItem.sizes]);
  
  // Calculate price based on selected size
  let basePrice = 0;
  if (size && sizeOptions.length > 0) {
    // Find the price for the selected size
    const selectedSizeObj = sizeOptions.find(s => s.type === size);
    basePrice = selectedSizeObj ? normalizePrice(selectedSizeObj.price) : normalizePrice(foodItem.price);
  } else if (sizeOptions.length > 0) {
    // Default to first size
    basePrice = normalizePrice(sizeOptions[0].price);
  } else {
    // No sizes, use main price
    basePrice = normalizePrice(foodItem.price);
  }
  
  let finalPrice = qty * basePrice;   //This is where Price is changing

  // Set default size on mount
  useEffect(() => {
    if (sizeOptions.length > 0 && !size) {
      setSize(sizeOptions[0].type);
    }
  }, [sizeOptions, size]);

  return (
    <div>

      <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
        <img src={imgSrc} className="card-img-top" alt={props.foodName || "Food item"} style={{ height: "120px", objectFit: "fill" }} />
        <div className="card-body">
          <h5 className="card-title">{props.foodName}</h5>
          {/* <p className="card-text">This is some random text. This is description.</p> */}
          <div className='container w-100 p-0' style={{ height: "38px" }}>
            <select className="m-2 h-100 w-20 bg-success text-black rounded" style={{ select: "#FF0000" }} onClick={handleClick} onChange={handleQty}>
              {Array.from(Array(6), (e, i) => {
                return (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>)
              })}
            </select>
            {sizeOptions.length > 0 && (
              <select className="m-2 h-100 w-20 bg-success text-black rounded" style={{ select: "#FF0000" }} onClick={handleClick} onChange={handleSize} value={size}>
                {sizeOptions.map((sizeObj) => {
                  return <option key={sizeObj.type} value={sizeObj.type}>{sizeObj.type}</option>
                })}
              </select>
            )}
            <div className=' d-inline ms-2 h-100 w-20 fs-5' >
              ₹{finalPrice}/-
            </div>
          </div>
          <hr></hr>
          <button className={`btn btn-success justify-center ms-2 `} onClick={handleAddToCart}>Add to Cart</button>
          {/* <button className={`btn btn-danger justify-center ms-2 ${btnEnable ? "" : "disabled"}`} onClick={handleRemoveCart}>Remove</button> */}
        </div>
      </div>
    </div>
  )
}
//



