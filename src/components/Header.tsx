import './Header.css';

const Header = () => {
  return (
    <header className="main-header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-text">StoreHub</span>
        </div>
        <nav className="nav-menu">
          <a href="#" className="nav-link">ฟีเจอร์</a>
          <a href="#" className="nav-link">ราคา</a>
          <a href="#" className="nav-link">บล็อก</a>
          <a href="#" className="nav-link">เข้าสู่ระบบ</a>
          <button className="cta-button">ทดลองใช้ฟรี</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
