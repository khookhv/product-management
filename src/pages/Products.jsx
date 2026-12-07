import { useState } from 'react';
import ProductForm from '../components/ProductForm';

function Products({products, loading, error, onAddProduct, onEditProduct, editingProduct, onUpdateProduct, onDeleteProduct, onCancelEdit}) 
{
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('');

    // Get unique categories
    const categories = [
        ...new Set(products.map(product => product.category))
    ];

    // Filter products
    let filteredProducts = products.filter(product => {

        const matchSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory = category === 'all' ||
            product.category === category;

        return matchSearch && matchCategory;
    });

    // Sort products
    if (sort === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (loading) {
        return (
            <div className="state-container">
                <div className="loader"></div>
                <p>Loading products...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="state-container error-state">
                <h2>Something went wrong!</h2>
                <p>{error}</p>
            </div>
        );
    }

    

    return (
        <div className="products">

            <h1>Products List</h1>

            {/* Search */}
            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Category Filter */}
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="all">All Categories</option>

                {categories.map(cat => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}

            </select>

            {/* Sort */}
            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
            >
                <option value="">Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
            </select>

            {/* Reset */}
            <button
                className='products-button' 
                onClick={() => {
                setSearch('');
                setCategory('all');
                setSort('');
            }}>
                Reset Filters
            </button>

            <ProductForm
                onAddProduct={onAddProduct}
                editingProduct={editingProduct}
                onUpdateProduct={onUpdateProduct}
                onCancelEdit={onCancelEdit}
            />

            <div className="products-grid">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map(product => (

                        <div className="product-card" key={product.id}>

                            <img
                                src={product.image}
                                alt={product.title}
                            />

                            <h3>{product.title}</h3>

                            <p>{product.category}</p>

                            <p><strong>${product.price}</strong></p>
                            <div className="product-actions">
                                <button
                                    className="edit-btn"
                                    onClick={() => onEditProduct(product)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => onDeleteProduct(product.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>

                    ))

                ) : (

                    <div className="empty-state">

                        {products.length === 0 ? (
                            <>
                                <h2>No products yet</h2>
                                <p>Start by adding your first product!</p>
                            </>
                        ) : (
                            <>
                                <h2>No products found</h2>
                                <p>Try changing your search or filters.</p>
                            </>
                        )}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Products;