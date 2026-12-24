"use client";

import { useState } from "react";

type Props = {
  amount: number;
  language: "ro" | "en";
  onBack: () => void;
};

const copy = {
  ro: {
    title: "Alege metoda de plată",
    card: "Card bancar",
    cardDetails: "Visa · Mastercard",
    provider: "Procesator propus: NETOPIA Payments",
    holiday: "Card de vacanță",
    holidayDetails: "Disponibil după activarea serviciului",
    transfer: "Transfer bancar",
    transferDetails: "Va fi disponibil după configurare",
    total: "Total cazare",
    deposit: "Garanția rambursabilă se gestionează separat.",
    test: "Simulează plata",
    testNote:
      "Aceasta este o demonstrație. Nu se solicită date de card și nu se efectuează plăți.",
    success: "Test finalizat",
    successNote:
      "Fluxul demonstrativ a ajuns la final. Nicio sumă nu a fost încasată și nicio rezervare nu a fost confirmată.",
    reset: "Repetă simularea",
    back: "Înapoi la datele tale",
    badge: "ÎN PREGĂTIRE",
  },

  en: {
    title: "Choose your payment method",
    card: "Bank card",
    cardDetails: "Visa · Mastercard",
    provider: "Proposed payment provider: NETOPIA Payments",
    holiday: "Holiday voucher card",
    holidayDetails: "Available after service activation",
    transfer: "Bank transfer",
    transferDetails: "Available after configuration",
    total: "Accommodation total",
    deposit: "The refundable security deposit is handled separately.",
    test: "Simulate payment",
    testNote:
      "This is a demonstration. No card details are requested and no payments are made.",
    success: "Test completed",
    successNote:
      "The demo flow has reached its end. No amount has been charged and no reservation has been confirmed.",
    reset: "Repeat simulation",
    back: "Back to your details",
    badge: "COMING LATER",
  },
};

export default function MetodePlata({
  amount,
  language,
  onBack,
}: Props) {
  const [finished, setFinished] = useState(false);

  const t = copy[language];

  const valid =
    Number.isFinite(amount) && amount > 0;

  const total = new Intl.NumberFormat(
    language === "ro" ? "ro-RO" : "en-GB",
    {
      style: "currency",
      currency: "RON",
      maximumFractionDigits: 0,
    }
  ).format(valid ? amount : 0);

  return (
    <section className="cf-card mp">
      <style>{`
        .mp .mp-option {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 17px;
          border-radius: 9px;
          border: 1px solid #ddd6c9;
          margin: 12px 0;
        }

        .mp .mp-active {
          border: 2px solid #92754a;
          background: #f8f5ef;
        }

        .mp .mp-icon {
          width: 44px;
          height: 40px;
          border-radius: 7px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          background: #eae2d3;
          color: #18211c;
        }

        .mp .mp-icon svg {
          width: 24px;
          height: 24px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.6;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .mp .mp-label {
          flex: 1;
          min-width: 0;
        }

        .mp .mp-label strong {
          display: block;
          color: #18211c;
          font-size: 15px;
        }

        .mp .mp-label small {
          display: block;
          font-size: 12px;
          color: #716b60;
          margin-top: 3px;
        }

        .mp .mp-radio {
          width: 19px;
          height: 19px;
          border: 1px solid #92754a;
          border-radius: 50%;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .mp .mp-radio::after {
          content: "";
          width: 11px;
          height: 11px;
          background: #18211c;
          border-radius: 50%;
        }

        .mp .mp-inactive {
          background: #f4f1eb;
        }

        .mp .mp-tag {
          font-size: 9px;
          color: #716b60;
          letter-spacing: 1px;
          flex-shrink: 0;
        }

        .mp .mp-price {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          border-top: 1px solid #e1dbd1;
          margin-top: 24px;
          padding-top: 20px;
        }

        .mp .mp-price strong {
          font-size: 23px;
        }

        .mp .mp-note {
          font-size: 13px;
          color: #716b60;
          margin: 12px 0 !important;
        }

        .mp .mp-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .mp .mp-actions .cf-secondary {
          margin-top: 0;
          width: 100%;
        }

        .mp .mp-success {
          border: 1px solid #c7d2c4;
          background: #e9eee6;
          padding: 24px;
          border-radius: 9px;
          text-align: center;
        }

        .mp .mp-check {
          width: 52px;
          height: 52px;
          background: #18211c;
          color: #fffdfa;
          border-radius: 50%;
          margin: 0 auto 15px;
          display: grid;
          place-items: center;
          font-size: 26px;
        }

        .mp .mp-success h2 {
          margin-bottom: 10px;
        }

        .mp .mp-success p {
          font-size: 14px;
          color: #304735;
        }

        @media (max-width: 540px) {
          .mp .mp-option {
            padding: 12px;
            gap: 10px;
          }

          .mp .mp-tag {
            font-size: 8px;
            max-width: 70px;
            text-align: right;
          }

          .mp .mp-icon {
            width: 36px;
            height: 36px;
          }

          .mp .mp-price strong {
            font-size: 20px;
          }
        }
      `}</style>

      {finished ? (
        <>
          <div
            className="mp-success"
            role="status"
            aria-live="polite"
          >
            <div className="mp-check" aria-hidden="true">
              ✓
            </div>

            <h2>{t.success}</h2>

            <p>{t.successNote}</p>
          </div>

          <div className="mp-actions">
            <button
              type="button"
              className="cf-button"
              onClick={() => setFinished(false)}
            >
              {t.reset}
            </button>

            <button
              type="button"
              className="cf-secondary"
              onClick={onBack}
            >
              {t.back}
            </button>
          </div>
        </>
      ) : (
        <>
          <h2>{t.title}</h2>

          {/* CARD BANCAR */}

          <div className="mp-option mp-active">
            <span className="mp-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect
                  x="2"
                  y="5"
                  width="20"
                  height="14"
                  rx="3"
                />

                <path d="M2 10h20M6 15h4" />
              </svg>
            </span>

            <div className="mp-label">
              <strong>{t.card}</strong>
              <small>{t.cardDetails}</small>
              <small>{t.provider}</small>
            </div>

            <span
              className="mp-radio"
              aria-hidden="true"
            />
          </div>

          {/* CARD DE VACANTA */}

          <div className="mp-option mp-inactive">
            <span className="mp-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect
                  x="3"
                  y="7"
                  width="18"
                  height="14"
                  rx="2"
                />

                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M8 11v6M16 11v6" />
              </svg>
            </span>

            <div className="mp-label">
              <strong>{t.holiday}</strong>
              <small>{t.holidayDetails}</small>
            </div>

            <span className="mp-tag">
              {t.badge}
            </span>
          </div>

          {/* TRANSFER BANCAR */}

          <div className="mp-option mp-inactive">
            <span className="mp-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 9h18L12 3 3 9ZM5 11v7M10 11v7M14 11v7M19 11v7M3 21h18" />
              </svg>
            </span>

            <div className="mp-label">
              <strong>{t.transfer}</strong>
              <small>{t.transferDetails}</small>
            </div>

            <span className="mp-tag">
              {t.badge}
            </span>
          </div>

          {/* TOTAL */}

          <div className="mp-price">
            <span>{t.total}</span>
            <strong>{total}</strong>
          </div>

          <p className="mp-note">
            {t.deposit}
          </p>

          <p className="mp-note">
            {t.testNote}
          </p>

          <div className="mp-actions">
            <button
              type="button"
              className="cf-button"
              disabled={!valid}
              onClick={() => {
                if (valid) setFinished(true);
              }}
            >
              {t.test}
            </button>

            <button
              type="button"
              className="cf-secondary"
              onClick={onBack}
            >
              {t.back}
            </button>
          </div>
        </>
      )}
    </section>
  );
}