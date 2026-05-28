import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    id: 1,
    emoji: '🎓',
    title: '毕业季 · 好书不毕业',
    desc: '学长学姐精选二手教材，低至3折起',
    color: 'linear-gradient(135deg, #2c6e49 0%, #40916c 100%)',
    link: '/?category=教材',
  },
  {
    id: 2,
    emoji: '📚',
    title: '新书上架 · 每日精选',
    desc: '每天更新好书推荐，发现你的下一本读物',
    color: 'linear-gradient(135deg, #e76f51 0%, #f4a261 100%)',
    link: '/',
  },
  {
    id: 3,
    emoji: '♻️',
    title: '旧书回收 · 绿色循环',
    desc: '扫码卖书，一键估价，让知识持续流动',
    color: 'linear-gradient(135deg, #4a6fa5 0%, #6c8ebf 100%)',
    link: '/profile/books',
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(0);

  const goTo = useCallback((i) => {
    setCurrent((i + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 4000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  return (
    <div
      className="banner"
      onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const diff = touchStart - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
      }}
    >
      <div className="banner-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {SLIDES.map(s => (
          <Link key={s.id} to={s.link} className="banner-slide" style={{ background: s.color }}>
            <span className="banner-emoji">{s.emoji}</span>
            <div className="banner-text">
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="banner-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`banner-dot${i === current ? ' active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <button className="banner-arrow banner-arrow-left" onClick={() => goTo(current - 1)}>‹</button>
      <button className="banner-arrow banner-arrow-right" onClick={() => goTo(current + 1)}>›</button>
    </div>
  );
}
