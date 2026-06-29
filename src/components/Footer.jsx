import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer dir="rtl" className="footer">
            <div className="footer-container">

                <div className="footer-section">
                    <h3>🛒 متجر الأجهزة</h3>
                    <p>أفضل الأجهزة الإلكترونية بأفضل الأسعار</p>
                </div>

                <div className="footer-section">
                    <h4>روابط سريعة</h4>
                    <ul>
                        <li><Link to="/">الرئيسية</Link></li>
                        <li><Link to="/products">كل المنتجات</Link></li>
                        <li><Link to="/cart">السلة</Link></li>
                        <li><Link to="/orders">طلباتي</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>تواصل معنا</h4>
                    <ul>
                        <li>📧 store@example.com</li>
                        <li>📞 +970 59 000 0000</li>
                        <li>📍 غزة ، فلسطين</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>ضمانات التسوق</h4>
                    <ul>
                        <li>✅ منتجات أصلية</li>
                        <li>🚚 توصيل سريع</li>
                        <li>🔄 إرجاع مجاني</li>
                        <li>🔒 دفع آمن</li>
                    </ul>
                </div>

            </div>
            <div className="footer-bottom">
                <p>© 2026 متجر الأجهزة - جميع الحقوق محفوظة</p>
            </div>
        </footer>
    );
}

export default Footer;