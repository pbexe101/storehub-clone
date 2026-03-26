import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h4 className="footer-logo">StoreHub</h4>
          <p className="footer-desc">
            โซลูชัน POS และการขายออนไลน์แบบครบวงจรที่จะช่วยให้ธุรกิจของคุณเติบโตได้เร็วยิ่งขึ้น
          </p>
        </div>
        <div className="footer-col">
          <h5 className="footer-title">โซลูชัน</h5>
          <ul className="footer-links">
            <li><a href="#">ร้านอาหาร</a></li>
            <li><a href="#">ค้าปลีก</a></li>
            <li><a href="#">POS System</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5 className="footer-title">ทรัพยากร</h5>
          <ul className="footer-links">
            <li><a href="#">บล็อก</a></li>
            <li><a href="#">ช่วยเหลือ</a></li>
            <li><a href="#">ราคา</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5 className="footer-title">ติดต่อเรา</h5>
          <ul className="footer-links">
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Line Official</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 StoreHub Clone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
