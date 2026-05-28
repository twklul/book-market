import { Link } from 'react-router-dom';

const CATEGORIES = [
  { key: '教材', icon: '📗', label: '教材教辅', color: '#2c6e49' },
  { key: '文学', icon: '📖', label: '文学小说', color: '#e76f51' },
  { key: '计算机', icon: '💻', label: '计算机', color: '#4a6fa5' },
  { key: '外语', icon: '🌍', label: '外语学习', color: '#6c8ebf' },
  { key: '考研资料', icon: '📝', label: '考研考公', color: '#f4a261' },
  { key: '经济', icon: '📊', label: '经管励志', color: '#2c6e49' },
  { key: '历史', icon: '🏛️', label: '历史人文', color: '#e76f51' },
  { key: '科学', icon: '🔬', label: '科学科普', color: '#4a6fa5' },
  { key: '哲学', icon: '💭', label: '哲学心理', color: '#6c8ebf' },
  { key: '生活', icon: '🏠', label: '生活休闲', color: '#f4a261' },
  { key: '其他', icon: '📦', label: '更多分类', color: '#999' },
];

export default function CategoryEntry() {
  return (
    <section className="section">
      <h3 className="section-title">分类浏览</h3>
      <div className="category-grid">
        {CATEGORIES.map(c => (
          <Link key={c.key} to={`/?category=${c.key}`} className="category-item">
            <span className="category-icon" style={{ background: c.color }}>{c.icon}</span>
            <span className="category-label">{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
