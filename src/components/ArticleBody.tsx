import './ArticleBody.css';

const platforms = [
  {
    id: 1,
    name: 'Facebook Marketplace',
    description: 'แพลตฟอร์มที่ใหญ่ที่สุดในไทยสำหรับการขายของออนไลน์ฟรี ง่ายต่อการเข้าถึงกลุ่มลูกค้าในพื้นที่ใกล้เคียง',
    img: 'https://placehold.co/800x450?text=Facebook+Marketplace'
  },
  {
    id: 2,
    name: 'Instagram Shopping',
    description: 'เหมาะสำหรับสินค้าแฟชั่นและความงามที่ต้องการเน้นรูปภาพที่สวยงามและดึงดูดสายตา',
    img: 'https://placehold.co/800x450?text=Instagram+Shopping'
  },
  {
    id: 3,
    name: 'Shopee',
    description: 'E-marketplace ยอดนิยมที่มีระบบสนับสนุนการขายและโปรโมชั่นมากมายเพื่อช่วยดึงดูดลูกค้า',
    img: 'https://placehold.co/800x450?text=Shopee'
  }
];

const ArticleBody = () => {
  return (
    <article className="article-body">
      <div className="article-container">
        {platforms.map((platform) => (
          <div key={platform.id} className="platform-section">
            <h2 className="platform-title">{platform.id}. {platform.name}</h2>
            <p className="platform-desc">{platform.description}</p>
            <div className="image-wrapper">
              <img src={platform.img} alt={platform.name} />
            </div>
            {platform.id === 1 && (
              <div className="inline-cta">
                <div className="cta-content">
                  <h3>จัดการร้านค้าอย่างมืออาชีพด้วย StoreHub</h3>
                  <p>ระบบ POS และการขายออนไลน์ที่ครบวงจรในที่เดียว</p>
                  <button className="cta-btn">เรียนรู้เพิ่มเติม</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </article>
  );
};

export default ArticleBody;
