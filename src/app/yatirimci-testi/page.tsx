"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

const questions = [
  {
    dimension: "Dalgalanma",
    context: "Bir haftada %18 gerileme",
    question: "Portföyün son bir haftada %18 düştü. İlk refleksin hangisine daha yakın?",
    options: [
      "Pozisyonu kapatıp yeniden netlik oluşmasını beklerim.",
      "Bir bölümünü azaltır, kalanını izlemeye devam ederim.",
      "Başlangıçtaki planımı kontrol eder, şimdilik değişiklik yapmam.",
      "Fiyatı yeniden değerlendirir, uygunsa kademeli ekleme düşünürüm.",
    ],
  },
  {
    dimension: "Belirsizlik",
    context: "Birbiriyle çelişen bilgiler",
    question: "Takip ettiğin şirket hakkında iki güvenilir fakat farklı analiz okudun. Nasıl ilerlersin?",
    options: [
      "Karar vermeyi erteler, daha fazla netlik beklerim.",
      "Pozisyonu küçültür, yeni bilgileri takip ederim.",
      "Kendi yatırım tezimi yeniden kontrol ederim.",
      "Belirsizliği doğal kabul eder, kademeli hareket ederim.",
    ],
  },
  {
    dimension: "Sosyal etki",
    context: "Piyasanın konuştuğu bir fırsat",
    question: "Bir varlık kısa sürede %35 yükseldi ve çevrendeki herkes ondan söz ediyor. Sana en yakın tepki hangisi?",
    options: [
      "Hareket devam ederken fırsatı kaçırmamak isterim.",
      "Küçük bir pozisyonla süreci içeriden izlerim.",
      "Kendi karar koşullarım oluşana kadar beklerim.",
      "Gündemden uzaklaşıp daha önce belirlediğim listeme dönerim.",
    ],
  },
  {
    dimension: "Kazançla ilişki",
    context: "Beklenenden hızlı yükseliş",
    question: "Uzun süredir taşıdığın bir pozisyon beklediğinden hızlı şekilde %25 yükseldi. Ne yapmaya yakın hissedersin?",
    options: [
      "Kazancı netleştirmek için pozisyonu kapatırım.",
      "Bir bölümünde kâr alır, kalanını taşırım.",
      "Tezim ve hedefim değişmediyse pozisyonu korurum.",
      "Hareketin gücünü teyit edersem pozisyonu artırabilirim.",
    ],
  },
  {
    dimension: "Sabır",
    context: "Altı aylık yatay dönem",
    question: "Yatırım tezin değişmedi ancak pozisyonun altı aydır neredeyse aynı seviyede. Bu durum sende ne uyandırır?",
    options: [
      "Daha hareketli bir fırsata geçme isteği duyarım.",
      "Pozisyonu azaltıp bir kısmını izlemeye bırakırım.",
      "Tezim geçerliyse zaman tanımaya devam ederim.",
      "Sakin dönemi kademeli birikim için kullanabilirim.",
    ],
  },
  {
    dimension: "Araştırma ritmi",
    context: "Sınırlı zamanda karar",
    question: "İlgini çeken bir fırsat var fakat kapsamlı araştırma için zamanın sınırlı. Nasıl bir yol seçersin?",
    options: [
      "Güvendiğim bir uzmanın özetini temel alırım.",
      "Birkaç kritik metriğe bakarak çerçeve oluştururum.",
      "Derinlemesine inceleyene kadar kararı ertelerim.",
      "Küçük bir pozisyon açar, izlerken öğrenirim.",
    ],
  },
  {
    dimension: "Likidite",
    context: "Yaklaşan nakit ihtimali",
    question: "Önümüzdeki altı ay içinde nakde ihtiyaç duyma ihtimalin var. Portföyüne nasıl yaklaşırsın?",
    options: [
      "İhtiyaç duyabileceğim tutarı tamamen ayrı tutarım.",
      "Likiditesi yüksek varlıkların ağırlığını artırırım.",
      "Portföyü korur, acil durum payımı yeniden gözden geçiririm.",
      "Gerekirse o günkü koşullarda satış yapmayı kabul ederim.",
    ],
  },
  {
    dimension: "Referans noktası",
    context: "Geride bırakılan fiyat",
    question: "Sattığın bir varlık kısa süre sonra yükselmeye devam etti. Sonraki kararını en çok ne belirler?",
    options: [
      "Hareket uzaklaşmadan yeniden dahil olmak isterim.",
      "Eski satış fiyatıma yaklaşmasını beklerim.",
      "Önceki işlemden bağımsız yeni bir değerleme yaparım.",
      "Zihinsel yük oluşturmaması için bir süre takipten çıkarırım.",
    ],
  },
  {
    dimension: "Özgüven",
    context: "Üç başarılı kararın ardından",
    question: "Arka arkaya üç yatırım kararın beklentine uygun sonuçlandı. Bir sonraki adımın nasıl etkilenir?",
    options: [
      "Daha büyük pozisyon almak konusunda rahat hissederim.",
      "Aynı süreç ve pozisyon büyüklüğüyle devam ederim.",
      "Kazancı korumak için bir süre daha düşük risk alırım.",
      "Sonuçlarda şansın ve sürecin payını ayrı ayrı incelerim.",
    ],
  },
  {
    dimension: "Disiplin",
    context: "Plan dışı sert piyasa hareketi",
    question: "Piyasada planında olmayan ani ve güçlü bir hareket başladı. Sana en yakın yaklaşım hangisi?",
    options: [
      "Yeni koşullara hızlıca uyum sağlarım.",
      "Kısmi bir adım atar, kalan karar için gözlem yaparım.",
      "Planımdaki koşullar oluşmadan hareket etmem.",
      "Piyasa rejimi değiştiyse planımı baştan çerçevelerim.",
    ],
  },
] as const;

const strengths = [
  ["Denge kurma", "Fırsat ile korunma ihtiyacını aynı çerçevede değerlendirebilirsin."],
  ["Bağlamı okuma", "Tek bir fiyat hareketi yerine kararın arkasındaki koşullara bakarsın."],
  ["Planlı esneklik", "Fikrini korurken yeni bilgiye alan açabilirsin."],
] as const;

const watchPoints = [
  ["Karar eşiği", "Fazla bilgi arayışı bazı anlarda netliği geciktirebilir."],
  ["Kazanç sonrası tempo", "Olumlu sonuçlardan sonra karar ritmini korumak önemli olabilir."],
  ["Belirsizlikte boyut", "Karardan önce pozisyon büyüklüğünü ayrıca düşünmek denge sağlayabilir."],
] as const;

type Phase = "intro" | "questions" | "result";

function DecisionGlyph() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="34" />
      <path d="M22 53c10-14 19-21 29-21 8 0 15 4 23 13" />
      <path d="M31 64c7-8 13-12 20-12 5 0 10 2 15 7" />
      <circle cx="51" cy="42" r="4" />
    </svg>
  );
}

export default function InvestorProfilePage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array.from({ length: questions.length }, () => null),
  );

  const question = questions[questionIndex];
  const selectedAnswer = answers[questionIndex];
  const progress = ((questionIndex + 1) / questions.length) * 100;

  const selectAnswer = (optionIndex: number) => {
    setAnswers((current) =>
      current.map((answer, index) => (index === questionIndex ? optionIndex : answer)),
    );
  };

  const goForward = () => {
    if (selectedAnswer === null) return;

    if (questionIndex === questions.length - 1) {
      setPhase("result");
      return;
    }

    setQuestionIndex((current) => current + 1);
  };

  const goBack = () => {
    if (questionIndex === 0) {
      setPhase("intro");
      return;
    }

    setQuestionIndex((current) => current - 1);
  };

  const restart = () => {
    setAnswers(Array.from({ length: questions.length }, () => null));
    setQuestionIndex(0);
    setPhase("intro");
  };

  return (
    <div className="investor-profile-page">
      <header className="investor-profile-header">
        <Link className="investor-profile-brand" href="/" aria-label="EkoRota ana sayfa">
          <BrandMark />
          <span>EkoRota</span>
        </Link>
        <div className="investor-profile-header-copy">
          <span aria-current="page">Yatırımcı Testi</span>
          <i aria-hidden="true" />
          <span>Deneyim önizlemesi</span>
        </div>
        <div className="investor-profile-tools">
          <ThemeToggle className="investor-profile-theme-toggle" />
          <Link href="/dashboard">Dashboard&apos;a dön</Link>
        </div>
      </header>

      {phase === "intro" ? (
        <main className="investor-intro investor-stage" key="intro">
          <div className="investor-intro-visual"><DecisionGlyph /></div>
          <span className="investor-eyebrow">Kararlarının ardındaki ritmi keşfet</span>
          <h1>Piyasayı değil,<br /><em>kendini okumaya başla.</em></h1>
          <p>
            Gerçek yatırım anlarında verdiğin kararlar, rakamlardan daha fazlasını anlatır.
            Bu kısa deneyim, belirsizlikle ve fırsatlarla kurduğun ilişkiyi görünür hale getirir.
          </p>
          <div className="investor-intro-meta" aria-label="Deneyim bilgileri">
            <span><strong>10</strong> karar anı</span>
            <span><strong>3–4</strong> dakika</span>
            <span><strong>Tek</strong> doğru yok</span>
          </div>
          <button className="investor-primary-action" type="button" onClick={() => setPhase("questions")}>
            Kendimi keşfetmeye başla <span aria-hidden="true">→</span>
          </button>
          <small>İlk içgüdün yeterli. Hiçbir yanıt doğru veya yanlış değil.</small>
        </main>
      ) : null}

      {phase === "questions" ? (
        <main className="investor-question-shell">
          <div className="investor-progress">
            <button type="button" onClick={goBack}>← <span>Geri</span></button>
            <div
              className="investor-progress-track"
              role="progressbar"
              aria-label="Yatırım karakteri ilerlemesi"
              aria-valuemin={1}
              aria-valuemax={questions.length}
              aria-valuenow={questionIndex + 1}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <strong>{questionIndex + 1} <span>/ {questions.length}</span></strong>
          </div>

          <section className="investor-question investor-stage" key={questionIndex} aria-labelledby="investor-question-title">
            <div className="investor-question-copy">
              <div className="investor-question-glyph"><DecisionGlyph /></div>
              <span className="investor-eyebrow">{question.dimension} · {question.context}</span>
              <h1 id="investor-question-title">{question.question}</h1>
              <p>En ideal görüneni değil, gerçek hayatta sana en yakın gelen davranışı seç.</p>
            </div>

            <div className="investor-options" aria-label="Karar seçenekleri">
              {question.options.map((option, optionIndex) => (
                <button
                  className={selectedAnswer === optionIndex ? "is-selected" : ""}
                  type="button"
                  aria-pressed={selectedAnswer === optionIndex}
                  onClick={() => selectAnswer(optionIndex)}
                  key={option}
                >
                  <span>{String.fromCharCode(65 + optionIndex)}</span>
                  <strong>{option}</strong>
                  <i aria-hidden="true" />
                </button>
              ))}

              <div className="investor-question-action">
                <span>Kararını değiştirebilirsin.</span>
                <button className="investor-primary-action" type="button" disabled={selectedAnswer === null} onClick={goForward}>
                  {questionIndex === questions.length - 1 ? "Karar DNA’mı gör" : "Devam et"}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      ) : null}

      {phase === "result" ? (
        <main className="investor-result investor-stage" key="result">
          <section className="investor-result-hero" aria-labelledby="investor-result-title">
            <div className="investor-result-seal">
              <DecisionGlyph />
              <span>Hazır</span>
            </div>
            <div>
              <span className="investor-eyebrow">10 karar anının ardından</span>
              <h1 id="investor-result-title">Karar DNA&apos;n Hazır.</h1>
              <p>Yatırım karakterin</p>
              <strong>Dengeli Stratejist</strong>
              <p className="investor-result-summary">
                Karar verirken tek bir sinyale yaslanmıyor, fırsat kadar dengeyi de önemsiyorsun.
                Belirsizlikte hemen uzaklaşmak yerine bağlamı kurmaya çalışıyor; planını korurken
                yeni bilgiye alan açıyorsun.
              </p>
            </div>
          </section>

          <section className="investor-result-story" aria-label="Yatırım karakteri özeti">
            <div className="investor-trait-column">
              <div className="investor-result-heading">
                <span>Güçlü yönlerin</span>
                <strong>Karar verirken seni taşıyan eğilimler</strong>
              </div>
              <div className="investor-trait-list">
                {strengths.map(([title, copy], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div><h2>{title}</h2><p>{copy}</p></div>
                  </article>
                ))}
              </div>
            </div>

            <div className="investor-trait-column investor-trait-column--watch">
              <div className="investor-result-heading">
                <span>Dikkat alanların</span>
                <strong>Karar kaliteni koruyacak küçük hatırlatmalar</strong>
              </div>
              <div className="investor-trait-list">
                {watchPoints.map(([title, copy], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div><h2>{title}</h2><p>{copy}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="investor-dashboard-preview" aria-labelledby="personalized-dashboard-title">
            <div className="investor-dashboard-preview-copy">
              <span className="investor-eyebrow">Temsilî kişiselleştirme</span>
              <h2 id="personalized-dashboard-title">Dashboard&apos;un artık sana göre değişecek.</h2>
              <p>
                Gelişmeler aynı kalır. EkoRota, bundan sonra hangi bilginin senin için önce
                gelmesi gerektiğini yatırım karakterine göre düzenler.
              </p>
              <dl>
                <div><dt>Öncelik</dt><dd>Dengeli büyüme</dd></div>
                <div><dt>Uyarı dili</dt><dd>Sakin ve bağlamsal</dd></div>
                <div><dt>Karar alanı</dt><dd>Plan uyumu önde</dd></div>
              </dl>
            </div>

            <div className="investor-dashboard-mock" aria-label="Kişiselleştirilmiş Dashboard temsili">
              <div className="investor-mock-topline">
                <span>Günlük görünüm</span>
                <span>Dengeli Stratejist</span>
              </div>
              <div className="investor-mock-brief">
                <span>Bugün senin için önemli</span>
                <strong>Büyüme fırsatlarını izlerken plan uyumunu koru.</strong>
                <p>Hareketin gücünden önce karar koşullarının hâlâ geçerli olup olmadığını kontrol et.</p>
              </div>
              <div className="investor-mock-signals">
                <div><span>Risk ritmi</span><strong>Kontrollü</strong></div>
                <div><span>Zaman odağı</span><strong>Orta–uzun</strong></div>
                <div><span>Bilgi filtresi</span><strong>Bağlam</strong></div>
              </div>
            </div>
          </section>

          <div className="investor-result-actions">
            <Link className="investor-primary-action" href="/dashboard">Kişiselleştirilmiş Dashboard&apos;u Aç <span>→</span></Link>
            <button type="button" onClick={restart}>Deneyimi yeniden başlat</button>
            <small>Bu sürümde profil sonucu ve kişiselleştirme temsilidir; yatırım tavsiyesi değildir.</small>
          </div>
        </main>
      ) : null}
    </div>
  );
}
