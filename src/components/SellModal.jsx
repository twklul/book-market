import { useState } from 'react';
import { useBooks } from '../contexts/BookContext';

const CONDITIONS = ['全新', '九成新', '七成新', '五成新'];
const CATEGORIES = ['文学', '社科', '教材', '计算机', '外语', '生活', '历史', '哲学', '科学', '经济', '其他'];

export default function SellModal({ show, onClose, onSuccess }) {
  const { addBook } = useBooks();
  const [form, setForm] = useState({
    title: '', author: '', isbn: '', category: '',
    condition: '全新', price: '', desc: '', contact: '',
  });

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBook = {
      id: Date.now(),
      title: form.title.trim(),
      author: form.author.trim(),
      isbn: form.isbn.trim(),
      category: form.category,
      condition: form.condition,
      price: parseFloat(form.price),
      desc: form.desc.trim(),
      contact: form.contact.trim(),
      date: new Date().toISOString().split('T')[0],
    };
    addBook(newBook);
    setForm({ title: '', author: '', isbn: '', category: '', condition: '全新', price: '', desc: '', contact: '' });
    onClose();
    onSuccess();
  };

  if (!show) return null;

  return (
    <div className="modal-overlay" style={{ opacity: 1, visibility: 'visible' }} onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <div className="modal">
        <div className="modal-header">
          <h2>发布二手书</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <form className="sell-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>书名 <span className="required">*</span></label>
            <input type="text" value={form.title} onChange={handleChange('title')} required placeholder="请输入书名" />
          </div>
          <div className="form-group">
            <label>作者 <span className="required">*</span></label>
            <input type="text" value={form.author} onChange={handleChange('author')} required placeholder="请输入作者" />
          </div>
          <div className="form-group">
            <label>ISBN</label>
            <input type="text" value={form.isbn} onChange={handleChange('isbn')} placeholder="选填，填写后可显示封面" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>分类 <span className="required">*</span></label>
              <select value={form.category} onChange={handleChange('category')} required>
                <option value="">请选择</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>品相</label>
              <select value={form.condition} onChange={handleChange('condition')}>
                {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>售价 (元) <span className="required">*</span></label>
            <input type="number" value={form.price} onChange={handleChange('price')} required placeholder="请输入售价" min="0" step="0.01" />
          </div>
          <div className="form-group">
            <label>描述</label>
            <textarea value={form.desc} onChange={handleChange('desc')} rows="3" placeholder="简述书籍状况、有无笔记等..." />
          </div>
          <div className="form-group">
            <label>联系方式 <span className="required">*</span></label>
            <input type="text" value={form.contact} onChange={handleChange('contact')} required placeholder="微信/手机号" />
          </div>
          <button type="submit" className="btn-primary btn-full">发布</button>
        </form>
      </div>
    </div>
  );
}
