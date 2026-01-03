import { useLocation, useNavigate } from 'react-router-dom';
import './Ingredients.css';

const Ingredients = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { dish } = location.state || {};

  if (!dish) {
    return (
      <div className="ingredients-container">
        <div className="error-message">
          <h2>Dish not found</h2>
          <button onClick={() => navigate('/')} className="back-button">
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ingredients-container">
      <div className="ingredients-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Back
        </button>
        <h1 className="ingredients-title">Ingredients</h1>
      </div>

      <div className="dish-info">
        <h2 className="dish-name">{dish.name}</h2>
        <p className="dish-description">{dish.shortDescription}</p>
      </div>

      <div className="ingredients-list">
        <h3>Ingredients & Quantities</h3>
        <div className="ingredients-grid">
          {dish.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-item">
              <span className="ingredient-name">{ingredient.name}</span>
              <span className="ingredient-quantity">{ingredient.quantity}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ingredients;
