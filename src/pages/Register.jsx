import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Register() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        phone: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/register', form);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message ?? 'حدث خطأ، حاول مجدداً');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div dir="rtl" className="auth-container">
            <div className="auth-box">
                <h2>إنشاء حساب</h2>
                {error && <div className="error-msg">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>الاسم</label>
                        <input name="name" type="text" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>البريد الإلكتروني</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>رقم الهاتف</label>
                        <input name="phone" type="text" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>كلمة المرور</label>
                        <input name="password" type="password" value={form.password} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>تأكيد كلمة المرور</label>
                        <input name="password_confirmation" type="password" value={form.password_confirmation} onChange={handleChange} required />
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
                    </button>
                </form>
                <p>عندك حساب؟ <Link to="/login">سجل دخول</Link></p>
            </div>
        </div>
    );
}

export default Register;