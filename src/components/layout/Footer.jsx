import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer-v2">
      <div className="footer-v2-inner">
        <div className="footer-col">
          <h4>关于我们</h4>
          <p>书香流转是专注于校园二手书循环利用的平台，致力于让每一本好书都能找到下一位读者。</p>
        </div>
        <div className="footer-col">
          <h4>帮助中心</h4>
          <Link to="/">购物指南</Link>
          <Link to="/">卖书流程</Link>
          <Link to="/">退换政策</Link>
          <Link to="/">常见问题</Link>
        </div>
        <div className="footer-col">
          <h4>联系客服</h4>
          <p>📧 service@bookmarket.cn</p>
          <p>📞 400-888-6666</p>
          <p>🕐 周一至周日 9:00-21:00</p>
        </div>
        <div className="footer-col">
          <h4>关注我们</h4>
          <div className="footer-qr">📱 扫码下载APP</div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 书香流转 BookMarket - 校园二手书交易平台</p>
      </div>
    </footer>
  );
}
