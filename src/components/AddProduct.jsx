import { useState } from "react";

function AddProduct({ addProduct }) {
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    minStock: "",
    price: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: form.name,
      quantity: Number(form.quantity),
      minStock: Number(form.minStock),
      price: Number(form.price)
    };

    addProduct(newProduct);

    setForm({
      name: "",
      quantity: "",
      minStock: "",
      price: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-100 rounded">
      <h2 className="font-bold mb-4">Ajouter un produit</h2>

      <input
        type="text"
        name="name"
        placeholder="Nom"
        value={form.name}
        onChange={handleChange}
        className="border p-2 mr-2 mb-2"
        required
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantité"
        value={form.quantity}
        onChange={handleChange}
        className="border p-2 mr-2 mb-2"
        required
      />

      <input
        type="number"
        name="minStock"
        placeholder="Stock minimum"
        value={form.minStock}
        onChange={handleChange}
        className="border p-2 mr-2 mb-2"
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Prix"
        value={form.price}
        onChange={handleChange}
        className="border p-2 mr-2 mb-2"
        required
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Ajouter
      </button>
    </form>
  );
}

export default AddProduct;