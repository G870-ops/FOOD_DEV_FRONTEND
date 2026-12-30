import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
import { ALL_MENU_CATEGORIES } from '../../assets/expandedMenu'

const ExploreMenu = ({ category, setCategory }) => {
  const fullMenuList = [...menu_list, ...ALL_MENU_CATEGORIES];

  return (
    <div className='explore-menu' id='explore-menu'>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <h1>Explore our menu</h1>
        {category !== "All" && (
          <button
            type="button"
            onClick={() => setCategory("All")}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid tomato',
              background: 'transparent',
              color: 'tomato',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Show All Menus ({fullMenuList.length})
          </button>
        )}
      </div>
      <p className='explore-menu-text'>
        Choose from a diverse menu featuring Indian Thalis, Biryani, Pizzas, Burgers, South Indian, Chinese, Street Food, Breakfast, Beverages, Healthy Keto, Combos, Seafood, and classic favorites.
      </p>
      <div className="explore-menu-list">
        {fullMenuList.map((item, index) => {
          return (
            <div
              onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)}
              key={index}
              className='explore-menu-list-item'
            >
              <img
                className={category === item.menu_name ? "active" : ""}
                src={item.menu_image}
                alt={item.menu_name}
                style={{ width: '82px', height: '82px', objectFit: 'cover' }}
              />
              <p>{item.icon ? `${item.icon} ` : ''}{item.menu_name}</p>
            </div>
          )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
