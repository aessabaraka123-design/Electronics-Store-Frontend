import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sort, setSort] = useState('newest');
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/categories').then(res => setCategories(res.data.data));
        const categoryId = searchParams.get('category');
        if (categoryId) setSelectedCategory(categoryId);
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory, sort]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = {};
            if (selectedCategory) params.category_id = selectedCategory;
            if (sort) params.sort = sort;
            if (search) params.search = search;
            const res = await api.get('/products', { params });
            setProducts(res.data.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const addToCart = async (e, productId) => {
        e.stopPropagation();
        const token = localStorage.getItem('token');
        if (!token) { navigate('/login'); return; }
        try {
            await api.post('/cart', { product_id: productId, quantity: 1 });
            alert('تم إضافة المنتج للسلة ✅');
        } catch (error) {
            alert('حدث خطأ');
        }
    };

    return (
        <div dir="rtl">
            <Navbar />
            <div className="products-page">

                {/* الفلتر */}
                <div className="filters">
                    <h3>الفئات</h3>
                    <div
                        className={`filter-item ${selectedCategory === '' ? 'active' : ''}`}
                        onClick={() => setSelectedCategory('')}>
                        الكل
                    </div>
                    {categories.map(cat => (
                        <div
                            key={cat.id}
                            className={`filter-item ${selectedCategory == cat.id ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat.id)}>
                            {cat.icon} {cat.name}
                        </div>
                    ))}
                </div>

                {/* المنتجات */}
                <div className="products-content">
                    {/* البحث والترتيب */}
                    <div className="search-bar">
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="ابحث عن منتج..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                            <button type="submit">بحث</button>
                        </form>
                        <select value={sort} onChange={e => setSort(e.target.value)}>
                            <option value="newest">الأحدث</option>
                            <option value="price_asc">السعر: الأقل</option>
                            <option value="price_desc">السعر: الأعلى</option>
                            <option value="rating">الأعلى تقييماً</option>
                            <option value="sales">الأكثر مبيعاً</option>
                        </select>
                    </div>

                    {loading ? (
                        <div className="loading">جاري التحميل...</div>
                    ) : products.length === 0 ? (
                        <div className="no-products">لا يوجد منتجات</div>
                    ) : (
                        <div className="products-grid">
                            {products.map(product => (
                                <div
                                    key={product.id}
                                    className="product-card"
                                    onClick={() => navigate(`/product/${product.slug}`)}>
                                    <img
                                        src={product.thumbnail ?? 'https://via.placeholder.com/200x160?text=No+Image'}
                                        alt={product.name}
                                    />
                                    {product.is_flash_sale && (
                                        <span className="badge-sale">⚡ Sale</span>
                                    )}
                                    <h3>{product.name}</h3>
                                    <p className="brand-small">{product.brand}</p>
                                    {product.sale_price ? (
                                        <div>
                                            <span className="sale-price">${product.sale_price}</span>
                                            <span className="old-price">${product.price}</span>
                                        </div>
                                    ) : (
                                        <p className="price">${product.price}</p>
                                    )}
                                    <p className="rating-small">⭐ {product.rating_avg}</p>
                                    <button onClick={e => addToCart(e, product.id)}>
                                        أضف للسلة 🛒
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
             <Footer />
        </div>
    );
}

export default Products;