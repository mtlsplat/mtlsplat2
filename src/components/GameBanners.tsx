import './GameBanners.css';

const Arrow = () => (
  <svg className="gb-arrow" viewBox="0 0 22 12" fill="none" aria-hidden="true">
    <path
      d="M1 6h19M15.5 1.5 20 6l-4.5 4.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

const Spade = () => (
  <svg className="gb-spade" viewBox="0 0 18 22" aria-hidden="true">
    <path
      d="M9 1.5C6.2 5 2 7.8 2 12c0 2.5 1.8 4.2 4.1 4.2 1.2 0 2.2-.5 2.8-1.3 0 2-.8 3.6-2.2 4.6h4.6c-1.4-1-2.2-2.6-2.2-4.6.6.8 1.6 1.3 2.8 1.3 2.3 0 4.1-1.7 4.1-4.2 0-4.2-4.2-7-7-10.5Z"
      fill="currentColor"
    />
  </svg>
);

const SalonMark = () => (
  <svg className="gb-salon__mark" viewBox="0 0 34 24" fill="none" aria-hidden="true">
    <path
      d="M17 23V9M17 23 4 13.5M17 23l13-9.5M17 23 10.5 4M17 23l6.5-19M1 20h32"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path d="m17 17 4.5-7L17 4l-4.5 6z" fill="currentColor" />
  </svg>
);

const Star = () => (
  <svg className="gb-star" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 0l2.3 7.7L20 10l-7.7 2.3L10 20l-2.3-7.7L0 10l7.7-2.3z" fill="currentColor" />
  </svg>
);

const DecoFan = () => (
  <svg className="gb-salon__fan" viewBox="0 0 320 320" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="0.9">
      <path d="M160 304V206M160 206 26 140M160 206l134-66M160 206 18 206M160 206h284M160 206 64 68M160 206l96-138M160 206 112 44M160 206l48-162" />
      <path d="M60 160A104 104 0 0 1 260 160" strokeWidth="1.2" />
      <path d="M28 188A140 140 0 0 1 292 188" />
      <path d="M160 172l9 19-9 19-9-19z" />
      <path d="M8 206h304" strokeWidth="1.2" />
    </g>
  </svg>
);

const ROSE_PETALS = Array.from({ length: 12 }, (_, index) => index);
const ROSE_TICKS = Array.from({ length: 24 }, (_, index) => index);
const ROSE_PETAL_FILLS = [
  'rgba(164, 67, 82, 0.11)',
  'rgba(54, 142, 126, 0.11)',
  'rgba(115, 82, 170, 0.13)',
];

const RoseWindow = () => (
  <svg className="gb-emmerlaus__rose-svg" viewBox="0 0 440 440" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeLinecap="square">
      <circle cx="220" cy="220" r="216" strokeWidth="1.2" opacity="0.7" />
      <circle cx="220" cy="220" r="202" strokeWidth="0.7" opacity="0.65" />
      <circle cx="220" cy="220" r="166" strokeWidth="1" opacity="0.75" />
      <circle cx="220" cy="220" r="130" strokeWidth="0.7" opacity="0.65" />
      <circle cx="220" cy="220" r="66" strokeWidth="1.2" opacity="0.8" />
      <circle cx="220" cy="220" r="30" strokeWidth="0.7" opacity="0.7" />
      {ROSE_PETALS.map((index) => (
        <g key={index} transform={`rotate(${index * 30} 220 220)`}>
          <path
            d="M220 54C190 92 180 132 220 164C260 132 250 92 220 54Z"
            fill={ROSE_PETAL_FILLS[index % ROSE_PETAL_FILLS.length]}
            strokeWidth="1"
            opacity="0.95"
          />
          <path d="M220 164v36M220 60V36" strokeWidth="0.8" opacity="0.8" />
          <circle cx="220" cy="24" r="4" strokeWidth="0.8" opacity="0.8" />
        </g>
      ))}
      {ROSE_TICKS.map((index) => (
        <g key={index} transform={`rotate(${index * 15} 220 220)`}>
          <path d="M220 200l4.5 8-4.5 8-4.5-8z" strokeWidth="0.7" opacity="0.5" />
        </g>
      ))}
      <path d="M220 196v48M196 220h48M203 203l34 34m0-34-34 34" strokeWidth="0.85" opacity="0.75" />
      <circle cx="220" cy="220" r="10" strokeWidth="0.9" />
    </g>
  </svg>
);

const EMBERS = Array.from({ length: 12 }, (_, index) => index);

export function GameBanners() {
  return (
    <>
      {/* SALON 21 — art-deco blackjack table */}
      <a
        className="gb gb-salon border-b border-black"
        href="./blackjack/"
        aria-label="Jouer à SALON 21 — blackjack 3D après minuit"
      >
        <div className="gb-salon__bg" aria-hidden="true">
          <span className="gb-salon__rays" />
        </div>

        <div className="gb-salon__inner">
          <div className="gb-salon__copy">
            <p className="gb-salon__eyebrow">
              <SalonMark />
              <span className="gb-salon__eyebrow-main">SALON 21</span>
              <span className="gb-salon__eyebrow-rule" aria-hidden="true" />
              <span className="gb-salon__eyebrow-sub">TABLE DE BLACKJACK — MONTRÉAL</span>
            </p>

            <h2 className="gb-salon__title">
              <span>Blackjack en 3D.</span>
              <em>Après minuit.</em>
            </h2>

            <p className="gb-salon__body">
              Cartes en 3D, croupier doré, skyline de Montréal sous la pluie. Six jeux, de vraies
              règles — et uniquement des crédits de jeu.
            </p>

            <dl className="gb-salon__stats">
              <div className="gb-salon__stat">
                <dt>3:2</dt>
                <dd>Blackjack payé</dd>
              </div>
              <div className="gb-salon__stat">
                <dt>17</dt>
                <dd>Le croupier reste sur 17</dd>
              </div>
              <div className="gb-salon__stat">
                <dt>6</dt>
                <dd>Jeux à la table</dd>
              </div>
            </dl>

            <div className="gb-salon__actions">
              <span className="gb-salon__cta">
                <span className="gb-cta-label">Prendre place</span>
                <Arrow />
              </span>
            </div>
          </div>

          <div className="gb-salon__art" aria-hidden="true">
            <DecoFan />
            <figure className="gb-salon__frame">
              <span className="gb-salon__pin gb-salon__pin--tl" />
              <span className="gb-salon__pin gb-salon__pin--tr" />
              <span className="gb-salon__pin gb-salon__pin--bl" />
              <span className="gb-salon__pin gb-salon__pin--br" />
              <div className="gb-salon__frame-inner">
                <picture>
                  <source media="(max-width: 767px)" srcSet="/banners/salon-21-poster-wide.webp" />
                  <img
                    src="/banners/salon-21-poster.webp"
                    alt=""
                    width="640"
                    height="630"
                    decoding="sync"
                  />
                </picture>
                <div className="gb-salon__plate">
                  <Spade />
                  <span className="gb-salon__plate-name">Salon 21</span>
                  <span className="gb-salon__plate-rule" />
                  <span className="gb-salon__plate-sub">Blackjack after dark</span>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </a>

      {/* EMMERLAÜS — candlelit gothic dungeon table */}
      <a
        className="gb gb-emmerlaus border-b border-black"
        href="./emmerlaus/"
        aria-label="Jouer à Emmerlaüs — le duel des mages en 3D"
      >
        <svg className="gb-emmerlaus__defs" aria-hidden="true">
          <defs>
            <clipPath id="gb-emmerlaus-arch-clip" clipPathUnits="objectBoundingBox">
              <path d="M0.5 0C0.58 0.1 0.76 0.16 0.86 0.3C0.95 0.43 0.97 0.7 1 1L0 1C0.03 0.7 0.05 0.43 0.14 0.3C0.24 0.16 0.42 0.1 0.5 0Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="gb-emmerlaus__atmos" aria-hidden="true">
          <div className="gb-emmerlaus__rose">
            <RoseWindow />
          </div>
          <div className="gb-emmerlaus__embers">
            {EMBERS.map((index) => (
              <span key={index} className="gb-emmerlaus__ember" />
            ))}
          </div>
        </div>

        <div className="gb-emmerlaus__inner">
          <div className="gb-emmerlaus__copy">
            <p className="gb-emmerlaus__eyebrow">
              <Star />
              <span className="gb-emmerlaus__eyebrow-main">EMMERLAÜS</span>
              <span className="gb-emmerlaus__eyebrow-rule" aria-hidden="true" />
              <span className="gb-emmerlaus__eyebrow-sub">TABLE DE DONJON — MONTRÉAL</span>
            </p>

            <h2 className="gb-emmerlaus__title">
              <span>Le duel des mages</span>
              <em>en 3D.</em>
            </h2>

            <p className="gb-emmerlaus__body">
              Le jeu de cartes québécois s’éveille dans un donjon 3D. Cartes peintes, mages vivants,
              lumière de bougie — affrontez la table ou invitez un rival en ligne.
            </p>

            <dl className="gb-emmerlaus__stats">
              <div className="gb-emmerlaus__stat">
                <dt>300</dt>
                <dd>Cartes peintes</dd>
              </div>
              <div className="gb-emmerlaus__stat">
                <dt>5</dt>
                <dd>Decks</dd>
              </div>
              <div className="gb-emmerlaus__stat">
                <dt>4</dt>
                <dd>Extensions</dd>
              </div>
            </dl>

            <div className="gb-emmerlaus__actions">
              <span className="gb-emmerlaus__cta">
                <Star />
                <span className="gb-cta-label">Entrer dans le donjon</span>
                <Arrow />
              </span>
            </div>
          </div>

          <div className="gb-emmerlaus__art" aria-hidden="true">
            <div className="gb-emmerlaus__halo" />
            <div className="gb-emmerlaus__arch-wrap">
              <div className="gb-emmerlaus__arch">
                <img
                  src="/banners/emmerlaus-scene.webp"
                  alt=""
                  width="1480"
                  height="800"
                  decoding="sync"
                />
                <div className="gb-emmerlaus__arch-shade" />
              </div>
              <svg
                className="gb-emmerlaus__arch-frame"
                viewBox="0 0 560 420"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <g stroke="currentColor" strokeLinecap="square">
                  <path
                    d="M280 8C239 48 143 74 92 132 42 186 32 292 12 412L548 412C528 292 518 186 468 132 417 74 321 48 280 8Z"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M280 26C245 60 161 84 116 138 72 190 62 294 44 398L516 398C498 294 488 190 444 138 399 84 315 60 280 26Z"
                    strokeWidth="0.75"
                    opacity="0.55"
                  />
                  <path d="M12 412h536M44 398h472" strokeWidth="0.8" opacity="0.7" />
                  <path d="M280 0v18M270 8h20" strokeWidth="1.2" />
                </g>
                <g fill="currentColor">
                  <path d="m280 46 4.5 8-4.5 8-4.5-8z" />
                  <path d="m22 396 4 7-4 7-4-7zM538 396l4 7-4 7-4-7z" opacity="0.8" />
                </g>
              </svg>
            </div>

            <div className="gb-emmerlaus__fan">
              <img
                className="gb-card gb-card--1"
                src="/banners/cards/miroir.webp"
                alt=""
                width="440"
                height="659"
                decoding="sync"
              />
              <img
                className="gb-card gb-card--2"
                src="/banners/cards/eclair.webp"
                alt=""
                width="440"
                height="659"
                decoding="sync"
              />
              <img
                className="gb-card gb-card--3"
                src="/banners/cards/boule-de-feu.webp"
                alt=""
                width="440"
                height="659"
                decoding="sync"
              />
              <img
                className="gb-card gb-card--4"
                src="/banners/cards/champ-vampirique.webp"
                alt=""
                width="440"
                height="659"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </a>
    </>
  );
}
