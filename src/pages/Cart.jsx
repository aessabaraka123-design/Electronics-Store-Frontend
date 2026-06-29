import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function Cart() {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const res = await api.get('/cart');
            setItems(res.data.items);
            setTotal(res.data.total);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (id, quantity) => {
        try {
            await api.put(`/cart/${id}`, { quantity });
            fetchCart();
        } catch (error) {
            console.error(error);
        }
    };

    const removeItem = async (id) => {
        try {
            await api.delete(`/cart/${id}`);
            fetchCart();
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="loading">جاري التحميل...</div>;

    return (
        <div dir="rtl">
            <Navbar />
            <div className="cart-container">
                <h2>سلة التسوق</h2>
                {items.length === 0 ? (
                    <div className="empty-cart">
                        <p>السلة فارغة</p>
                        <button onClick={() => navigate('/')}>تسوق الآن</button>
                    </div>
                ) : (
                    <>
                        {items.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.product.thumbnail ?? '/placeholder.png'} alt={item.product.name} />
                                <div className="cart-item-info">
                                    <h3>{item.product.name}</h3>
                                    <p>${item.product.price}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>
                                <button className="remove-btn" onClick={() => removeItem(item.id)}>حذف</button>
                            </div>
                        ))}
                        <div className="cart-total">
                            <h3>المجموع: ${total}</h3>
                            <button onClick={() => navigate('/orders')}>إتمام الطلب</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Cart;