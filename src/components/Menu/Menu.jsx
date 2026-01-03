import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Header';
import DishCard from '../DishCard/DishCard';
import { dummyDishes, categories } from '../../data/dummyData';
import './Menu.css';

const Menu = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('starter');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDishes, setSelectedDishes] = useState({});
  const [expandedDishes, setExpandedDishes] = useState({});

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setSearchTerm('');
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleDishToggle = (dishId) => {
    setSelectedDishes(prev => ({
      ...prev,
      [dishId]: !prev[dishId]
    }));
  };

  const toggleDescription = (dishId) => {
    setExpandedDishes(prev => ({
      ...prev,
      [dishId]: !prev[dishId]
    }));
  };

  const getCurrentDishes = () => {
    const categoryDishes = dummyDishes[activeCategory] || [];
    if (!searchTerm) return categoryDishes;
    
    return categoryDishes.filter(dish =>
      dish.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const getSelectedCount = (categoryId) => {
    const categoryDishes = dummyDishes[categoryId] || [];
    return categoryDishes.filter(dish => selectedDishes[dish.id]).length;
  };

  const getTotalSelected = () => {
    return Object.values(selectedDishes).filter(Boolean).length;
  };

  const handleContinue = () => {
    navigate('/thank-you');
  };

  return (
    <div className="menu-container">
      <Header 
        onCategoryChange={handleCategoryChange}
        activeCategory={activeCategory}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        selectedDishes={selectedDishes}
      />

      <div className="dishes-grid">
        {getCurrentDishes().length > 0 ? (
          getCurrentDishes().map(dish => (
            <DishCard
              key={dish.id}
              dish={dish}
              isSelected={selectedDishes[dish.id] || false}
              isExpanded={expandedDishes[dish.id] || false}
              onToggle={() => handleDishToggle(dish.id)}
              onToggleDescription={() => toggleDescription(dish.id)}
            />
          ))
        ) : (
          <div className="no-dishes">
            <h3>No dishes found</h3>
            <p>Try searching for something else or select a different category</p>
          </div>
        )}
      </div>

      <div className="summary-section">
        <div className="total-selected">
          Total Selected: {getTotalSelected()}
        </div>
        <button className="continue-button" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default Menu;
