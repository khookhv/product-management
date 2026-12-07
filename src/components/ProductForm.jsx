import { useState, useEffect } from 'react';

function ProductForm({
    onAddProduct,
    editingProduct,
    onUpdateProduct,
    onCancelEdit
}) {

    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    useEffect(() => {
        if (editingProduct) {
            setTitle(editingProduct.title || '');
            setPrice(editingProduct.price || '');
            setCategory(editingProduct.category || '');
            setDescription(editingProduct.description || '');
            setImage(editingProduct.image || '');
        }
    }, [editingProduct]);

    const resetForm = () => {
        setTitle('');
        setPrice('');
        setCategory('');
        setDescription('');
        setImage('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !price || Number(price) <= 0 ||
            !category.trim() || !image.trim()) {
            alert('Please complete all required fields correctly.');
            return;
        }

        const productData = {
            title: title.trim(),
            price: Number(price),
            category: category.trim(),
            description: description.trim(),
            image: image.trim()
        };

        if (editingProduct) {
            onUpdateProduct(editingProduct.id, productData);
        } else {
            onAddProduct(productData);
        }

        resetForm();
    };

    const handleCancel = () => {
        resetForm();
        onCancelEdit();
    };

    return (
        <div className="product-form">

            <h2>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    min="0.01"
                    step="0.01"
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    type="url"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required
                />

                <div className="form-actions">

                    <button type="submit" className="products-button">
                        {editingProduct ? 'Update Product' : 'Add Product'}
                    </button>

                    {editingProduct && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>
        </div>
    );
}

export default ProductForm;