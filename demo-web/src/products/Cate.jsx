

export default function Cate({
    categories,
    selectedCategories,
    handleCategory,
    selectedSizes,
    handleSize,
    price,
    setPrice
}){
    return(
     
      <div className="sidebar">

        <h2>Category</h2>
       <div className="category-list">
        {categories.map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={selectedCategories.includes(item)}
              onChange={() => handleCategory(item)} 
            />
            {item}
          </label>
        ))}
        </div>

        <h3>Sizes</h3>

        <div className="size-list">
             {["S", "M", "L", "XL"].map((size) => (
           <button
              key={size}
              className={
              selectedSizes.includes(size)
              ? "size-btn active"
              : "size-btn"
                }
              onClick={() => handleSize(size)}
                  >
              {size}
           </button>
                   ))}
       </div>

        <h2>Price</h2>

        <input
          type="range"
          min="0"
          max="5000"
          step="100"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />

        <p>₹0 - ₹{price}</p>

      </div>

)};

