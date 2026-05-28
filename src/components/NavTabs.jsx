const CATEGORIES = ['all', '文学', '社科', '教材', '计算机', '外语', '生活', '历史', '哲学', '科学', '经济', '其他'];
const LABELS = CATEGORIES.reduce((acc, c) => { acc[c] = c === 'all' ? '全部' : c; return acc; }, {});

export default function NavTabs({ current, onChange }) {
  return (
    <nav className="nav-tabs">
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          className={`tab${current === cat ? ' active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {LABELS[cat]}
        </button>
      ))}
    </nav>
  );
}
