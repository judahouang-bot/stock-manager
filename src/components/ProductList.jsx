const ProductList = ({ products, deleteProduct, updateQuantity }) => {
  return (
    <ul className="space-y-2">
      {products.map((product) => (
        <li
          key={product.id}
          className={`p-3 border rounded flex flex-col md:flex-row md: justify-between md: items-center gap-2 transition-colors duration-500 ${
            product.quantity <= product.minStock
              ? "bg-red-100 border-red-200 animate-pulse" // stock faible
              : "bg-green-50 border-green-200"            // stock normal doux
          }`}
        >
          {/* Nom et quantité */}
          <div>
            <p className="font-medium text-gray-800">{product.name}</p>
            <p className="text-sm text-gray-600">{product.quantity} unités</p>
          </div>
          {/* Savoir combien vaut chaque produit */}
          <p className="text-xs text-gray-500"> Valeur : {(product.price * product.quantity). toLocaleString()} FCFA</p>

          {/* Status, prix et boutons */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-700">
              {product.quantity <= product.minStock ? "⚠️ Stock faible" : "Stock normal"}
            </span>

            {/* Prix */}
            <span className="text-sm text-gray-800 font-semibold bg-gray-100 px-2 py-1 rounded">
              {product.price.toLocaleString()} FCFA
            </span>

            {/* Boutons */}
            <button
              onClick={() => updateQuantity(product.id, 1)}
              className="bg-green-400 text-white px-2 py-1 rounded text-sm hover:bg-green-500 transition-colors flex flex-wrap gap-2"
            >
              +
            </button>
            <button
              onClick={() => updateQuantity(product.id, -1)}
              className="bg-yellow-400 text-white px-2 py-1 rounded text-sm hover:bg-yellow-500 transition-colors flex flex-wrap gap-2"
            >
              -
            </button>
            <button
              onClick={() => deleteProduct(product.id)}
              className="bg-red-400 text-white px-2 py-1 rounded text-sm hover:bg-red-500 transition-colors flex flex-wrap gap-2"
            >
              Supprimer
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProductList;