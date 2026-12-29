import React from 'react'

export default function FurnitureCategories() {
    const categories = [
        ['▣', 'Living Room'],
        ['♨', 'Kitchen'],
        ['♧', 'Dining Room'],
        ['▦', 'Office'],
        ['▤', 'Bed Room'],
        ['▣', 'Hallway']
        ]
  return (
    <section className="categories" id="about">
      <h2>All Furniture</h2>

      <div className="category-tabs">
        <button className="tab-active">Shop By Room</button>
        <button>Shop By Category</button>
        <button>Shop By Style</button>
      </div>

      <div className="category-content">
        <div className="category-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
            alt="Office"
          />
        </div>

        <div className="category-list">
          {categories.map(([icon, name]) => (
            <button
              key={name}
              className={`category-item ${name === 'Office' ? 'selected' : ''}`}
            >
              <span>{icon}</span>
              <small>{name}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
