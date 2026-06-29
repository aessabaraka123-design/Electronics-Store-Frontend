import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Banner from '../components/Banner';
function Home() {
    const [featured, setFeatured] = useState([]);
    const [bestSellers, setBestSellers] = useState([]);
    const [flashSale, setFlashSale] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [featuredRes, bestRes, flashRes] = await Promise.all([
                    api.get('/products/featured'),
                    api.get('/products/best-sellers'),
                    api.get('/products/flash-sale'),
                ]);
                setFeatured(featuredRes.data.data);
                setBestSellers(bestRes.data.data);
                setFlashSale(flashRes.data.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="loading">جاري التحميل...</div>;

    return (
        <div dir="rtl">
            <Navbar />
            <Banner />
            <main>
                <section className="section">
                    <h2>مقترحة لك</h2>
                    <div className="products-grid">
                        {featured.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                <section className="section">
                    <h2>الأفضل مبيعاً</h2>
                    <div className="products-grid">
                        {bestSellers.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                {flashSale.length > 0 && (
                    <section className="section flash-sale">
                        <h2>⚡ Flash Sale</h2>
                        <div className="products-grid">
                            {flashSale.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </div>
    );
}

function ProductCard({ product }) {
    const navigate = useNavigate();

    const addToCart = async (e) => {
        e.stopPropagation();
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            const { default: api } = await import('../services/api');
            await api.post('/cart', { product_id: product.id, quantity: 1 });
            alert('تم إضافة المنتج للسلة ✅');
        } catch (error) {
            alert('حدث خطأ');
        }
    };

    return (
        <div className="product-card" onClick={() => navigate(`/product/${product.slug}`)}>
            <img
                src={product.thumbnail ?? 'https://via.placeholder.com/200x160?text=No+Image'}
                alt={product.name}
            />
            <h3>{product.name}</h3>
            {product.sale_price ? (
                <div>
                    <span className="sale-price">${product.sale_price}</span>
                    <span style={{textDecoration:'line-through', color:'#aaa', marginRight:'8px', fontSize:'0.85rem'}}>
                        ${product.price}
                    </span>
                </div>
            ) : (
                <p className="price">${product.price}</p>
            )}
            <button onClick={addToCart}>أضف للسلة 🛒</button>
        </div>
    );
}

export default Home;