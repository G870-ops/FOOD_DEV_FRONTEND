import pizzaImg from './menus/pizza.jpg';
import margheritaPizzaImg from './menus/margherita_pizza.jpg';
import burgerImg from './menus/burger.jpg';
import paneerBurgerImg from './menus/paneer_burger.jpg';
import biryaniImg from './menus/biryani.jpg';
import paneerBiryaniImg from './menus/paneer_biryani.jpg';
import thaliImg from './menus/thali.jpg';
import nonvegThaliImg from './menus/nonveg_thali.jpg';
import southIndianImg from './menus/south_indian.jpg';
import idliVadaImg from './menus/idli_vada.jpg';
import chineseImg from './menus/chinese.jpg';
import chickenManchurianImg from './menus/chicken_manchurian.jpg';
import streetFoodImg from './menus/street_food.jpg';
import samosaChaatImg from './menus/samosa_chaat.jpg';
import breakfastImg from './menus/breakfast.jpg';
import avocadoToastImg from './menus/avocado_toast.jpg';
import beveragesImg from './menus/beverages.jpg';
import mangoLassiImg from './menus/mango_lassi.jpg';
import ketoImg from './menus/keto.jpg';
import ketoChickenImg from './menus/keto_chicken.jpg';
import combosImg from './menus/combos.jpg';
import soloComboImg from './menus/solo_combo.jpg';
import seafoodImg from './menus/seafood.jpg';
import fishCurryAppamImg from './menus/fish_curry_appam.jpg';
import coldCoffeeCroissantImg from './menus/cold_coffee_croissant.jpg';
import nachosSalsaImg from './menus/nachos_salsa.jpg';
import smoothieBowlImg from './menus/smoothie_bowl.jpg';

export const ALL_MENU_CATEGORIES = [
  { menu_name: "Pizza", menu_image: pizzaImg, icon: "🍕" },
  { menu_name: "Burgers", menu_image: burgerImg, icon: "🍔" },
  { menu_name: "Biryani", menu_image: biryaniImg, icon: "🍛" },
  { menu_name: "Indian Thali", menu_image: thaliImg, icon: "🍽️" },
  { menu_name: "South Indian", menu_image: southIndianImg, icon: "🥞" },
  { menu_name: "Chinese", menu_image: chineseImg, icon: "🥟" },
  { menu_name: "Street Food", menu_image: streetFoodImg, icon: "🌮" },
  { menu_name: "Breakfast", menu_image: breakfastImg, icon: "🍳" },
  { menu_name: "Beverages", menu_image: beveragesImg, icon: "🥤" },
  { menu_name: "Healthy & Keto", menu_image: ketoImg, icon: "🥗" },
  { menu_name: "Combos", menu_image: combosImg, icon: "🍱" },
  { menu_name: "Seafood", menu_image: seafoodImg, icon: "🍤" },
  { menu_name: "10-Min Mart", menu_image: beveragesImg, icon: "⚡" }
];

export const EXPANDED_DISHES = [
  // Pizza
  {
    _id: "exp_pizza_1",
    name: "Margherita Woodfire Pizza",
    image: margheritaPizzaImg,
    price: 16,
    description: "Hand-tossed crust topped with San Marzano tomato sauce, fresh mozzarella, and basil.",
    category: "Pizza",
    isVeg: true,
    prepTime: 20,
    rating: 4.8,
    spiceLevel: "Mild",
    mealType: "Dinner"
  },
  {
    _id: "exp_pizza_2",
    name: "Pepperoni Overload Pizza",
    image: pizzaImg,
    price: 19,
    description: "Crispy smoky pepperoni slices layered over bubbling cheddar and mozzarella.",
    category: "Pizza",
    isVeg: false,
    prepTime: 22,
    rating: 4.7,
    spiceLevel: "Medium",
    mealType: "Dinner"
  },
  // Burgers
  {
    _id: "exp_burger_1",
    name: "Crispy Paneer Crunch Burger",
    image: paneerBurgerImg,
    price: 13,
    description: "Spiced cottage cheese patty with chipotle mayo, pickled jalapenos, and brioche bun.",
    category: "Burgers",
    isVeg: true,
    prepTime: 15,
    rating: 4.6,
    spiceLevel: "Medium",
    mealType: "Snack"
  },
  {
    _id: "exp_burger_2",
    name: "Double Smash Chicken Burger",
    image: burgerImg,
    price: 16,
    description: "Juicy grilled double chicken patty, melted aged cheddar, caramelized onions.",
    category: "Burgers",
    isVeg: false,
    prepTime: 18,
    rating: 4.8,
    spiceLevel: "Spicy",
    mealType: "Lunch"
  },
  // Biryani
  {
    _id: "exp_biryani_1",
    name: "Hyderabadi Chicken Dum Biryani",
    image: biryaniImg,
    price: 18,
    description: "Aromatic basmati rice slow-cooked with saffron, caramelized onions, and tender chicken.",
    category: "Biryani",
    isVeg: false,
    prepTime: 28,
    rating: 4.9,
    spiceLevel: "Spicy",
    mealType: "Lunch"
  },
  {
    _id: "exp_biryani_2",
    name: "Subz Zafrani Paneer Biryani",
    image: paneerBiryaniImg,
    price: 15,
    description: "Fragrant long-grain rice layered with marinated paneer, mint, and roasted cashews.",
    category: "Biryani",
    isVeg: true,
    prepTime: 25,
    rating: 4.7,
    spiceLevel: "Medium",
    mealType: "Dinner"
  },
  // Indian Thali
  {
    _id: "exp_thali_1",
    name: "Royal Maharaja Veg Thali",
    image: thaliImg,
    price: 20,
    description: "Complete feast with Paneer Butter Masala, Dal Makhani, Jeera Rice, 2 Butter Naan, Raita & Gulab Jamun.",
    category: "Indian Thali",
    isVeg: true,
    prepTime: 30,
    rating: 4.9,
    spiceLevel: "Medium",
    mealType: "Lunch"
  },
  {
    _id: "exp_thali_2",
    name: "Deluxe Non-Veg Mughlai Thali",
    image: nonvegThaliImg,
    price: 24,
    description: "Butter Chicken, Mutton Rogan Josh, Garlic Naan, Biryani Rice, Salad & Dessert.",
    category: "Indian Thali",
    isVeg: false,
    prepTime: 32,
    rating: 4.8,
    spiceLevel: "Spicy",
    mealType: "Dinner"
  },
  // South Indian
  {
    _id: "exp_south_1",
    name: "Crispy Ghee Masala Dosa",
    image: southIndianImg,
    price: 11,
    description: "Golden fermented crepe stuffed with spiced potato masala, served with sambar & 3 chutneys.",
    category: "South Indian",
    isVeg: true,
    prepTime: 15,
    rating: 4.8,
    spiceLevel: "Medium",
    mealType: "Breakfast"
  },
  {
    _id: "exp_south_2",
    name: "Steamed Idli & Medu Vada Platter",
    image: idliVadaImg,
    price: 10,
    description: "Fluffy rice cakes and crispy lentil donuts paired with hot tiffin sambar.",
    category: "South Indian",
    isVeg: true,
    prepTime: 12,
    rating: 4.6,
    spiceLevel: "Mild",
    mealType: "Breakfast"
  },
  // Chinese
  {
    _id: "exp_chinese_1",
    name: "Schezwan Veg Momos & Chili Garlic",
    image: chineseImg,
    price: 12,
    description: "Steamed and wok-tossed dumplings glazed in fiery house Schezwan sauce.",
    category: "Chinese",
    isVeg: true,
    prepTime: 16,
    rating: 4.7,
    spiceLevel: "Spicy",
    mealType: "Snack"
  },
  {
    _id: "exp_chinese_2",
    name: "Wok-Tossed Chicken Manchurian Bowl",
    image: chickenManchurianImg,
    price: 15,
    description: "Crispy chicken bites in savory soy-garlic gravy served over vegetable fried rice.",
    category: "Chinese",
    isVeg: false,
    prepTime: 20,
    rating: 4.7,
    spiceLevel: "Medium",
    mealType: "Dinner"
  },
  // Street Food
  {
    _id: "exp_street_1",
    name: "Mumbai Butter Pav Bhaji",
    image: streetFoodImg,
    price: 10,
    description: "Spiced mashed vegetable curry topped with Amul butter and 2 toasted pav buns.",
    category: "Street Food",
    isVeg: true,
    prepTime: 14,
    rating: 4.8,
    spiceLevel: "Medium",
    mealType: "Snack"
  },
  {
    _id: "exp_street_2",
    name: "Punjabi Samosa Chaat",
    image: samosaChaatImg,
    price: 9,
    description: "Crushed crispy samosas topped with spiced chickpeas, yogurt, mint & tamarind chutneys.",
    category: "Street Food",
    isVeg: true,
    prepTime: 10,
    rating: 4.7,
    spiceLevel: "Medium",
    mealType: "Snack"
  },
  // Breakfast
  {
    _id: "exp_breakfast_1",
    name: "Blueberry Maple Pancakes",
    image: breakfastImg,
    price: 11,
    description: "Stack of 3 fluffy buttermilk pancakes with wild blueberries and pure maple syrup.",
    category: "Breakfast",
    isVeg: true,
    prepTime: 14,
    rating: 4.8,
    spiceLevel: "Sweet",
    mealType: "Breakfast"
  },
  {
    _id: "exp_breakfast_2",
    name: "Avocado Toast & Poached Eggs",
    image: avocadoToastImg,
    price: 13,
    description: "Sourdough toast topped with smashed avocado, chili flakes, and two poached eggs.",
    category: "Breakfast",
    isVeg: false,
    prepTime: 12,
    rating: 4.6,
    spiceLevel: "Mild",
    mealType: "Breakfast"
  },
  // Beverages
  {
    _id: "exp_bev_1",
    name: "Belgian Cold Coffee Frappe",
    image: beveragesImg,
    price: 8,
    description: "Rich espresso blended with Belgian chocolate ice cream and whipped cream.",
    category: "Beverages",
    isVeg: true,
    prepTime: 8,
    rating: 4.9,
    spiceLevel: "Sweet",
    mealType: "Beverage"
  },
  {
    _id: "exp_bev_2",
    name: "Mango Saffron Lassi",
    image: mangoLassiImg,
    price: 7,
    description: "Creamy churned yogurt smoothie infused with Alphonso mango and saffron.",
    category: "Beverages",
    isVeg: true,
    prepTime: 6,
    rating: 4.8,
    spiceLevel: "Sweet",
    mealType: "Beverage"
  },
  // Healthy & Keto
  {
    _id: "exp_keto_1",
    name: "Quinoa & Grilled Paneer Power Bowl",
    image: ketoImg,
    price: 15,
    description: "High-protein quinoa bowl with roasted veggies, avocado, and lemon-herb dressing.",
    category: "Healthy & Keto",
    isVeg: true,
    prepTime: 15,
    rating: 4.8,
    spiceLevel: "Mild",
    mealType: "Lunch"
  },
  {
    _id: "exp_keto_2",
    name: "Keto Herb-Grilled Chicken Bowl",
    image: ketoChickenImg,
    price: 17,
    description: "Low-carb cauliflower rice, grilled chicken breast, olives, and garlic aioli.",
    category: "Healthy & Keto",
    isVeg: false,
    prepTime: 18,
    rating: 4.7,
    spiceLevel: "Mild",
    mealType: "Dinner"
  },
  // Combos
  {
    _id: "exp_combo_1",
    name: "Weekend Party Feast Combo (For 4)",
    image: combosImg,
    price: 38,
    description: "2 Large Pizzas + 2 Crispy Burgers + Garlic Bread + 4 Cold Coffees.",
    category: "Combos",
    isVeg: true,
    prepTime: 30,
    rating: 4.9,
    spiceLevel: "Medium",
    mealType: "Dinner"
  },
  {
    _id: "exp_combo_2",
    name: "Solo Craving Saver Meal",
    image: soloComboImg,
    price: 18,
    description: "1 Classic Burger + Masala Fries + Chilled Beverage.",
    category: "Combos",
    isVeg: false,
    prepTime: 18,
    rating: 4.7,
    spiceLevel: "Medium",
    mealType: "Lunch"
  },
  // Seafood
  {
    _id: "exp_sea_1",
    name: "Garlic Butter Grilled Prawns",
    image: seafoodImg,
    price: 22,
    description: "Jumbo prawns seared in herb garlic butter, served with lemon wedges and dip.",
    category: "Seafood",
    isVeg: false,
    prepTime: 22,
    rating: 4.8,
    spiceLevel: "Medium",
    mealType: "Dinner"
  },
  {
    _id: "exp_sea_2",
    name: "Malabar Fish Curry & Appam",
    image: fishCurryAppamImg,
    price: 21,
    description: "Coastal coconut-tamarind fish curry paired with 2 soft lace-rimmed appams.",
    category: "Seafood",
    isVeg: false,
    prepTime: 25,
    rating: 4.9,
    spiceLevel: "Spicy",
    mealType: "Dinner"
  },
  // Blinkit 10-Min Instant Mart Essentials
  {
    _id: "exp_mart_1",
    name: "Chilled Cold Coffee & Croissant Pack",
    image: coldCoffeeCroissantImg,
    price: 9,
    description: "Blinkit 10-Min Express: Ready-to-drink Belgian cold brew + buttery French croissant.",
    category: "10-Min Mart",
    isVeg: true,
    prepTime: 10,
    isExpress: true,
    rating: 4.9,
    spiceLevel: "Sweet",
    mealType: "Snack"
  },
  {
    _id: "exp_mart_2",
    name: "Party Chips, Nachos & Salsa Dip Box",
    image: nachosSalsaImg,
    price: 8,
    description: "Blinkit 10-Min Express: Crispy tortilla chips, peri-peri fries mix & tangy salsa.",
    category: "10-Min Mart",
    isVeg: true,
    prepTime: 8,
    isExpress: true,
    rating: 4.8,
    spiceLevel: "Medium",
    mealType: "Snack"
  },
  {
    _id: "exp_mart_3",
    name: "Fresh Fruit & Berry Smoothie Bowl",
    image: smoothieBowlImg,
    price: 11,
    description: "Blinkit 10-Min Express: Farm-fresh berries, greek yogurt, honey & granola crunch.",
    category: "10-Min Mart",
    isVeg: true,
    prepTime: 9,
    isExpress: true,
    rating: 4.9,
    spiceLevel: "Sweet",
    mealType: "Breakfast"
  }
];
