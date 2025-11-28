import React, { useState } from "react";

export default function News() {
  const [showAll, setShowAll] = useState(false);

  const newsList = [
  {
    title: "Україна вийшла у плей-офф ЧС-2026 обігравши Ісландію 2:0",
    text: "Збірна України здобула вирішальну перемогу в груповому етапі та забезпечила собі місце в плей-офф чемпіонату світу 2026.",
    img: "/images/news_photo_1.jpg"
  },
  {
    title: "Збірна України опустилась на одну позицію в рейтингу FIFA",
    text: "Оновлений рейтинг FIFA показав падіння збірної України на одну позицію — тепер команда знаходиться на 28-му місці.",
    img: "/images/news_photo_2.jpg"
  },
  {
    title: "Жеребкування плей-офф Європи ЧС-2026: Україна зустріне Швецію",
    text: "У Женеві відбулося жеребкування плей-офф кваліфікації для чемпіонату світу-2026 — Україна потрапила у сітку проти Швеції.",
    img: "/images/news_photo_3.jpg"
  },
  {
    title: "Жеребкування 1/4 фіналу Кубка України сезону 2025/26 призначено на 28 листопада",
    text: "Офіційно оголошено дату жеребкування чвертьфіналу Кубка України 2025/26 — 28 листопада о 13:00 в Києві.",
    img: "/images/news_photo_4.jpg"
  },
  {
    title: "Матч Франція – Україна відбувся через 10 років після терактів у Парижі",
    text: "Збірна Франції та команди України провели матч саме у день десятиріччя терактів у Парижі, що додало особливого символізму грі.",
    img: "/images/news_photo_5.jpg"
  }
];


  const visibleNews = showAll ? newsList : newsList.slice(0, 3);

  return (
    <div className="news-wrapper">
      <h1 className="news-title">Останні новини футболу</h1>

      <div className="news-grid">
        {visibleNews.map((news, index) => (
          <div className="news-card" key={index}>
            <img src={news.img} alt={news.title} />
            <div className="card-content">
              <h3>{news.title}</h3>
              <p>{news.text}</p>
              <button className="card-btn">Детальніше</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        {!showAll ? (
          <button onClick={() => setShowAll(true)} className="card-btn" style={{ padding: "10px 20px" }}>
            Показати більше
          </button>
        ) : (
          <button onClick={() => setShowAll(false)} className="card-btn" style={{ padding: "10px 20px" }}>
            Згорнути
          </button>
        )}
      </div>
    </div>
  );
}
