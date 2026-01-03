import { useNavigate } from 'react-router-dom';
import './DishCard.css';

const DishCard = ({ dish, isSelected, isExpanded, onToggle, onToggleDescription }) => {
  const navigate = useNavigate();

  const handleIngredientsClick = () => {
    navigate(`/ingredients/${dish.id}`, { state: { dish } });
  };

  const handleReadMoreClick = () => {
    navigate(`/dish/${dish.id}`, { state: { dish } });
  };

  return (
    <div className={`dish-card ${isSelected ? 'selected' : ''}`}>
      <div className="dish-image">
        <img src={dish.image} alt={dish.name} />
        {isSelected && <div className="selected-badge">✓</div>}
      </div>
      
      <div className="dish-content">
        <div className="dish-type">{dish.type || 'VEG'}</div>
        <h3 className="dish-name">{dish.name}</h3>
        
        <div className="dish-description">
          {isExpanded ? dish.fullDescription : dish.shortDescription}
        </div>
        
        <div className="dish-actions">
          <button
            onClick={onToggle}
            className={`add-button ${isSelected ? 'remove' : 'add'}`}
          >
            {isSelected ? 'Remove' : 'Add'}
          </button>
          
          <button
            onClick={handleIngredientsClick}
            className="ingredients-button"
          >
            Ingredients
          </button>
          
          <button
            onClick={handleReadMoreClick}
            className="read-more-button"
          >
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
