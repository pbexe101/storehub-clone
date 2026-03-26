import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="article-container">
        <div className="category">New & Trending</div>
        <h1 className="hero-title">
          7 เว็บ ขายของออนไลน์ฟรี สำหรับแม่ค้ามือใหม่ (อัปเดต 2024)
        </h1>
        <div className="meta-info">
          <span className="date">20 มีนาคม 2569</span>
          <span className="separator">•</span>
          <span className="read-time">อ่าน 5 นาที</span>
        </div>
        <p className="hero-intro">
          อยากเริ่มขายของออนไลน์แต่ไม่รู้จะเริ่มที่ไหน? วันนี้เราได้รวบรวม 7 แพลตฟอร์มขายของออนไลน์ฟรีที่ได้รับความนิยมมากที่สุดในไทยมาฝากกันครับ
        </p>
      </div>
    </section>
  );
};

export default Hero;
