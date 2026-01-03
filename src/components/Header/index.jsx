import { useState } from "react";
import { dummyDishes, categories } from '../../data/dummyData';
import './Header.css';

const Header = ({ onCategoryChange, activeCategory, searchTerm, onSearchChange, selectedDishes }) => {
    const getSelectedCount = (categoryId) => {
        const categoryDishes = dummyDishes[categoryId] || [];
        return categoryDishes.filter(dish => selectedDishes[dish.id]).length;
    };

    return (
        <div className="header-container">
            <div className="header-content">
                <div className="search-section">
                    <input 
                        type="search" 
                        placeholder="Search dishes..." 
                        onChange={onSearchChange} 
                        value={searchTerm}
                        className="search-input"
                    />
                </div>
                
                <div className="category-tabs">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            onClick={() => onCategoryChange(category.id)}
                            className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                        >
                            <span>{category.name}</span>
                            {getSelectedCount(category.id) > 0 && (
                                <span className="category-count">
                                    ({getSelectedCount(category.id)})
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Header;