
export default function PopularFurniture() {
    const products = [
  {
    image: 'photo-1600210492486-724fe5c67fb0',
    name: 'White Swan Chair'
  },
  {
    image: 'photo-1600607687939-ce8a6c25118c',
    name: 'White Swan Chair'
  },
  {
    image: 'photo-1600607687920-4e2a09cf159d',
    name: 'White Swan Chair'
  }
]
  return (
    <section className="popular" id="features">
      <div className="popular-heading">
        <div>
          <h2>Our Popular Furniture</h2>
          <p>
            All of our furniture uses the best materials and choices for our customers.All of our
            furniture uses the best materials and choices for our customers.
          </p>
        </div>
        <div className="arrows">‹›</div>
      </div>

      <div className="products">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img
              src={`https://images.unsplash.com/${product.image}?w=600`}
              alt={product.name}
            />
            <div className="product-info">
              <div className="product-title">
                <span>{product.name}</span>
                <span>♡ ♧</span>
              </div>
              <div className="product-bottom">
                <span>$40</span>
                <button>Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
