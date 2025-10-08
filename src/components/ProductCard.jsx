function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center hover:scale-105 transition-transform duration-200">
      <img src={product.image} alt={product.name} className="h-32 w-32 object-cover mb-2" />
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-600 mb-2">${product.price}</p>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        onClick={addToCart}
      >
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductCard;
