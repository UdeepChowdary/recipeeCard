import React from 'react';
import PropTypes from 'prop-types';
import './RecipeCard.css';

const RecipeCard = ({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients = [],
  dietaryTags = []
}) => {
  const getDifficultyColor = (level) => {
    switch (level.toLowerCase()) {
      case 'easy':
        return '#4caf50';
      case 'medium':
        return '#ff9800';
      case 'hard':
        return '#f44336';
      default:
        return '#666';
    }
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        {image ? (
          <img src={image} alt={name} className="recipe-image" onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/300x200?text=Recipe+Image';
          }} />
        ) : (
          <div className="recipe-image-placeholder">
            <span>No Image Available</span>
          </div>
        )}
      </div>
      
      <div className="recipe-content">
        <div className="recipe-header">
          <h2 className="recipe-name">{name}</h2>
          <div className="recipe-meta">
            <span className="cooking-time">⏱️ {cookingTime}</span>
            <span 
              className="difficulty"
              style={{ color: getDifficultyColor(difficulty) }}
            >
              {difficulty}
            </span>
          </div>
        </div>

        <p className="recipe-description">{description}</p>

        {ingredients.length > 0 && (
          <div className="recipe-section">
            <h4>Ingredients:</h4>
            <ul className="ingredients-list">
              {ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
        )}

        {dietaryTags.length > 0 && (
          <div className="dietary-tags">
            {dietaryTags.map((tag, index) => (
              <span key={index} className="dietary-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

RecipeCard.propTypes = {
  name: PropTypes.string.isRequired,
  cookingTime: PropTypes.string.isRequired,
  difficulty: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
  ingredients: PropTypes.arrayOf(PropTypes.string),
  dietaryTags: PropTypes.arrayOf(PropTypes.string)
};

export default RecipeCard;
