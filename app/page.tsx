export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主選單">
          <a className="brand" href="#top" aria-label="泡泡尾巴寵物洗護首頁">
            <span className="brand-mark" aria-hidden="true">
              泡
            </span>
            <span>泡泡尾巴寵物洗護</span>
          </a>
          <div className="nav-links">
            <a href="#services">服務</a>
            <a href="#process">流程</a>
            <a href="#pricing">價目</a>
            <a href="#booking">預約</a>
          </div>
          <a className="button" href="#booking">
            立即預約
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="泡泡尾巴寵物洗護">
          <div className="hero-inner">
            <div>
              <p className="eyebrow">Pet Grooming Studio</p>
              <h1>泡泡尾巴</h1>
              <p>
                給毛孩一場溫柔、乾淨、沒有壓力的洗護體驗。從基礎洗澡到造型修剪，每一步都照顧皮膚狀態與情緒節奏。
              </p>
              <div className="hero-actions">
                <a className="button" href="#booking">
                  預約洗護時段
                </a>
                <a className="button secondary" href="#pricing">
                  查看價目
                </a>
              </div>
            </div>
            <aside className="quick-panel" aria-label="店家特色">
              <div className="quick-row">
                <span className="quick-icon" aria-hidden="true">
                  01
                </span>
                <div>
                  <strong>一對一照護</strong>
                  <span>不混籠、不趕場，依照毛孩狀態安排洗護節奏。</span>
                </div>
              </div>
              <div className="quick-row">
                <span className="quick-icon" aria-hidden="true">
                  02
                </span>
                <div>
                  <strong>皮毛友善用品</strong>
                  <span>低刺激洗劑與護毛流程，適合敏感肌與幼老犬貓。</span>
                </div>
              </div>
              <div className="quick-row">
                <span className="quick-icon" aria-hidden="true">
                  03
                </span>
                <div>
                  <strong>透明回報</strong>
                  <span>洗護後提供皮膚、耳朵、指甲與毛結狀態提醒。</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="services">
          <div className="section-inner">
            <div className="section-head">
              <h2>乾淨之外，也要讓牠安心。</h2>
              <p>
                每項服務都可以依犬貓體型、毛量、皮膚狀況與個性微調，讓洗護不只是完成清潔，而是一次舒服的照顧。
              </p>
            </div>
            <div className="services-grid">
              <article className="service-card">
                <div>
                  <h3>基礎洗澡</h3>
                  <p>溫水沖洗、雙段清潔、吹乾梳理、腳底毛與肛門腺處理。</p>
                </div>
                <span className="service-chip">日常保養</span>
              </article>
              <article className="service-card">
                <div>
                  <h3>造型美容</h3>
                  <p>依品種、生活習慣與季節修剪，保留可愛也減少打結困擾。</p>
                </div>
                <span className="service-chip">精修造型</span>
              </article>
              <article className="service-card">
                <div>
                  <h3>皮毛護理</h3>
                  <p>針對乾燥、油脂、敏感與換毛期，搭配護毛浴與深層梳理。</p>
                </div>
                <span className="service-chip">舒緩照護</span>
              </article>
              <article className="service-card">
                <div>
                  <h3>犬貓接送</h3>
                  <p>指定區域可安排接送，適合忙碌飼主與不方便外出的家庭。</p>
                </div>
                <span className="service-chip">彈性加購</span>
              </article>
            </div>
          </div>
        </section>

        <section className="band" id="process">
          <div className="section-inner process">
            <div
              className="process-photo"
              role="img"
              aria-label="寵物正在接受洗護"
            />
            <div>
              <div className="section-head">
                <h2>預約到回家，每一步都清楚。</h2>
                <p>
                  我們會先了解毛孩狀況，再安排洗護內容；完成後也會回報本次觀察，方便你持續照顧。
                </p>
              </div>
              <div className="steps">
                <article className="step">
                  <div>
                    <h3>預約諮詢</h3>
                    <p>確認品種、體型、年齡、毛況與是否有皮膚敏感或行為需求。</p>
                  </div>
                </article>
                <article className="step">
                  <div>
                    <h3>到店檢查</h3>
                    <p>檢查耳朵、指甲、毛結與皮膚，必要時先與飼主討論調整方案。</p>
                  </div>
                </article>
                <article className="step">
                  <div>
                    <h3>洗護美容</h3>
                    <p>使用溫和流程完成清潔、吹整、修剪與基礎保養。</p>
                  </div>
                </article>
                <article className="step">
                  <div>
                    <h3>回報照護</h3>
                    <p>提供本次洗護提醒與居家保養建議，讓乾淨維持更久。</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="section-inner">
            <div className="section-head">
              <h2>清楚價目，現場不驚喜。</h2>
              <p>
                先用常見方案掌握預算，再依毛量、毛結、體型與照護細節微調，讓每一隻毛孩都得到剛剛好的安排。
              </p>
            </div>
            <div className="pricing-grid">
              <article className="price-card">
                <h3>小型犬洗澡</h3>
                <div className="price">
                  $600<small>起</small>
                </div>
                <ul>
                  <li>雙段洗淨與基礎吹整</li>
                  <li>剪指甲、清耳朵、剃腳底毛</li>
                  <li>適合 8 公斤以下犬種</li>
                </ul>
              </article>
              <article className="price-card featured">
                <h3>全套美容</h3>
                <div className="price">
                  $1,200<small>起</small>
                </div>
                <ul>
                  <li>洗澡、吹整與全身造型修剪</li>
                  <li>依品種與生活需求溝通造型</li>
                  <li>附洗護後狀態回報</li>
                </ul>
              </article>
              <article className="price-card">
                <h3>貓咪護理</h3>
                <div className="price">
                  $1,000<small>起</small>
                </div>
                <ul>
                  <li>低壓力梳理與局部清潔</li>
                  <li>毛結處理與換毛期護理</li>
                  <li>依貓咪情緒彈性安排</li>
                </ul>
              </article>
              <article className="price-card consult">
                <h3>特殊寵物評估</h3>
                <div className="price">
                  專人<small>報價</small>
                </div>
                <ul>
                  <li>高齡、敏感肌或特殊毛況可先討論</li>
                  <li>依照體型、個性與照護難度安排時間</li>
                  <li>到店前先溝通，讓毛孩更安心</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section>
          <div className="section-inner">
            <div className="section-head">
              <h2>飼主回饋</h2>
              <p>我們最在意的是毛孩願意再來，也讓飼主知道牠被好好對待。</p>
            </div>
            <div className="reviews">
              <article className="review-card">
                <div className="rating" aria-label="5 顆星評價">
                  <span aria-hidden="true">★★★★★</span>
                  <small>5.0</small>
                </div>
                <p>
                  第一次遇到會主動回報皮膚狀況的洗護店，修剪也很自然，回家後毛摸起來很蓬鬆。
                </p>
                <strong>米米的家長</strong>
              </article>
              <article className="review-card">
                <div className="rating" aria-label="5 顆星評價">
                  <span aria-hidden="true">★★★★★</span>
                  <small>5.0</small>
                </div>
                <p>
                  我家狗很怕吹風，店裡願意慢慢來，預約時間也抓得剛好，不會讓狗一直等。
                </p>
                <strong>阿布的家長</strong>
              </article>
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="section-inner">
            <div className="booking-panel">
              <div className="booking-info">
                <div>
                  <p className="eyebrow">Reservation</p>
                  <h2>幫毛孩排一個舒服的洗護時段。</h2>
                </div>
                <p className="booking-copy">
                  留下毛孩狀況與想預約的服務，我們會協助確認合適時段與洗護內容。
                </p>
              </div>
              <form action="#" method="post">
                <label>
                  飼主姓名
                  <input
                    type="text"
                    name="name"
                    placeholder="王小尾"
                    autoComplete="name"
                  />
                </label>
                <label>
                  聯絡電話
                  <input
                    type="tel"
                    name="phone"
                    placeholder="0912-345-678"
                    autoComplete="tel"
                  />
                </label>
                <label>
                  毛孩種類
                  <select name="pet">
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>貓咪</option>
                    <option>其他</option>
                  </select>
                </label>
                <label>
                  想預約服務
                  <select name="service">
                    <option>基礎洗澡</option>
                    <option>全套美容</option>
                    <option>皮毛護理</option>
                    <option>接送服務</option>
                  </select>
                </label>
                <label>
                  預約時段
                  <select name="appointment-time">
                    <option>上午 10:00-12:00</option>
                    <option>下午 13:00-15:00</option>
                    <option>下午 15:00-17:00</option>
                    <option>傍晚 17:00-19:00</option>
                  </select>
                </label>
                <label className="full">
                  備註
                  <textarea
                    name="message"
                    placeholder="可以先告訴我們毛孩年齡、體重、毛況或害怕的事情。"
                  />
                </label>
                <div className="form-actions">
                  <button className="button" type="submit">
                    送出預約需求
                  </button>
                  <span className="form-note">送出後 1 個營業日內回覆確認時段。</span>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <strong>泡泡尾巴寵物洗護</strong>
            <span>© 2026 泡泡尾巴寵物洗護</span>
          </div>
          <div className="footer-contact" aria-label="店家聯絡資訊">
            <span>電話：02-1234-5678</span>
            <span>地址：台北市溫柔路 88 號 1 樓</span>
            <span>營業：週二至週日 10:00-19:00</span>
            <span>Line：@bubbletail</span>
          </div>
        </div>
      </footer>
    </>
  );
}
