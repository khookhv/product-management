function Dashboard({ products, loading, error }) {

    const totalProducts = products.length;

    const totalCategories = new Set(
        products.map(product => product.category)
    ).size;

    const averagePrice = products.length > 0
        ? products.reduce((total, product) => total + product.price, 0) / products.length
        : 0;

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="dashboard">

            <section className="stats">

                <div className="stat-card">
                    <p>Total Products</p>
                    <h2>{totalProducts}</h2>
                </div>

                <div className="stat-card">
                    <p>Total Categories</p>
                    <h2>{totalCategories}</h2>
                </div>

                <div className="stat-card">
                    <p>Average Price</p>
                    <h2>${averagePrice.toFixed(2)}</h2>
                </div>

            </section>

            <section className="recent-products">
                <h2>Recent Products</h2>
                <p>You have {totalProducts} products in your store.</p>
            </section>

        </div>
    );
}

export default Dashboard;