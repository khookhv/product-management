import {useState, useEffect} from 'react';
import { Routes, Route } from 'react-router-dom';
import Settings from './pages/Settings';
import api from './services/api';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import './style.css'

function App(){

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(()=> {
    
    const getProducts = async ()=>{
      try{
        const response = await api.get('/products');
        setProducts(response.data);
      }
      catch(error){
        setError('Failed to fetch products: ' + error.message);
      }
      finally{
        setLoading(false)
      }
    };
    getProducts()
  },[])

  const handleAddProduct = async (newProduct) => {
    try {
      const response = await api.post('/products', newProduct);
      const productWithId = {
          ...response.data,
          id: Date.now()
      };
      setProducts(prevProducts => [
          ...prevProducts,
          productWithId
      ]);

    } catch (error) {
        console.log('Error adding product:', error.message);
    }
  };

  const [editingProduct, setEditingProduct] = useState(null);

  const handleEditProduct = (product) => {
    setEditingProduct(product);
  };

  const handleUpdateProduct = async (id, updatedProduct) => {
      try {
          await api.put(`/products/${id}`, updatedProduct);
          setProducts(prevProducts =>
              prevProducts.map(product =>
                  product.id === id
                      ? { ...product, ...updatedProduct }
                      : product
              )
          );
          setEditingProduct(null);
      } catch (error) {
          console.log('Error updating product:', error.message);
      }
  };

  const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
        await api.delete(`/products/${id}`);

        setProducts(prevProducts =>
            prevProducts.filter(product => product.id !== id)
        );

    } catch (error) {
        console.log('Error deleting product:', error.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  return(
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Navbar />

          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                products={products}
                loading={loading}
                error={error}
                />
              }
            />

            <Route
              path="/products"
              element={
              <Products
                products={products}
                loading={loading}
                error={error}
                onAddProduct={handleAddProduct}
                onEditProduct={handleEditProduct}
                editingProduct={editingProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                onCancelEdit={handleCancelEdit}
              />
              }
            />

            <Route
              path="/settings"
              element={<Settings />}
            />
        </Routes>
      </main>
    </div>
  );
}

export default App;