import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        shipping_name: '',
        shipping_phone: '',
        shipping_city: '',
        shipping_address: '',
        payment_method: 'cash',
        notes: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await api.post('/orders', form);
            setSuccess('تم إنشاء الطلب بنجاح!');
            fetchOrders();
        } catch (err) {
            setError(err.response?.data?.message ?? 'حدث خطأ');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="loading">جاري التحميل...</div>;

    return (
        <div dir="rtl">
            <Navbar />
            <div className="orders-container">

                {/* فورم الطلب الجديد */}
                <div className="order-form">
                    <h2>إتمام الطلب</h2>
                    {success && <div className="success-msg">{success}</div>}
                    {error && <div className="error-msg">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>الاسم</label>
                            <input name="shipping_name" value={form.shipping_name} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>رقم الهاتف</label>
                            <input name="shipping_phone" value={form.shipping_phone} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>المدينة</label>
                            <input name="shipping_city" value={form.shipping_city} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>العنوان</label>
                            <textarea name="shipping_address" value={form.shipping_address} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>طريقة الدفع</label>
                            <select name="payment_method" value={form.payment_method} onChange={handleChange}>
                                <option value="cash">كاش</option>
                                <option value="card">بطاقة</option>
                                <option value="wallet">محفظة</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>ملاحظات</label>
                            <textarea name="notes" value={form.notes} onChange={handleChange} />
                        </div>
                        <button type="submit" disabled={submitting}>
                            {submitting ? 'جاري الإرسال...' : 'تأكيد الطلب'}
                        </button>
                    </form>
                </div>

                {/* قائمة الطلبات */}
                <div className="orders-list">
                    <h2>طلباتي</h2>
                    {orders.length === 0 ? (
                        <p>لا يوجد طلبات</p>
                    ) : (
                        orders.map(order => (
                            <div key={order.id} className="order-card">
                                <div className="order-header">
                                    <span>#{order.order_number}</span>
                                    <span className={`status status-${order.status}`}>{order.status}</span>
                                </div>
                                <p>المجموع: ${order.total}</p>
                                <p>التاريخ: {new Date(order.created_at).toLocaleDateString('ar')}</p>
                            </div>
                        ))
                    )}
                </div>

            </div>
        </div>
    );
}

export default Orders;