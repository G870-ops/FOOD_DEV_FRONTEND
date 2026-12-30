import { useContext, useState, useMemo } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category }) => {
  const { food_list, searchQuery, setSearchQuery, favorites } = useContext(StoreContext);
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'nonveg' | 'favorites'
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'price_asc' | 'price_desc' | 'rating'

  const filteredFoods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = food_list.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q) {
        const matchName = item.name?.toLowerCase().includes(q);
        const matchDesc = item.description?.toLowerCase().includes(q);
        const matchCat = item.category?.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCat) return false;
      }
      if (dietFilter === 'veg' && item.isVeg === false) return false;
      if (dietFilter === 'nonveg' && item.isVeg !== false) return false;
      if (dietFilter === 'quick' && (item.prepTime || 25) > 20) return false;
      if (dietFilter === 'budget' && Number(item.price) >= 15) return false;
      if (dietFilter === 'favorites' && !favorites.includes(item._id)) return false;
      return true;
    });

    if (sortBy === 'price_asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
    }

    return list;
  }, [food_list, category, searchQuery, dietFilter, sortBy, favorites]);

  return (
    <div className='food-display' id='food-display'>
      <div className="food-display-header">
        <h2>Top dishes near you</h2>
      </div>

      <div className="food-controls-bar">
        <input
          type="text"
          className="food-search-input"
          placeholder="🔍 Search dishes by name, flavor, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="food-filter-pills">
          <button
            type="button"
            className={`filter-pill ${dietFilter === 'all' ? 'active' : ''}`}
            onClick={() => setDietFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`filter-pill ${dietFilter === 'veg' ? 'active' : ''}`}
            onClick={() => setDietFilter('veg')}
          >
            🌿 Pure Veg
          </button>
          <button
            type="button"
            className={`filter-pill ${dietFilter === 'nonveg' ? 'active' : ''}`}
            onClick={() => setDietFilter('nonveg')}
          >
            🍖 Non-Veg
          </button>
          <button
            type="button"
            className={`filter-pill ${dietFilter === 'quick' ? 'active' : ''}`}
            onClick={() => setDietFilter('quick')}
          >
            ⚡ Quick (&le;20m)
          </button>
          <button
            type="button"
            className={`filter-pill ${dietFilter === 'budget' ? 'active' : ''}`}
            onClick={() => setDietFilter('budget')}
          >
            💰 Under $15
          </button>
          <button
            type="button"
            className={`filter-pill ${dietFilter === 'favorites' ? 'active' : ''}`}
            onClick={() => setDietFilter('favorites')}
          >
            ♥ Favorites ({favorites.length})
          </button>
        </div>

        <select
          className="food-sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort dishes"
        >
          <option value="default">Sort: Recommended</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="food-display-list">
        {filteredFoods.length === 0 ? (
          <div className="food-empty-state">
            <h3>No dishes matched your filter</h3>
            <p>Try clearing your search or switching category/diet filters.</p>
          </div>
        ) : (
          filteredFoods.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              dish={item}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
