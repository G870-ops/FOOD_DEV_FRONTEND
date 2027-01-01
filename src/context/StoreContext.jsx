import { createContext, useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { EXPANDED_DISHES } from '../assets/expandedMenu';

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const url = import.meta.env.VITE_BACKEND_URL || "https://food-dev-backend-seven.vercel.app";
  const [token, setToken] = useState("");
  const [food_list, setFoodList] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Search & UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchBar, setShowSearchBar] = useState(false);

  // User & Favorites
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });

  // Promo Code state
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [freeDelivery, setFreeDelivery] = useState(false);

  // Dish Customizations (portion, spice, cooking note)
  const [customizations, setCustomizations] = useState({});

  // Zomato / Swiggy / Blinkit Super-App Features
  const [location, setLocation] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("deliveryLocation") || "null") || {
        label: "Home",
        address: "MG Road, Sector 14",
        eta: "10-18 mins"
      };
    } catch {
      return { label: "Home", address: "MG Road, Sector 14", eta: "10-18 mins" };
    }
  });
  const [pureVegMode, setPureVegMode] = useState(false);
  const [isGoldMember, setIsGoldMember] = useState(() => localStorage.getItem("goldMember") === "true");
  const [deliveryTip, setDeliveryTip] = useState(0);
  const [deliverySlot, setDeliverySlot] = useState("Instant (10-25 mins)");
  const [deliveryInstructions, setDeliveryInstructions] = useState({
    noContact: false,
    noBell: false,
    leaveAtGate: false
  });
  const [activeMood, setActiveMood] = useState("all");
  const [dineBookings, setDineBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dineBookings") || "[]");
    } catch {
      return [];
    }
  });

  const updateLocation = (loc) => {
    setLocation(loc);
    localStorage.setItem("deliveryLocation", JSON.stringify(loc));
    showToast(`Delivery location set to ${loc.label} (${loc.eta}) 📍`, "success");
  };

  const toggleGoldMember = () => {
    const next = !isGoldMember;
    setIsGoldMember(next);
    localStorage.setItem("goldMember", String(next));
    showToast(
      next ? "👑 Gold / One Pass Activated! Free Delivery + 10% Off" : "Gold / One Pass Paused",
      next ? "success" : "info"
    );
  };

  const addDineBooking = (booking) => {
    const updated = [{ ...booking, id: Date.now() }, ...dineBookings];
    setDineBookings(updated);
    localStorage.setItem("dineBookings", JSON.stringify(updated));
    showToast(`Table booked at ${booking.restaurant} for ${booking.guests} guests! 🍽️`, "success");
  };

  const setItemCustomization = (itemId, customObj) => {
    setCustomizations((prev) => ({
      ...prev,
      [itemId]: { ...(prev[itemId] || {}), ...customObj }
    }));
  };

  const getPortionExtra = (itemId) => {
    const p = customizations[itemId]?.portion;
    if (p === "Medium") return 2;
    if (p === "Large") return 4;
    return 0;
  };

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  // Sync theme with body class
  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    showToast(
      nextTheme === "dark" ? "Cyber-Neon Mode Activated ⚡" : "Classic Warm Mode Activated ☀️",
      "info"
    );
  };

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
    const item = food_list.find((f) => f._id === itemId);
    if (item) {
      showToast(`Added ${item.name} to cart`, "success");
    }
    if (token) {
      try {
        await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
      } catch (e) {
        console.error("Error syncing addToCart:", e);
      }
    }
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: Math.max(0, (prev[itemId] || 0) - 1) }));
    if (token) {
      try {
        await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
      } catch (e) {
        console.error("Error syncing removeFromCart:", e);
      }
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += (itemInfo.price + getPortionExtra(item)) * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const getTotalCartCount = () => {
    let count = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) count += cartItems[item];
    }
    return count;
  };

  const toggleFavorite = async (foodId) => {
    const exists = favorites.includes(foodId);
    const updated = exists ? favorites.filter((id) => id !== foodId) : [...favorites, foodId];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
    showToast(exists ? "Removed from favorites" : "Saved to favorites ♥", exists ? "info" : "success");

    if (token) {
      try {
        const res = await axios.post(url + "/api/user/favorite", { foodId }, { headers: { token } });
        if (res.data.success && Array.isArray(res.data.favorites)) {
          setFavorites(res.data.favorites);
          localStorage.setItem("favorites", JSON.stringify(res.data.favorites));
        }
      } catch (e) {
        console.error("Error syncing favorite:", e);
      }
    }
  };

  const applyPromoCode = (codeInput) => {
    const code = codeInput.trim().toUpperCase();
    const subtotal = getTotalCartAmount();
    if (subtotal === 0) {
      showToast("Add items to cart before applying a promo code", "error");
      return false;
    }
    if (code === "FIRST50") {
      const disc = Number(Math.min(15, subtotal * 0.5).toFixed(2));
      setPromoCode(code);
      setDiscount(disc);
      setFreeDelivery(false);
      showToast(`Promo FIRST50 applied! Saved $${disc} (50% OFF) 🎉`, "success");
      return true;
    }
    if (code === "TOMATO20") {
      const disc = Number((subtotal * 0.2).toFixed(2));
      setPromoCode(code);
      setDiscount(disc);
      setFreeDelivery(false);
      showToast(`Promo TOMATO20 applied! Saved $${disc}`, "success");
      return true;
    }
    if (code === "WELCOME10") {
      const disc = Math.min(10, subtotal);
      setPromoCode(code);
      setDiscount(disc);
      setFreeDelivery(false);
      showToast(`Promo WELCOME10 applied! Saved $${disc}`, "success");
      return true;
    }
    if (code === "FREEDEL") {
      setPromoCode(code);
      setDiscount(0);
      setFreeDelivery(true);
      showToast("Promo FREEDEL applied! Free delivery unlocked 🚚", "success");
      return true;
    }
    if (code === "FLASH15" || code === "BLINK10" || code === "GOLD10") {
      const disc = Number((subtotal * 0.15).toFixed(2));
      setPromoCode(code);
      setDiscount(disc);
      setFreeDelivery(true);
      showToast(`Promo ${code} applied! Saved $${disc} + Free Delivery ⚡`, "success");
      return true;
    }
    showToast("Invalid promo code. Try FIRST50, TOMATO20, WELCOME10, FREEDEL, or FLASH15", "error");
    return false;
  };

  const clearPromoCode = () => {
    setPromoCode("");
    setDiscount(0);
    setFreeDelivery(false);
  };

  const fetchFoodList = useCallback(async () => {
    try {
      const response = await axios.get(url + "/api/food/list");
      if (response.data.success) {
        const backendItems = response.data.data || [];
        const existingNames = new Set(backendItems.map((i) => i.name?.trim().toLowerCase()));
        const extraItems = EXPANDED_DISHES.filter(
          (d) => !existingNames.has(d.name.trim().toLowerCase())
        );
        setFoodList([...backendItems, ...extraItems]);
      } else {
        setFoodList(EXPANDED_DISHES);
      }
    } catch (error) {
      console.error("Error fetching food list from backend:", error);
      setFoodList(EXPANDED_DISHES);
    }
  }, [url]);

  const loadCartData = useCallback(async (authToken) => {
    try {
      const response = await axios.post(url + "/api/cart/get", {}, { headers: { token: authToken } });
      if (response.data.success) {
        setCartItems(response.data.cartData);
      }
    } catch (error) {
      console.error("Error loading cart data:", error);
    }
  }, [url]);

  const loadUserProfile = useCallback(async (authToken) => {
    try {
      const response = await axios.post(url + "/api/user/profile", {}, { headers: { token: authToken } });
      if (response.data.success && response.data.user) {
        setUser(response.data.user);
        if (Array.isArray(response.data.user.favorites)) {
          setFavorites(response.data.user.favorites);
          localStorage.setItem("favorites", JSON.stringify(response.data.user.favorites));
        }
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  }, [url]);

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
        await loadCartData(storedToken);
        await loadUserProfile(storedToken);
      }
    }
    loadData();
  }, [fetchFoodList, loadCartData, loadUserProfile]);

  const contextValue = {
    food_list,
    fetchFoodList,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartCount,
    url,
    token,
    setToken,
    user,
    setUser,
    theme,
    toggleTheme,
    searchQuery,
    setSearchQuery,
    showSearchBar,
    setShowSearchBar,
    favorites,
    toggleFavorite,
    promoCode,
    discount,
    freeDelivery,
    applyPromoCode,
    clearPromoCode,
    toasts,
    showToast,
    removeToast,
    customizations,
    setItemCustomization,
    getPortionExtra,
    location,
    updateLocation,
    pureVegMode,
    setPureVegMode,
    isGoldMember,
    toggleGoldMember,
    deliveryTip,
    setDeliveryTip,
    deliverySlot,
    setDeliverySlot,
    deliveryInstructions,
    setDeliveryInstructions,
    activeMood,
    setActiveMood,
    dineBookings,
    addDineBooking
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
