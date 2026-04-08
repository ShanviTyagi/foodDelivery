const sampleItems = [
  {
    _id: "sample-veg-burger",
    name: "Veg Burger",
    CategoryName: "Burger",
    description: "Plant-based patty with crisp lettuce and vegan sauce",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnZ2llJTIwYnVyZ2VyfGVufDB8fDB8fHww",
    sizes: [
      { type: "half", price: 65 },
      { type: "full", price: 129 }
    ],
    price: 129,
    rating: 4.2
  },
  {
    _id: "sample-chicken-burger",
    name: "Chicken Burger",
    CategoryName: "Burger",
    description: "Grilled chicken patty with cheese and tangy mayo",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpY2tlbiUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D",
    sizes: [
      { type: "half", price: 79 },
      { type: "full", price: 149 }
    ],
    price: 149,
    rating: 4.3
  },
  {
    _id: "sample-cheese-pizza",
    name: "Cheese Pizza",
    CategoryName: "Pizza",
    description: "Stone-baked base covered with mozzarella and herbs",
    image: "https://images.unsplash.com/photo-1599599810694-b308ca884ad1?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlZXNlJTIwcGl6emF8ZW58MHx8MHx8fDA%3D",
    sizes: [
      { type: "half", price: 145 },
      { type: "full", price: 289 }
    ],
    price: 289,
    rating: 4.5
  },
  {
    _id: "sample-paneer-pizza",
    name: "Paneer Tikka Pizza",
    CategoryName: "Pizza",
    description: "Smoky paneer tikka with onions and capsicum",
    image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGl6emF8ZW58MHx8MHx8fDA%3D",
    sizes: [
      { type: "half", price: 159 },
      { type: "full", price: 319 }
    ],
    price: 319,
    rating: 4.4
  },
  {
    _id: "sample-paneer-biryani",
    name: "Paneer Biryani",
    CategoryName: "Biryani",
    description: "Fragrant basmati rice layered with spicy paneer cubes",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Bnx8cGFuZWVyJTIwYmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D",
    sizes: [
      { type: "half", price: 110 },
      { type: "full", price: 219 }
    ],
    price: 219,
    rating: 4.5
  },
  {
    _id: "sample-chicken-biryani",
    name: "Chicken Biryani",
    CategoryName: "Biryani",
    description: "Hyderabadi-style biryani with tender chicken",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpY2tlbiUyMGJpcnlhbml8ZW58MHx8MHx8fDA%3D",
    sizes: [
      { type: "half", price: 139 },
      { type: "full", price: 269 }
    ],
    price: 269,
    rating: 4.6
  },
  {
    _id: "sample-white-sauce-pasta",
    name: "White Sauce Pasta",
    CategoryName: "Pasta",
    description: "Creamy garlic parmesan sauce with veggies",
    image: "https://images.unsplash.com/photo-1528712306091-ed0763094c98?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFzdGF8ZW58MHx8MHx8fDA%3D",
    sizes: [
      { type: "regular", price: 169 }
    ],
    price: 169,
    rating: 4.1
  },
  {
    _id: "sample-veg-momos",
    name: "Veg Momos",
    CategoryName: "Momos",
    description: "Steamed dumplings with spicy chutney",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVtcGxpbmdzfGVufDB8fDB8fHww",
    sizes: [
      { type: "plate", price: 89 }
    ],
    price: 89,
    rating: 4.0
  },
  {
    _id: "sample-choco-brownie",
    name: "Choco Brownie",
    CategoryName: "Dessert",
    description: "Warm chocolate brownie served with syrup",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnJvd25pZXxlbnwwfHwwfHx8MA%3D%3D",
    sizes: [
      { type: "regular", price: 119 }
    ],
    price: 119,
    rating: 4.4
  }
];

const sampleCategories = [
  {
    _id: "cat-burger",
    categoryName: "Burger",
    image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
  },
  {
    _id: "cat-pizza",
    categoryName: "Pizza",
    image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
  },
  {
    _id: "cat-biryani",
    categoryName: "Biryani",
    image: "https://images.pexels.com/photos/247466/pexels-photo-247466.jpeg"
  },
  {
    _id: "cat-pasta",
    categoryName: "Pasta",
    image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg"
  },
  {
    _id: "cat-momos",
    categoryName: "Momos",
    image: "https://images.pexels.com/photos/6646363/pexels-photo-6646363.jpeg"
  },
  {
    _id: "cat-dessert",
    categoryName: "Dessert",
    image: "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg"
  }
];

module.exports = {
  items: sampleItems,
  categories: sampleCategories
};
