import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
function ProductDetails() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [related, setRelated] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [addingToCart, setAddingToCart] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchProduct();
    }, [slug]);

    const fetchProduct = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/products/${slug}`);
            setProduct(res.data.data);
            setRelated(res.data.related);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async () => {
        const token = localStorage.getItem('token');
        if (!token) { navigate('/login'); return; }
        setAddingToCart(true);
        try {
            await api.post('/cart', { product_id: product.id, quantity });
            setMessage('تم إضافة المنتج للسلة ✅');
        } catch (error) {
            setMessage('حدث خطأ، حاول مجدداً');
        } finally {
            setAddingToCart(false);
        }
    };

    if (loading) return <div className="loading">جاري التحميل...</div>;
    if (!product) return <div>المنتج غير موجود</div>;

    return (
        <div dir="rtl">
            <Navbar />
            <div className="product-details-container">
                <div className="product-details">
                    <img src={product.thumbnail ?? 'https://via.placeholder.com/300?text=No+Image'} alt={product.name} />
                    <div className="product-info">
                        <h1>{product.name}</h1>
                        <p className="brand">{product.brand}</p>
                        <div className="price-section">
                            {product.sale_price ? (
                                <>
                                    <span className="sale-price">${product.sale_price}</span>
                                    <span className="original-price">${product.price}</span>
                                    <span className="discount">-{product.discount_percent}%</span>
                                </>
                            ) : (
                                <span className="price">${product.price}</span>
                            )}
                        </div>
                        <p className="rating">⭐ {product.rating_avg} ({product.rating_count} تقييم)</p>
                        <p className="description">{product.description}</p>

                        {product.specs && (
                            <div className="specs">
                                <h3>المواصفات</h3>
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key} className="spec-row">
                                        <span className="spec-key">{key}</span>
                                        <span className="spec-value">{value}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="add-to-cart">
                            <div className="quantity-control">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(q => Math.min(10, q + 1))}>+</button>
                            </div>
                            <button className="add-btn" onClick={addToCart} disabled={addingToCart}>
                                {addingToCart ? 'جاري الإضافة...' : 'أضف للسلة 🛒'}
                            </button>
                        </div>
                        {message && <p className="cart-message">{message}</p>}
                    </div>
                </div>

                <div className="reviews-section">
                    <h2>التقييمات</h2>
                    {product.reviews?.length === 0 ? (
                        <p>لا يوجد تقييمات بعد</p>
                    ) : (
                        product.reviews?.map(review => (
                            <div key={review.id} className="review-card">
                                <div className="review-header">
                                    <span className="reviewer-name">{review.user?.name}</span>
                                    <span>{'⭐'.repeat(review.rating)}</span>
                                </div>
                                <p>{review.comment}</p>
                            </div>
                        ))
                    )}
                </div>

                {related.length > 0 && (
                    <div className="related-section">
                        <h2>منتجات مشابهة</h2>
                        <div className="products-grid">
                            {related.map(p => (
                                <div key={p.id} className="product-card"
                                    onClick={() => navigate(`/product/${p.slug}`)}>
                                    <img src={p.thumbnail ?? 'https://via.placeholder.com/200?text=No+Image'} alt={p.name} />
                                    <h3>{p.name}</h3>
                                    <p className="price">${p.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
             <Footer />
        </div>
    );
}

export default ProductDetails;