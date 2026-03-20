import { useState, useEffect } from "react";
import { initialProducts } from "./data/initialProducts";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import { FaBoxes, FaExclamationTriangle, FaDollarSign } from "react-icons/fa";

function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct) => setProducts((prev) => [...prev, newProduct]);
  const deleteProduct = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));
  const updateQuantity = (id, amount) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + amount } : p
      )
    );

  const lowStockProducts = products.filter((p) => p.quantity <= p.minStock);
  const totalStockValue = products.reduce(
    (total, p) => total + p.quantity * p.price,
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStock = showLowStockOnly ? product.quantity <= product.minStock : true;
    return matchesSearch && matchesStock;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Formulaire ajout produit */}
      <AddProduct addProduct={addProduct} />

      <h1 className="text-2xl font-bold mb-6 text-gray-800">Gestion de stock</h1>

      {/* Dashboard en haut */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Total produits */}
        <div className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <FaBoxes className="text-blue-400 text-3xl" />
          <div>
            <p className="text-sm text-gray-600">Total produits</p>
            <p className="text-xl font-bold transition-all duration-500">{products.length}</p>
          </div>
        </div>

        {/* Stock faible */}
        <div className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <FaExclamationTriangle className="text-red-400 text-3xl" />
          <div>
            <p className="text-sm text-gray-600">Stock faible</p>
            <p className="text-xl font-bold transition-all duration-500">{lowStockProducts.length}</p>
          </div>
        </div>

        {/* Valeur du stock */}
        <div className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <FaDollarSign className="text-green-400 text-3xl" />
          <div>
            <p className="text-sm text-gray-600">Valeur du stock</p>
            <p className="text-xl font-bold transition-all duration-500">
  {totalStockValue.toLocaleString()} FCFA
</p>
          </div>
        </div>
      </div>

      {/* Barre de recherche et filtre */}
      <div className="flex items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded flex-1 focus:ring-2 focus:ring-blue-300"
        />
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            checked={showLowStockOnly}
            onChange={() => setShowLowStockOnly(!showLowStockOnly)}
            className="accent-red-400"
          />
          Stock faible uniquement
        </label>
      </div>

      {/* Liste des produits */}
      <ProductList
        products={filteredProducts}
        deleteProduct={deleteProduct}
        updateQuantity={updateQuantity}
      />
    </div>
  );
}

export default App;