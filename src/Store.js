import { configureStore, createSlice } from "@reduxjs/toolkit";

// ✅ Product Slice
const ProductSlice = createSlice({
  name: "products",
  initialState: {
    vegItems: [
      {
        id: 1,
        name: "Paneer Butter Masala",
        category: "Main Course",
        price: 180,
        isAvailable: true,
        description: "Rich creamy curry with paneer cubes cooked in buttery tomato gravy.",
        imageurl: "/Images/panner.jpg"
      },
      {
        id: 2,
        name: "Veg Biryani",
        category: "Rice",
        price: 150,
        isAvailable: true,
        description: "Aromatic basmati rice cooked with vegetables and spices.",
        imageurl: "/Images/vegb.jpg"
      },
      {
        id: 3,
        name: "Aloo Paratha",
        category: "Bread",
        price: 50,
        isAvailable: true,
        description: "Stuffed flatbread with spiced mashed potatoes.",
        imageurl: "/Images/aloo.jpg"
      },
      {
        id: 4,
        name: "Mushroom Curry",
        category: "Main Course",
        price: 170,
        isAvailable: false,
        description: "Delicious curry with fresh mushrooms in a spicy gravy.",
        imageurl: "/Images/Mushroom.jpg"
      },
      {
        id: 5,
        name: "Mixed Veg Curry",
        category: "Main Course",
        price: 160,
        isAvailable: true,
        description: "Wholesome curry with seasonal vegetables and spices.",
        imageurl: "/Images/mixveg.jpg"
      },
      {
        id: 6,
        name: "Palak Paneer",
        category: "Main Course",
        price: 190,
        isAvailable: true,
        description: "Paneer cubes cooked in spinach puree with mild spices.",
        imageurl: "/Images/palak.jpg"
      },
      {
        id: 7,
        name: "Veg Manchurian",
        category: "Starters",
        price: 140,
        isAvailable: true,
        description: "Crispy vegetable balls tossed in spicy sauce.",
        imageurl: "/Images/manchurian.jpg"
      },
      {
        id: 8,
        name: "Dal Makhani",
        category: "Main Course",
        price: 130,
        isAvailable: true,
        description: "Black lentils slow-cooked with butter and cream.",
        imageurl: "/Images/dal.jpg"
      },
      {
        id: 9,
        name: "Gobi 65",
        category: "Starters",
        price: 120,
        isAvailable: true,
        description: "Crispy fried cauliflower coated in spices.",
        imageurl: "/Images/gobi.jpg"
      },
      {
        id: 10,
        name: "Paneer Tikka",
        category: "Starters",
        price: 200,
        isAvailable: true,
        description: "Marinated paneer cubes grilled with vegetables.",
        imageurl: "/Images/paneertikka.jpg"
      }
    ],

    nonVegItems: [
      {
        id: 1,
        name: "Chicken Biryani",
        category: "Rice",
        price: 220,
        description: "Basmati rice cooked with marinated chicken.",
        Imageurl: "/Images/chickenb.jpeg",
        isAvailable: true
      },
      {
        id: 2,
        name: "Butter Chicken",
        category: "Main Course",
        price: 250,
        description: "Tender chicken pieces in creamy tomato gravy.",
        Imageurl: "/Images/butterc.jpg",
        isAvailable: true
      },
      {
        id: 3,
        name: "Chicken Tandoori",
        category: "Starters",
        price: 180,
        description: "Spicy marinated chicken grilled in a tandoor.",
        Imageurl: "/Images/tandoori.jpg",
        isAvailable: true
      },
      {
        id: 4,
        name: "Mutton Rogan Josh",
        category: "Main Course",
        price: 300,
        description: "Kashmiri mutton curry with aromatic spices.",
        Imageurl: "/Images/Mutton.jpg",
        isAvailable: true
      },
      {
        id: 5,
        name: "Fish Curry",
        category: "Main Course",
        price: 200,
        description: "Tangy spicy fish curry with coconut.",
        Imageurl: "/Images/fish.jpg",
        isAvailable: true
      },
      {
        id: 6,
        name: "Prawn Masala",
        category: "Seafood",
        price: 350,
        description: "Juicy prawns cooked with spicy masala.",
        Imageurl: "/Images/prawn.jpg",
        isAvailable: true
      },
      {
        id: 7,
        name: "Chicken Lollipop",
        category: "Starters",
        price: 150,
        description: "Crispy fried chicken wings with spices.",
        Imageurl: "/Images/lollipop.jpg",
        isAvailable: true
      },
      {
        id: 8,
        name: "Grilled Fish",
        category: "Starters",
        price: 280,
        description: "Grilled fish fillet marinated with herbs.",
        Imageurl: "/Images/grilledfish.jpg",
        isAvailable: true
      },
      {
        id: 9,
        name: "Egg Curry",
        category: "Main Course",
        price: 100,
        description: "Boiled eggs cooked in spicy curry sauce.",
        Imageurl: "/Images/egg.jpg",
        isAvailable: true
      },
      {
        id: 10,
        name: "Chicken Shawarma",
        category: "Snacks",
        price: 120,
        description: "Juicy chicken rolled in pita bread.",
        Imageurl: "/Images/shawarma.jpg",
        isAvailable: true
      }
    ],

    milkItems: [
      {
        id: 1,
        name: "Full Cream Milk",
        category: "Dairy",
        price: 60,
        description: "Rich and creamy milk packed with nutrients.",
        Imageurl: "/Images/milk.jpg",
        isAvailable: true
      },
      {
        id: 2,
        name: "Toned Milk",
        category: "Dairy",
        price: 50,
        description: "Low-fat milk ideal for healthy lifestyle.",
        Imageurl: "/Images/toned.jpg",
        isAvailable: true
      },
      {
        id: 3,
        name: "Flavored Milk (Chocolate)",
        category: "Beverages",
        price: 40,
        description: "Chocolate flavored milk for energy boost.",
        Imageurl: "/Images/milkc.png",
        isAvailable: true
      },
      {
        id: 4,
        name: "Curd",
        category: "Dairy",
        price: 30,
        description: "Thick creamy curd for healthy digestion.",
        Imageurl: "/Images/curd.jpg",
        isAvailable: true
      },
      {
        id: 5,
        name: "Paneer (Cottage Cheese)",
        category: "Dairy",
        price: 120,
        description: "Fresh soft paneer rich in protein.",
        Imageurl: "/Images/paneerm.jpg",
        isAvailable: true
      },
      {
        id: 6,
        name: "Butter",
        category: "Dairy",
        price: 200,
        description: "Fresh homemade butter from cream.",
        Imageurl: "/Images/butter.jpg",
        isAvailable: true
      },
      {
        id: 7,
        name: "Ghee",
        category: "Dairy",
        price: 450,
        description: "Pure clarified butter from milk fat.",
        Imageurl: "/Images/ghee.jpg",
        isAvailable: true
      },
      {
        id: 8,
        name: "Cheese Slices",
        category: "Dairy",
        price: 90,
        description: "Processed cheese slices for sandwiches.",
        Imageurl: "/Images/cheese.jpg",
        isAvailable: true
      },
      {
        id: 9,
        name: "Milk Powder",
        category: "Dairy",
        price: 150,
        description: "Powdered milk for quick preparation.",
        Imageurl: "/Images/milkp.jpg",
        isAvailable: true
      },
      {
        id: 10,
        name: "Lassi",
        category: "Beverages",
        price: 50,
        description: "Refreshing sweet yogurt-based drink.",
        Imageurl: "/Images/lassi.jpg",
        isAvailable: true
      }
    ],

    chocolateItems: [
      {
        id: 1,
        name: "Dairy Milk Silk",
        category: "Chocolate",
        price: 80,
        description: "Smooth creamy milk chocolate.",
        imageUrl: "/Images/dairy.jpg",
        isAvailable: true
      },
      {
        id: 2,
        name: "KitKat",
        category: "Chocolate",
        price: 30,
        description: "Crispy wafer fingers with chocolate.",
        imageUrl: "/Images/kitkat.jpg",
        isAvailable: true
      },
      {
        id: 3,
        name: "Ferrero Rocher",
        category: "Premium Chocolate",
        price: 250,
        description: "Chocolate balls with hazelnut cream.",
        imageUrl: "/Images/ferrero.jpg",
        isAvailable: true
      },
      {
        id: 4,
        name: "Perk",
        category: "Chocolate",
        price: 10,
        description: "Light wafer bars with chocolate.",
        imageUrl: "/Images/perk.jpg",
        isAvailable: true
      },
      {
        id: 5,
        name: "5 Star",
        category: "Chocolate",
        price: 20,
        description: "Caramel and nougat covered in chocolate.",
        imageUrl: "/Images/5star.jpg",
        isAvailable: true
      },
      {
        id: 6,
        name: "Snickers",
        category: "Chocolate",
        price: 50,
        description: "Chocolate bar with peanuts and caramel.",
        imageUrl: "/Images/snickers.jpg",
        isAvailable: true
      },
      {
        id: 7,
        name: "Toblerone",
        category: "Premium Chocolate",
        price: 350,
        description: "Swiss chocolate with honey and almond.",
        imageUrl: "/Images/toblerone.jpg",
        isAvailable: true
      },
      {
        id: 8,
        name: "Milkybar",
        category: "Chocolate",
        price: 15,
        description: "White chocolate bar with creamy taste.",
        imageUrl: "/Images/milkybar.jpg",
        isAvailable: true
      },
      {
        id: 9,
        name: "Bounty",
        category: "Chocolate",
        price: 60,
        description: "Chocolate bar filled with coconut.",
        imageUrl: "/Images/bounty.jpg",
        isAvailable: true
      },
      {
        id: 10,
        name: "Mars",
        category: "Chocolate",
        price: 70,
        description: "Milk chocolate with caramel and nougat.",
        imageUrl: "/Images/mars.jpg",
        isAvailable: true
      }
    ]
  },
  reducers: {}
});
/* ---------------------- CART SLICE ---------------------- */
// ✅ Load only array from localStorage
const savedItems = JSON.parse(localStorage.getItem("cart")) || [];

const CartSlice = createSlice({
  name: "cart",
  initialState: {
    items: savedItems // must be an array
  },
  reducers: {
    addItemToCart(state, action) {
      let item = state.items.find(
        i => i.id === action.payload.id && i.category === action.payload.category
      );
      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(
        i => !(i.id === action.payload.id && i.category === action.payload.category)
      );
    },
    increaseItemQuantity(state, action) {
      let item = state.items.find(
        i => i.id === action.payload.id && i.category === action.payload.category
      );
      if (item) item.quantity += 1;
    },
    decreaseItemQuantity(state, action) {
      let item = state.items.find(
        i => i.id === action.payload.id && i.category === action.payload.category
      );
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter(
            i => !(i.id === action.payload.id && i.category === action.payload.category)
          );
        }
      }
    },
    clearCart(state) {
      state.items = [];
    }
  }
});

export const {
  addItemToCart,
  removeFromCart,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart
} = CartSlice.actions;

/* ---------------------- ORDERS SLICE ---------------------- */
const orderSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    addOrders(state, action) {
      state.push(action.payload);
    }
  }
});

export const { addOrders } = orderSlice.actions;

/* ---------------------- STORE CONFIG ---------------------- */
const store = configureStore({
  reducer: {
    products: ProductSlice.reducer,
    cart: CartSlice.reducer,
    orders: orderSlice.reducer
  }
});

/* ✅ Save only the items array */
store.subscribe(() => {
  localStorage.setItem(
    "cart",
    JSON.stringify(store.getState().cart.items)
  );
});

export default store;
