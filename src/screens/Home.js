import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import burgerImg from '../components/Images/chad-montano-MqT0asuoIcU-unsplash.jpg'
import pizzaImg from '../components/Images/davide-cantelli-jpkfc5_d-DI-unsplash.jpg'
import biryaniImg from '../components/Images/shreyak-singh-0j4bisyPo3M-unsplash.jpg'
import defaultImg from '../components/Images/anna-tukhfatullina-food-photographer-stylist-Mzy-OjtCI70-unsplash.jpg'

export default function Home() {
  const [foodCat, setFoodCat] = useState([])
  const [foodItems, setFoodItems] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(() => (
    Boolean(localStorage.getItem("authToken") || localStorage.getItem("token"))
  ))
  const [userName, setUserName] = useState(() => localStorage.getItem("userName"))
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("userEmail"))

  const loadFoodItems = async () => {
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch("http://localhost:5080/api/auth/foodData", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const [items, cats] = await response.json();
      
      if (!Array.isArray(items)) {
        throw new Error("Invalid food data format from backend")
      }

      const getCatName = (cat) => cat?.CategoryName || cat?.categoryName || cat?.category || ""
      const uniqueCats = Array.isArray(cats) 
        ? cats.filter((cat, index, arr) => {
            const name = getCatName(cat)
            return arr.findIndex((c) => getCatName(c) === name) === index
          })
        : []

      setFoodItems(items);
      setFoodCat(uniqueCats);

      if (uniqueCats.length === 0) {
        setError('No food categories returned. Check the backend and database.')
      }

    } catch (error) {
      console.error("Fetch Error:", error);
      setError('Failed to load food data. Make sure the backend is running on http://localhost:5080 and MongoDB is connected.')
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    loadFoodItems()
  }, [])

  useEffect(() => {
    const syncAuth = () => {
      const authed = Boolean(localStorage.getItem("authToken") || localStorage.getItem("token"))
      setIsAuthenticated(authed)
      setUserName(authed ? localStorage.getItem("userName") : null)
      setUserEmail(authed ? localStorage.getItem("userEmail") : null)
    }

    syncAuth()

    const handleStorage = (e) => {
      if (["authToken", "token", "userName", "userEmail"].includes(e.key)) {
        syncAuth()
      }
    }

    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [])

  return (
    <div >
      <div>
        <Navbar />
      </div>

      <div>
        <div id="carouselExampleFade" className="carousel slide carousel-fade " data-bs-ride="carousel">

          <div className="carousel-inner " id='carousel'>
            <div className=" carousel-caption  " style={{ zIndex: "9" }}>
              <div className=" d-flex justify-content-center">  {/* justify-content-center, copy this <form> from navbar for search box */}
                <input className="form-control me-2 w-75 bg-white text-dark" type="search" placeholder="Search in here..." aria-label="Search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
                <button className="btn text-white bg-danger" onClick={() => { setSearch('') }}>X</button>
              </div>
            </div>
            <div className="carousel-item active" >
              <img src="https://static.vecteezy.com/system/resources/thumbnails/001/349/624/small_2x/flaming-burger-combo-on-wood-poster-free-vector.jpg" height="700px" width="100%" className="d-block w-100  " style={{ filter: "brightness(30%)" }} alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSzb46NJOnQCLS0ov-BG9JORZBSkZR7GKSlQ&s" height="700px" width="100%" className="d-block w-100 " style={{ filter: "brightness(30%)" }} alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/barbeque%2C-bbq-design-template-60ba1cd5fbacfd3b126defde91260680_screen.jpg?ts=1668748121" height="700px" width="100%" className="d-block w-100 " style={{ filter: "brightness(30%)" }} alt="..." />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
            <span className="carousel-control/'\
            -next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      <div className='container'> {/* boootstrap is mobile first */}
        {isAuthenticated && (
          <div className="row mt-4">
            <div className="col-12 col-lg-8">
              <div className="card border-0 shadow-sm">
                <div className="card-body d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
                  <div>
                    <div className="fw-bold">User Profile</div>
                    <div className="text-muted">
                      {userName ? userName : "Logged in user"}
                    </div>
                    {userEmail && (
                      <div className="text-muted small">{userEmail}</div>
                    )}
                  </div>
                  <div className="text-muted small">
                    Logged in
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {loading && <div className="mt-3">Loading food items...</div>}
        {!loading && error && <div className="mt-3 text-danger">{error}</div>}
        {!loading && !error && foodCat.length > 0
          ? foodCat.map((data) => {
            return (
              // justify-content-center
              <div className='row mb-3' key={data.id || data._id || data.CategoryName || data.categoryName || data.category}>
                {(() => {
                  const catName = data.CategoryName || data.categoryName || data.category || ""
                  const searchText = search.trim().toLowerCase()
                  const filtered = foodItems.filter((items) => {
                    const itemCat = items.CategoryName || items.categoryName || items.category || ""
                    const itemName = (items.name || "").toLowerCase()
                    const matchesName = itemName.includes(searchText)
                    return itemCat === catName && (searchText === "" || matchesName)
                  })

                  if (filtered.length === 0) return null

                  return (
                    <>
                      <div className='fs-3 m-3'>
                        {catName}
                      </div>
                      <hr id="hr-success" style={{ height: "4px", backgroundImage: "-webkit-linear-gradient(left,rgb(0, 255, 137),rgb(0, 0, 0))" }} />
                      {filtered.map(filterItems => {
                    const buildOptions = (item) => {
                      if (item?.options) return Array.isArray(item.options) ? item.options[0] : item.options
                      if (Array.isArray(item?.sizes)) {
                        const result = {}
                        item.sizes.forEach((s, idx) => {
                          if (!s) return
                          if (typeof s === "object") {
                            if (s.size && s.price != null) {
                              result[s.size] = s.price
                              return
                            }
                            if (s.name && s.price != null) {
                              result[s.name] = s.price
                              return
                            }
                            if (s.label && s.price != null) {
                              result[s.label] = s.price
                              return
                            }
                            if (s.type && s.price != null) {
                              result[s.type] = s.price
                              return
                            }
                            const keys = Object.keys(s)
                            if (keys.length === 1) {
                              const k = keys[0]
                              result[k] = s[k]
                              return
                            }
                            keys.forEach((k) => {
                              const v = s[k]
                              if (typeof v === "number" || (typeof v === "string" && v.trim() !== "")) {
                                result[k] = v
                              }
                            })
                            return
                          }
                          result[`Size ${idx + 1}`] = s
                        })
                        if (Object.keys(result).length > 0) return result
                      }
                      if (item?.price != null) return { Regular: item.price }
                      return {}
                    }

                    // Get image from multiple possible fields
                    const getImageUrl = (item) => {
                      // Try common image field names in order of preference
                      const possibleFields = [
                        item.img,
                        item.image,
                        item.imgUrl,
                        item.imageUrl,
                        item.url,
                        item.photo,
                        item.picture
                      ]
                      
                      // Get the first valid non-empty string
                      let imageUrl = null
                      for (const field of possibleFields) {
                        if (field && typeof field === 'string' && field.trim().length > 0) {
                          // Check if it's a valid URL or path
                          if (field.startsWith('http') || field.startsWith('/') || field.startsWith('images')) {
                            imageUrl = field
                            break
                          }
                        }
                      }
                      
                      // If no valid URL found, return null to trigger fallback
                      return imageUrl
                    }

                    const fallbackImage = (item, category) => {
                      const categoryImage = category?.image || category?.img || category?.imageUrl
                      if (categoryImage && typeof categoryImage === 'string' && categoryImage.trim().length > 0) {
                        return categoryImage
                      }
                      const lookup = (
                        item.name ||
                        item.CategoryName ||
                        item.categoryName ||
                        item.category ||
                        ''
                      ).toLowerCase()

                      if (lookup.includes('burger')) return burgerImg
                      if (lookup.includes('pizza')) return pizzaImg
                      if (lookup.includes('biryani')) return biryaniImg
                      return defaultImg
                    }

                    const imageUrl = getImageUrl(filterItems)
                    const finalImageUrl = imageUrl || fallbackImage(filterItems, data)
                    
                    // Log image resolution for each item (limit to first 3 items per category)
                      return (
                        <div key={filterItems._id || filterItems.id} className='col-12 col-md-6 col-lg-3'>
                          <Card
                            foodName={filterItems.name}
                            item={filterItems}
                            options={buildOptions(filterItems)}
                            ImgSrc={finalImageUrl}
                          ></Card>
                        </div>
                      )
                    })}
                    </>
                  )
                })()}
              </div>
            )
          })
          : null}
      </div>
      <Footer />
    </div>









  )
}
