import { useLocation, useNavigate } from 'react-router-dom';
import './DishDetail.css';

const DishDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { dish } = location.state || {};

  if (!dish) {
    return (
      <div className="dish-detail-container">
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
    <div className="dish-detail-container">
      <div className="dish-detail-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Back
        </button>
        <h1 className="dish-detail-title">Dish Details</h1>
      </div>

      <div className="dish-detail-content">
        <div className="dish-detail-image">
          <img src={dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'} alt={dish.name} />
        </div>

        <div className="dish-detail-info">
          <div className="dish-type-badge">
            {dish.type || 'VEG'}
          </div>
          
          <h2 className="dish-name">{dish.name}</h2>
          
          <div className="dish-meta">
            <span className="meal-type">{dish.mealType || 'MAIN COURSE'}</span>
            <span className="dish-type">{dish.dishType || 'CURRY'}</span>
          </div>

          <div className="dish-description">
            <h3>Description</h3>
            <p>{dish.fullDescription || dish.description}</p>
          </div>

          {dish.category && (
            <div className="dish-category">
              <h3>Category</h3>
              <div className="category-info">
                <span className="category-name">{dish.category.name}</span>
                {dish.category.isRecommendedForMealSuggestion && (
                  <span className="recommended-badge">Recommended</span>
                )}
              </div>
            </div>
          )}

          <div className="dish-details">
            <h3>Additional Details</h3>
            <div className="detail-grid">
              {dish.forChefit && (
                <div className="detail-item">
                  <span className="detail-label">Available for:</span>
                  <span className="detail-value">Chef Special</span>
                </div>
              )}
              {dish.forParty && (
                <div className="detail-item">
                  <span className="detail-label">Perfect for:</span>
                  <span className="detail-value">Parties</span>
                </div>
              )}
              <div className="detail-item">
                <span className="detail-label">Dish ID:</span>
                <span className="detail-value">{dish.id}</span>
              </div>
              {dish.categoryId && (
                <div className="detail-item">
                  <span className="detail-label">Category ID:</span>
                  <span className="detail-value">{dish.categoryId}</span>
                </div>
              )}
            </div>
          </div>

          <div className="dish-actions">
            <button 
              onClick={() => navigate(`/ingredients/${dish.id}`, { state: { dish } })}
              className="ingredients-button"
            >
              View Ingredients
            </button>
            <button onClick={() => navigate('/')} className="menu-button">
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetail;
