const SERVICES = [
  { icon: '🛡️', title: '正品保障', desc: '平台严格审核，确保每一本书的来源真实可靠' },
  { icon: '🧹', title: '消毒清洁', desc: '每本二手书都经过专业紫外线消毒处理，干净卫生' },
  { icon: '🚚', title: '极速物流', desc: '下单后24小时内发货，支持校园自提免运费' },
  { icon: '♻️', title: '回收服务', desc: '扫码即卖，一键估价，让闲置书籍流转起来' },
];

export default function ServiceHighlight() {
  return (
    <section className="section">
      <h3 className="section-title">平台保障</h3>
      <div className="service-grid">
        {SERVICES.map(s => (
          <div key={s.title} className="service-card">
            <span className="service-icon">{s.icon}</span>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
