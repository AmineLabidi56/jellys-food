import React from 'react';
import { useNavigate } from 'react-router-dom';

const foodItems = [
  {
    id: 1,
    name: 'Chicken',
    img: '/chicken.png',
    products: 3,
  },
  {
    id: 2,
    name: 'Pasta',
    img: '/pasta.png',
    products: 3,
  },
  {
    id: 3,
    name: 'Burger',
    img: '/burger.png',
    products: 4,
  },
  {
    id: 4,
    name: 'Pizza',
    img: '/pizza.png',
    products: 5,
  },
];

function PopularItems() {
  const navigate = useNavigate();

  const handleCardClick = (name) => {
    if (name === 'Burger') {
      navigate('/burgers');
    } else if (name === 'Pasta') {
      navigate('/pasta');
    } else if (name === 'Pizza') {
      navigate('/pizza');
    } else if (name === 'Chicken') {
      navigate('/chicken');
    }
  };

  return (
    <section className="popular-items" id="popular-items">
      <p className="section-tagline">Crispy, Every Bite Taste</p>
      <h2 className="section-title">Popular Food Items</h2>
      <div className="food-grid">
        {foodItems.map(({ id, name, img, products }) => (
          <div
            key={id}
            className="food-card clickable"
            onClick={() => handleCardClick(name)}
            style={{ cursor: 'pointer' }}
          >
            <img src={img} alt={name} />
            <h4>{name}</h4>
            <span>{products} Products</span>
          </div>
        ))}
      </div>
      <div className="separator-line"></div>
    </section>
  );
}

export default PopularItems;