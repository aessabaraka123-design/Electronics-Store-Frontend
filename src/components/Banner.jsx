import { useNavigate } from 'react-router-dom';

function Banner() {
    const navigate = useNavigate();

    return (
        <div className="banner" dir="rtl">
            <div className="banner-content">
                <h1>عطر فواح طول اليوم</h1>
                <p>اكتشف أحدث الأجهزة الإلكترونية بأفضل الأسعار</p>
                <div className="banner-buttons">
                    <button onClick={() => navigate('/products')} className="btn-primary">
                        تسوق الآن
                    </button>
                    <button onClick={() => navigate('/products?sort=newest')} className="btn-secondary">
                        العروض الجديدة
                    </button>
                </div>
            </div>
            <div className="banner-features">
                <div className="feature">
                    <span>🚚</span>
                    <p>توصيل سريع</p>
                </div>
                <div className="feature">
                    <span>✅</span>
                    <p>منتجات أصلية</p>
                </div>
                <div className="feature">
                    <span>🔒</span>
                    <p>دفع آمن</p>
                </div>
                <div className="feature">
                    <span>🔄</span>
                    <p>إرجاع مجاني</p>
                </div>
            </div>
        </div>
    );
}

export default Banner;