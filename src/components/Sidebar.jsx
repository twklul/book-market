const CONDITIONS = ['全新', '九成新', '七成新', '五成新'];

export default function Sidebar({ filters, onFilterChange, onReset }) {
  const handleConditionChange = (condition, checked) => {
    const next = checked
      ? [...filters.conditions, condition]
      : filters.conditions.filter(c => c !== condition);
    onFilterChange({ ...filters, conditions: next });
  };

  return (
    <aside className="sidebar">
      <div className="filter-section">
        <h3>价格筛选</h3>
        <div className="price-filter">
          <input
            type="number"
            placeholder="最低价"
            min="0"
            value={filters.priceMin ?? ''}
            onChange={(e) => onFilterChange({ ...filters, priceMin: e.target.value })}
          />
          <span>—</span>
          <input
            type="number"
            placeholder="最高价"
            min="0"
            value={filters.priceMax ?? ''}
            onChange={(e) => onFilterChange({ ...filters, priceMax: e.target.value })}
          />
          <button className="btn-small" onClick={() => onFilterChange({ ...filters })}>确定</button>
        </div>
      </div>
      <div className="filter-section">
        <h3>品相筛选</h3>
        {CONDITIONS.map(c => (
          <label key={c}>
            <input
              type="checkbox"
              className="condition-filter"
              value={c}
              checked={filters.conditions.includes(c)}
              onChange={(e) => handleConditionChange(c, e.target.checked)}
            />
            {' '}{c}
          </label>
        ))}
      </div>
      <div className="filter-section">
        <h3>排序方式</h3>
        <select
          value={filters.sort}
          onChange={(e) => onFilterChange({ ...filters, sort: e.target.value })}
        >
          <option value="default">默认排序</option>
          <option value="price-asc">价格从低到高</option>
          <option value="price-desc">价格从高到低</option>
          <option value="newest">最新发布</option>
        </select>
      </div>
      <button className="btn-outline" onClick={onReset}>重置筛选</button>
    </aside>
  );
}
