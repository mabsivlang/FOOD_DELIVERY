import { createContext, useState } from "react"
import { food_list } from "../assets/assets.js"

export const StoreContext = createContext(null)

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({})

  // In your StoreContext.js addToCart function
const addToCart = (itemId) => {
  setCartItems(prev => ({
    ...prev,
    [itemId]: prev[itemId] ? prev[itemId] + 1 : 1
  }))
  // Animation will be triggered automatically by Navbar useEffect
}

  const removeFromCart = (itemId) => {
    setCartItems(prev => ({
      ...prev,
      [itemId]: prev[itemId] > 1 ? prev[itemId] - 1 : 0
    }))
  }

  const getTotalCartAmount = () => {
    let total = 0
    for (const id in cartItems) {
      const item = food_list.find(i => i._id === id)
      if (item) total += item.price * cartItems[id]
    }
    return total
  }

  return (
    <StoreContext.Provider value={{
      food_list,
      cartItems,
      addToCart,
      removeFromCart,
      getTotalCartAmount
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export default StoreContextProvider
