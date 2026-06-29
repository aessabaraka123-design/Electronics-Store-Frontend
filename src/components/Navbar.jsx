import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [showCategories, setShowCategories] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        api.get('/categories').then(res => setCategories(res.data.data));
        if (user) {
            api.get('/cart').then(res => setCartCount(res.data.count));
        }
    }, [user]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav dir="rtl" className="navbar">
            {/* اللوغو */}
            <div className="navbar-brand">
                <Link to="/">🛒 متجر الأجهزة</Link>
            </div>

            {/* الفئات */}
            <div className="navbar-categories"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}>
                <button className="categories-btn">الأجهزة ▾</button>
                {showCategories && (
                    <div className="categories-dropdown">
                        {categories.map(cat => (
                            <Link
                                key={cat.id}
                                to={`/products?category=${cat.id}`}
                                className="category-item">
                                <span>{cat.icon}</span>
                                <span>{cat.name}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* الروابط */}
            <div className="navbar-links">
                <Link to="/">الرئيسية</Link>
                <Link to="/products">كل المنتجات</Link>
            </div>

            {/* الأيقونات */}
            <div className="navbar-auth">
                <Link to="/cart" className="cart-icon">
                    🛒 {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
                {user ? (
                    <>
                        <span className="user-name">👤 {user.name}</span>
                        <Link to="/orders">طلباتي</Link>
                        <button onClick={handleLogout}>خروج</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">دخول</Link>
                        <Link to="/register" className="register-btn">حساب جديد</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;