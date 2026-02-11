// @ts-nocheck
import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// ▼▼▼ [사장님! 여기 2줄만 수정하시면 됩니다] ▼▼▼
const supabaseUrl = "https://bxwuppnfkljitykcvkzt.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4d3VwcG5ma2xqaXR5a2N2a3p0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NTA2MDAsImV4cCI6MjA4NjMyNjYwMH0.lgCA_p3U2yLRnX0fUYX3zn67srmtvmS7DPaM0s26H_o";
// ▲▲▲ [따옴표("")는 지우지 말고 그 사이에 넣어주세요] ▲▲▲

const supabase = createClient(supabaseUrl, supabaseKey);

// --- 스타일 및 설정 ---
const ADMIN_PASSWORD = "secret1234"; // 관리자 비밀번호

const COLORS = {
  bg: "#0a0a0a",
  bgCard: "#111111",
  bgCardHover: "#161616",
  bgAdmin: "#0d0d0d",
  green: "#1a6b3c",
  greenLight: "#2d9955",
  greenGlow: "#1a6b3c55",
  greenMuted: "#1a6b3c99",
  greenPale: "#2d995520",
  gold: "#c9a84c",
  textPrimary: "#e8e8e8",
  textSecondary: "#888888",
  textMuted: "#555555",
  border: "#1e1e1e",
  borderGreen: "#1a6b3c33",
  danger: "#8b2020",
  dangerLight: "#c0392b",
  blue: "#1a4a6b",
  blueLight: "#7ec8e3",
  orange: "#6b4a1a",
  orangeLight: "#e3b87e",
};

const DEFAULT_BANK = {
  bankName: "카카오뱅크",
  accountNumber: "3333-00-1234567",
  accountHolder: "비밀도서관",
};
const categories = ["전체", "숏폼", "유튜브", "이커머스", "블로그", "종합"];

// 유틸리티 함수
const fmt = (n) => n?.toLocaleString("ko-KR") + "원";
const genId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fmtDate = (ts) => {
  if (!ts) return "";
  const d = new Date(Number(ts)); // Supabase numeric 처리
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}.${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(
    2,
    "0"
  )}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// 폰트 로드
const FontLoader = () => {
  useEffect(() => {
    if (!document.getElementById("google-fonts")) {
      const link = document.createElement("link");
      link.id = "google-fonts";
      link.href =
        "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Noto+Sans+KR:wght@300;400;500;700&display=swap";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);
  return null;
};

// --- 아이콘 컴포넌트 ---
const Icons = {
  Book: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  Star: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill={COLORS.gold}
      stroke="none"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Settings: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  Plus: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Edit: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  Trash: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  Check: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Eye: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Shield: () => (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke={COLORS.greenLight}
      strokeWidth="1"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Zap: () => (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke={COLORS.greenLight}
      strokeWidth="1"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Award: () => (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke={COLORS.greenLight}
      strokeWidth="1"
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  X: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Copy: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  Send: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
  Clock: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Phone: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  User: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Quote: () => (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill={COLORS.greenLight}
      stroke="none"
      style={{ opacity: 0.3 }}
    >
      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
    </svg>
  ),
};

const Badge = ({ text }) => {
  if (!text) return null;
  const c = {
    BEST: { bg: COLORS.green, color: "#fff" },
    NEW: { bg: COLORS.blue, color: COLORS.blueLight },
    HOT: { bg: "#6b1a1a", color: "#e37e7e" },
    PREMIUM: { bg: COLORS.orange, color: COLORS.gold },
  }[text] || { bg: COLORS.green, color: "#fff" };
  return (
    <span
      style={{
        position: "absolute",
        top: 16,
        left: 16,
        background: c.bg,
        color: c.color,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 1.5,
        padding: "4px 10px",
        borderRadius: 3,
        zIndex: 10,
      }}
    >
      {text}
    </span>
  );
};

const ProductCard = ({ product: p, onBuy, index }) => {
  const [h, setH] = useState(false);
  const disc = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: h ? COLORS.bgCardHover : COLORS.bgCard,
        border: `1px solid ${h ? COLORS.greenMuted : COLORS.border}`,
        borderRadius: 12,
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
        transform: h ? "translateY(-6px)" : "none",
        boxShadow: h
          ? `0 20px 60px ${COLORS.greenGlow}`
          : "0 4px 20px rgba(0,0,0,0.3)",
        position: "relative",
        overflow: "hidden",
        opacity: 0,
        animation: `fadeSlideUp 0.6s ease ${index * 0.1}s forwards`,
      }}
      onClick={() => onBuy(p)}
    >
      <Badge text={p.badge} />
      <div
        style={{
          height: 200,
          background: `linear-gradient(135deg, ${COLORS.green}15, ${COLORS.bg})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 30% 40%, ${COLORS.green}20, transparent 60%)`,
          }}
        />
        <div
          style={{
            width: 80,
            height: 110,
            borderRadius: 4,
            background: `linear-gradient(145deg, ${COLORS.green}40, ${COLORS.green}15)`,
            border: `1px solid ${COLORS.greenMuted}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "4px 4px 20px rgba(0,0,0,0.5)",
            transform: h ? "rotate(-3deg) scale(1.05)" : "rotate(-3deg)",
            transition: "transform 0.4s",
          }}
        >
          <Icons.Book />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 16,
            fontSize: 11,
            color: COLORS.textMuted,
          }}
        >
          {p.pages}p
        </div>
      </div>
      <div style={{ padding: "20px 24px 24px" }}>
        <div
          style={{
            fontSize: 11,
            color: COLORS.greenLight,
            fontWeight: 500,
            letterSpacing: 1.5,
            marginBottom: 8,
            textTransform: "uppercase",
          }}
        >
          {p.category}
        </div>
        <h3
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.textPrimary,
            margin: "0 0 6px",
            lineHeight: 1.4,
          }}
        >
          {p.title}
        </h3>
        <p
          style={{
            fontSize: 13,
            color: COLORS.textSecondary,
            margin: "0 0 16px",
            lineHeight: 1.5,
          }}
        >
          {p.subtitle}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", gap: 2 }}>
            {[...Array(5)].map((_, i) => (
              <Icons.Star key={i} />
            ))}
          </div>
          <span style={{ fontSize: 13, color: COLORS.gold, fontWeight: 600 }}>
            {p.rating}
          </span>
          <span style={{ fontSize: 12, color: COLORS.textMuted }}>
            ({p.reviews})
          </span>
        </div>
        <div>
          {p.originalPrice && (
            <span
              style={{
                fontSize: 13,
                color: COLORS.textMuted,
                textDecoration: "line-through",
                marginRight: 8,
              }}
            >
              {fmt(p.originalPrice)}
            </span>
          )}
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.greenLight,
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            {fmt(p.price)}
          </span>
          {disc > 0 && (
            <span
              style={{
                fontSize: 12,
                color: COLORS.dangerLight,
                fontWeight: 700,
                marginLeft: 8,
              }}
            >
              -{disc}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const PurchaseModal = ({ product: p, bankInfo: b, onClose, onOrder }) => {
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({ name: "", phone: "", depositorName: "" });
  const [copied, setCopied] = useState(false);
  const ok = form.name && form.phone && form.depositorName;

  const submit = () => {
    if (!ok) return;
    onOrder({
      id: genId(),
      productId: p.id,
      productTitle: p.title,
      price: p.price,
      customerName: form.name,
      customerPhone: form.phone,
      depositorName: form.depositorName,
      status: "pending",
      createdAt: Date.now(),
      confirmedAt: null,
      sentAt: null,
    });
    setStep("done");
  };

  const copy = () => {
    navigator.clipboard?.writeText(b.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inp = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: 8,
    background: COLORS.bg,
    border: `1px solid ${COLORS.border}`,
    color: COLORS.textPrimary,
    fontSize: 15,
    outline: "none",
    fontFamily: "'Noto Sans KR', sans-serif",
    boxSizing: "border-box",
    transition: "border-color 0.3s",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeIn 0.3s",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: COLORS.bgCard,
          border: `1px solid ${COLORS.borderGreen}`,
          borderRadius: 16,
          padding: "32px 36px",
          maxWidth: 480,
          width: "90%",
          boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 40px ${COLORS.greenGlow}`,
          animation: "scaleIn 0.3s",
          position: "relative",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            color: COLORS.textMuted,
            cursor: "pointer",
          }}
        >
          <Icons.X />
        </button>
        {step === "form" && (
          <>
            <div
              style={{
                fontSize: 11,
                color: COLORS.greenLight,
                fontWeight: 500,
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              주문하기
            </div>
            <h2
              style={{
                fontSize: 22,
                color: COLORS.textPrimary,
                fontWeight: 600,
                margin: "0 0 6px",
              }}
            >
              {p.title}
            </h2>
            <p
              style={{
                fontSize: 14,
                color: COLORS.textSecondary,
                margin: "0 0 24px",
              }}
            >
              {p.subtitle}
            </p>
            <div
              style={{
                background: COLORS.greenPale,
                borderRadius: 8,
                padding: "14px 20px",
                marginBottom: 24,
                border: `1px solid ${COLORS.borderGreen}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ color: COLORS.textSecondary, fontSize: 14 }}>
                결제 금액
              </span>
              <span
                style={{
                  color: COLORS.greenLight,
                  fontSize: 26,
                  fontWeight: 700,
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                {fmt(p.price)}
              </span>
            </div>
            <div style={{ display: "grid", gap: 14, marginBottom: 20 }}>
              <div>
                <label
                  style={{
                    fontSize: 12,
                    color: COLORS.textSecondary,
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  이름 *
                </label>
                <input
                  style={inp}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="홍길동"
                  onFocus={(e) =>
                    (e.target.style.borderColor = COLORS.greenLight)
                  }
                  onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
                />
              </div>
              <div>
                <label
                  style={{
                    fontSize: 12,
                    color: COLORS.textSecondary,
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  연락처 (카톡/문자 발송용) *
                </label>
                <input
                  style={inp}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="010-1234-5678"
                  onFocus={(e) =>
                    (e.target.style.borderColor = COLORS.greenLight)
                  }
                  onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
                />
              </div>
              <div>
                <label
                  style={{
                    fontSize: 12,
                    color: COLORS.textSecondary,
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  입금자명 *
                </label>
                <input
                  style={inp}
                  value={form.depositorName}
                  onChange={(e) =>
                    setForm({ ...form, depositorName: e.target.value })
                  }
                  placeholder="입금 시 표시되는 이름"
                  onFocus={(e) =>
                    (e.target.style.borderColor = COLORS.greenLight)
                  }
                  onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
                />
              </div>
            </div>
            <div
              style={{
                background: COLORS.bg,
                borderRadius: 10,
                padding: "18px 20px",
                marginBottom: 24,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: COLORS.greenLight,
                  letterSpacing: 1,
                  marginBottom: 12,
                  fontWeight: 500,
                }}
              >
                💳 입금 계좌 정보
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span style={{ color: COLORS.textSecondary, fontSize: 13 }}>
                  은행
                </span>
                <span
                  style={{
                    color: COLORS.textPrimary,
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  {b.bankName}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span style={{ color: COLORS.textSecondary, fontSize: 13 }}>
                  계좌번호
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      color: COLORS.textPrimary,
                      fontSize: 15,
                      fontWeight: 600,
                      fontFamily: "monospace",
                      letterSpacing: 1,
                    }}
                  >
                    {b.accountNumber}
                  </span>
                  <button
                    onClick={copy}
                    style={{
                      background: copied ? COLORS.green : "none",
                      border: `1px solid ${
                        copied ? COLORS.green : COLORS.border
                      }`,
                      color: copied ? "#fff" : COLORS.textMuted,
                      padding: "4px 8px",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontSize: 11,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      transition: "all 0.3s",
                    }}
                  >
                    {copied ? (
                      <>
                        <Icons.Check /> 복사됨
                      </>
                    ) : (
                      <>
                        <Icons.Copy /> 복사
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ color: COLORS.textSecondary, fontSize: 13 }}>
                  예금주
                </span>
                <span
                  style={{
                    color: COLORS.textPrimary,
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  {b.accountHolder}
                </span>
              </div>
            </div>
            <button
              onClick={submit}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: 8,
                background: ok
                  ? `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`
                  : COLORS.border,
                color: ok ? "#fff" : COLORS.textMuted,
                fontSize: 16,
                fontWeight: 600,
                border: "none",
                cursor: ok ? "pointer" : "not-allowed",
              }}
            >
              주문 접수하기
            </button>
            <p
              style={{
                fontSize: 11,
                color: COLORS.textMuted,
                textAlign: "center",
                marginTop: 10,
              }}
            >
              입금 확인 후 연락처로 전자책 다운로드 링크가 발송됩니다
            </p>
          </>
        )}
        {step === "done" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                animation: "scaleIn 0.4s",
              }}
            >
              <Icons.Check />
            </div>
            <h3
              style={{
                color: COLORS.textPrimary,
                fontSize: 22,
                margin: "0 0 8px",
              }}
            >
              주문이 접수되었습니다!
            </h3>
            <p
              style={{
                color: COLORS.textSecondary,
                fontSize: 14,
                margin: "0 0 24px",
                lineHeight: 1.6,
              }}
            >
              아래 계좌로{" "}
              <strong style={{ color: COLORS.greenLight }}>
                {fmt(p.price)}
              </strong>
              을 입금해주세요.
              <br />
              입금 확인 후 카톡/문자로 전자책이 발송됩니다.
            </p>
            <div
              style={{
                background: COLORS.bg,
                borderRadius: 10,
                padding: "18px 20px",
                marginBottom: 24,
                border: `1px solid ${COLORS.border}`,
                textAlign: "left",
              }}
            >
              {[
                { l: "은행", v: b.bankName },
                { l: "계좌번호", v: b.accountNumber },
                { l: "예금주", v: b.accountHolder },
              ].map((r, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: i < 2 ? 6 : 0,
                  }}
                >
                  <span style={{ color: COLORS.textMuted, fontSize: 13 }}>
                    {r.l}
                  </span>
                  <span
                    style={{
                      color: COLORS.textPrimary,
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: i === 1 ? "monospace" : "inherit",
                    }}
                  >
                    {r.v}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={onClose}
              style={{
                padding: "12px 32px",
                borderRadius: 8,
                background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
              }}
            >
              확인
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const c = {
    pending: {
      label: "입금대기",
      bg: `${COLORS.orange}60`,
      color: COLORS.orangeLight,
    },
    confirmed: {
      label: "입금확인",
      bg: `${COLORS.blue}60`,
      color: COLORS.blueLight,
    },
    sent: {
      label: "발송완료",
      bg: `${COLORS.green}60`,
      color: COLORS.greenLight,
    },
  }[status];
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 600,
        padding: "3px 10px",
        borderRadius: 20,
        background: c.bg,
        color: c.color,
      }}
    >
      {c.label}
    </span>
  );
};

const AdminPage = ({
  products,
  orders,
  bankInfo,
  onSaveProducts,
  onSaveOrders,
  onSaveBankInfo,
  onBack,
}) => {
  const [tab, setTab] = useState("orders");
  const [ep, setEp] = useState(null);
  const [sf, setSf] = useState(false);
  const [of, setOf] = useState("all");
  const empty = {
    id: "",
    title: "",
    subtitle: "",
    price: 0,
    originalPrice: 0,
    category: "숏폼",
    description: "",
    pages: 0,
    rating: 5.0,
    reviews: 0,
    badge: "",
    fileName: "",
    downloadUrl: "",
  };

  const confirm_ = async (id) => {
    if (!window.confirm("입금 확인 처리하시겠습니까?")) return;
    const { error } = await supabase
      .from("orders")
      .update({ status: "confirmed", confirmedAt: Date.now() })
      .eq("id", id);
    if (error) alert("오류: " + error.message);
    else onSaveOrders(); // 리프레시
  };
  const send_ = async (id) => {
    if (!window.confirm("발송 완료 처리하시겠습니까?")) return;
    const { error } = await supabase
      .from("orders")
      .update({ status: "sent", sentAt: Date.now() })
      .eq("id", id);
    if (error) alert("오류: " + error.message);
    else onSaveOrders();
  };
  const delO = async (id) => {
    if (window.confirm("주문을 삭제하시겠습니까? (복구 불가)")) {
      const { error } = await supabase.from("orders").delete().eq("id", id);
      if (error) alert("오류: " + error.message);
      else onSaveOrders();
    }
  };

  const addP = () => {
    setEp({ ...empty, id: genId() });
    setSf(true);
  };
  const editP = (p) => {
    setEp({ ...p });
    setSf(true);
  };
  const delP = async (id) => {
    if (window.confirm("상품을 삭제하시겠습니까?")) {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) alert("오류: " + error.message);
      else onSaveProducts();
    }
  };
  const saveP = async () => {
    // Upsert (Insert or Update)
    const { error } = await supabase.from("products").upsert(ep);
    if (error) alert("오류: " + error.message);
    else {
      onSaveProducts();
      setSf(false);
      setEp(null);
    }
  };

  const fo = of === "all" ? orders : orders.filter((o) => o.status === of);
  const pc = orders.filter((o) => o.status === "pending").length;
  const cc = orders.filter((o) => o.status === "confirmed").length;
  const rev = orders
    .filter((o) => o.status === "sent")
    .reduce((a, o) => a + o.price, 0);

  const inp = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 8,
    background: COLORS.bg,
    border: `1px solid ${COLORS.border}`,
    color: COLORS.textPrimary,
    fontSize: 14,
    outline: "none",
    fontFamily: "'Noto Sans KR', sans-serif",
    boxSizing: "border-box",
  };
  const lbl = {
    fontSize: 12,
    color: COLORS.textSecondary,
    display: "block",
    marginBottom: 6,
    fontWeight: 500,
  };

  const copyInfo = (t) => {
    navigator.clipboard.writeText(t);
    alert("복사되었습니다: " + t);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bgAdmin,
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      <header
        style={{
          padding: "16px 40px",
          borderBottom: `1px solid ${COLORS.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          background: COLORS.bgAdmin,
          zIndex: 100,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            onClick={onBack}
            style={{
              background: "none",
              border: `1px solid ${COLORS.border}`,
              color: COLORS.textSecondary,
              padding: "8px 12px",
              borderRadius: 8,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
            }}
          >
            <Icons.ArrowLeft /> 홈으로
          </button>
          <h1
            style={{
              fontSize: 20,
              color: COLORS.greenLight,
              margin: 0,
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            <span style={{ color: COLORS.textMuted }}>비밀도서관</span> · 관리자
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            gap: 4,
            background: COLORS.bgCard,
            borderRadius: 8,
            padding: 3,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          {[
            { key: "orders", label: "주문관리", count: pc },
            { key: "products", label: "상품관리" },
            { key: "settings", label: "설정" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: "8px 16px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                background: tab === t.key ? COLORS.green : "transparent",
                color: tab === t.key ? "#fff" : COLORS.textSecondary,
                display: "flex",
                alignItems: "center",
                gap: 6,
                transition: "all 0.2s",
              }}
            >
              {t.label}
              {t.count > 0 && (
                <span
                  style={{
                    background: COLORS.dangerLight,
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "2px 6px",
                    borderRadius: 10,
                  }}
                >
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 40px" }}>
        {tab === "orders" && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 16,
                marginBottom: 32,
              }}
            >
              {[
                { l: "입금 대기", v: pc, s: "건", c: COLORS.orangeLight },
                { l: "입금 확인", v: cc, s: "건", c: COLORS.blueLight },
                {
                  l: "총 주문",
                  v: orders.length,
                  s: "건",
                  c: COLORS.textPrimary,
                },
                {
                  l: "발송완료 매출",
                  v: fmt(rev),
                  s: "",
                  c: COLORS.greenLight,
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: COLORS.bgCard,
                    borderRadius: 12,
                    padding: "20px 24px",
                    border: `1px solid ${COLORS.border}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      color: COLORS.textMuted,
                      marginBottom: 8,
                    }}
                  >
                    {s.l}
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: s.c,
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {s.v}
                    {s.s}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {fo.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "60px 0",
                    color: COLORS.textMuted,
                  }}
                >
                  {of === "all"
                    ? "아직 주문이 없습니다"
                    : "해당 상태의 주문이 없습니다"}
                </div>
              )}
              {[...fo].reverse().map((o) => (
                <div
                  key={o.id}
                  style={{
                    background: COLORS.bgCard,
                    borderRadius: 12,
                    border: `1px solid ${
                      o.status === "pending"
                        ? COLORS.orangeLight + "30"
                        : COLORS.border
                    }`,
                    padding: "20px 24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 12,
                      flexWrap: "wrap",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 6,
                        }}
                      >
                        <StatusBadge status={o.status} />
                        <span
                          style={{
                            fontSize: 12,
                            color: COLORS.textMuted,
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          <Icons.Clock /> {fmtDate(o.createdAt)}
                        </span>
                      </div>
                      <h3
                        style={{
                          fontSize: 16,
                          color: COLORS.textPrimary,
                          margin: "0 0 4px",
                          fontWeight: 600,
                        }}
                      >
                        {o.productTitle}
                      </h3>
                      <div
                        style={{
                          fontSize: 14,
                          color: COLORS.greenLight,
                          fontWeight: 700,
                        }}
                      >
                        {fmt(o.price)}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div
                        onClick={() => copyInfo(o.customerName)}
                        style={{
                          fontSize: 13,
                          color: COLORS.textPrimary,
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          justifyContent: "flex-end",
                          marginBottom: 4,
                          cursor: "pointer",
                        }}
                        title="클릭해서 복사"
                      >
                        <Icons.User /> {o.customerName}
                      </div>
                      <div
                        onClick={() => copyInfo(o.customerPhone)}
                        style={{
                          fontSize: 13,
                          color: COLORS.textSecondary,
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          justifyContent: "flex-end",
                          marginBottom: 4,
                          cursor: "pointer",
                        }}
                        title="클릭해서 복사"
                      >
                        <Icons.Phone /> {o.customerPhone}
                      </div>
                      <div
                        onClick={() => copyInfo(o.depositorName)}
                        style={{
                          fontSize: 12,
                          color: COLORS.textMuted,
                          cursor: "pointer",
                        }}
                        title="클릭해서 복사"
                      >
                        입금자명:{" "}
                        <strong style={{ color: COLORS.orangeLight }}>
                          {o.depositorName}
                        </strong>
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      justifyContent: "flex-end",
                      borderTop: `1px solid ${COLORS.border}`,
                      paddingTop: 12,
                    }}
                  >
                    {o.status === "pending" && (
                      <button
                        onClick={() => confirm_(o.id)}
                        style={{
                          padding: "8px 16px",
                          borderRadius: 6,
                          background: COLORS.blue,
                          color: COLORS.blueLight,
                          border: "none",
                          cursor: "pointer",
                          fontSize: 12,
                          fontWeight: 600,
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <Icons.Check /> 입금 확인
                      </button>
                    )}
                    {o.status === "confirmed" && (
                      <button
                        onClick={() => send_(o.id)}
                        style={{
                          padding: "8px 16px",
                          borderRadius: 6,
                          background: COLORS.green,
                          color: "#fff",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 12,
                          fontWeight: 600,
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <Icons.Send /> 발송 완료 처리
                      </button>
                    )}
                    <button
                      onClick={() => delO(o.id)}
                      style={{
                        padding: "8px 12px",
                        borderRadius: 6,
                        background: "none",
                        border: `1px solid ${COLORS.danger}40`,
                        color: COLORS.dangerLight,
                        cursor: "pointer",
                        fontSize: 12,
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <Icons.Trash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "products" && (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <h2
                style={{ fontSize: 18, color: COLORS.textPrimary, margin: 0 }}
              >
                전자책 관리
              </h2>
              <button
                onClick={addP}
                style={{
                  padding: "10px 20px",
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Icons.Plus /> 새 전자책 등록
              </button>
            </div>
            <div
              style={{
                background: COLORS.bgCard,
                borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                overflow: "hidden",
              }}
            >
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      {[
                        "상품명",
                        "카테고리",
                        "가격",
                        "평점",
                        "파일",
                        "관리",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "12px 16px",
                            textAlign: "left",
                            fontSize: 11,
                            color: COLORS.textMuted,
                            fontWeight: 500,
                            letterSpacing: 1,
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr
                        key={p.id}
                        style={{ borderBottom: `1px solid ${COLORS.border}` }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background =
                            COLORS.bgCardHover)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <td style={{ padding: "14px 16px" }}>
                          <div
                            style={{
                              fontSize: 14,
                              color: COLORS.textPrimary,
                              fontWeight: 500,
                            }}
                          >
                            {p.title}
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: COLORS.textMuted,
                              marginTop: 2,
                            }}
                          >
                            {p.subtitle}
                          </div>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span
                            style={{
                              fontSize: 12,
                              color: COLORS.greenLight,
                              background: COLORS.greenPale,
                              padding: "3px 10px",
                              borderRadius: 20,
                            }}
                          >
                            {p.category}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "14px 16px",
                            color: COLORS.textPrimary,
                            fontSize: 14,
                          }}
                        >
                          {fmt(p.price)}
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <Icons.Star />
                            <span style={{ color: COLORS.gold, fontSize: 13 }}>
                              {p.rating}
                            </span>
                          </div>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span
                            style={{
                              fontSize: 12,
                              color: p.fileName
                                ? COLORS.greenLight
                                : COLORS.textMuted,
                            }}
                          >
                            {p.fileName || "미등록"}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ display: "flex", gap: 8 }}>
                            <button
                              onClick={() => editP(p)}
                              style={{
                                background: "none",
                                border: `1px solid ${COLORS.border}`,
                                color: COLORS.textSecondary,
                                padding: "6px 10px",
                                borderRadius: 6,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: 4,
                                fontSize: 12,
                              }}
                            >
                              <Icons.Edit /> 수정
                            </button>
                            <button
                              onClick={() => delP(p.id)}
                              style={{
                                background: "none",
                                border: `1px solid ${COLORS.danger}40`,
                                color: COLORS.dangerLight,
                                padding: "6px 10px",
                                borderRadius: 6,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: 4,
                                fontSize: 12,
                              }}
                            >
                              <Icons.Trash /> 삭제
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === "settings" && (
          <>
            <h2
              style={{
                fontSize: 18,
                color: COLORS.textPrimary,
                margin: "0 0 24px",
              }}
            >
              계좌 설정
            </h2>
            <div
              style={{
                background: COLORS.bgCard,
                borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                padding: "28px 32px",
                maxWidth: 500,
              }}
            >
              <div style={{ display: "grid", gap: 16 }}>
                <div>
                  <label style={lbl}>은행명</label>
                  <input
                    style={inp}
                    value={bankInfo.bankName}
                    onChange={(e) =>
                      onSaveBankInfo({ ...bankInfo, bankName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label style={lbl}>계좌번호</label>
                  <input
                    style={inp}
                    value={bankInfo.accountNumber}
                    onChange={(e) =>
                      onSaveBankInfo({
                        ...bankInfo,
                        accountNumber: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label style={lbl}>예금주</label>
                  <input
                    style={inp}
                    value={bankInfo.accountHolder}
                    onChange={(e) =>
                      onSaveBankInfo({
                        ...bankInfo,
                        accountHolder: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {sf && ep && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px",
          }}
          onClick={() => setSf(false)}
        >
          <div
            style={{
              background: COLORS.bgCard,
              borderRadius: 16,
              padding: 32,
              maxWidth: 560,
              width: "100%",
              border: `1px solid ${COLORS.borderGreen}`,
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              style={{
                fontSize: 20,
                color: COLORS.greenLight,
                margin: "0 0 24px",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              {products.find((p) => p.id === ep.id)
                ? "전자책 수정"
                : "새 전자책 등록"}
            </h2>
            <div style={{ display: "grid", gap: 14 }}>
              <div>
                <label style={lbl}>제목 *</label>
                <input
                  style={inp}
                  value={ep.title}
                  onChange={(e) => setEp({ ...ep, title: e.target.value })}
                />
              </div>
              <div>
                <label style={lbl}>부제목</label>
                <input
                  style={inp}
                  value={ep.subtitle}
                  onChange={(e) => setEp({ ...ep, subtitle: e.target.value })}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                <div>
                  <label style={lbl}>판매가 *</label>
                  <input
                    style={inp}
                    type="number"
                    value={ep.price}
                    onChange={(e) =>
                      setEp({ ...ep, price: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label style={lbl}>원래 가격</label>
                  <input
                    style={inp}
                    type="number"
                    value={ep.originalPrice}
                    onChange={(e) =>
                      setEp({ ...ep, originalPrice: Number(e.target.value) })
                    }
                  />
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                <div>
                  <label style={lbl}>카테고리</label>
                  <select
                    style={{ ...inp, cursor: "pointer" }}
                    value={ep.category}
                    onChange={(e) => setEp({ ...ep, category: e.target.value })}
                  >
                    {categories
                      .filter((c) => c !== "전체")
                      .map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label style={lbl}>배지</label>
                  <select
                    style={{ ...inp, cursor: "pointer" }}
                    value={ep.badge || ""}
                    onChange={(e) =>
                      setEp({ ...ep, badge: e.target.value || null })
                    }
                  >
                    <option value="">없음</option>
                    <option value="BEST">BEST</option>
                    <option value="NEW">NEW</option>
                    <option value="HOT">HOT</option>
                    <option value="PREMIUM">PREMIUM</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={lbl}>설명</label>
                <textarea
                  style={{ ...inp, height: 80, resize: "vertical" }}
                  value={ep.description}
                  onChange={(e) =>
                    setEp({ ...ep, description: e.target.value })
                  }
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 12,
                }}
              >
                <div>
                  <label style={lbl}>페이지</label>
                  <input
                    style={inp}
                    type="number"
                    value={ep.pages}
                    onChange={(e) =>
                      setEp({ ...ep, pages: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label style={lbl}>평점</label>
                  <input
                    style={inp}
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={ep.rating}
                    onChange={(e) =>
                      setEp({ ...ep, rating: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label style={lbl}>리뷰</label>
                  <input
                    style={inp}
                    type="number"
                    value={ep.reviews}
                    onChange={(e) =>
                      setEp({ ...ep, reviews: Number(e.target.value) })
                    }
                  />
                </div>
              </div>
              <div>
                <label style={lbl}>📎 파일명</label>
                <input
                  style={inp}
                  value={ep.fileName}
                  onChange={(e) => setEp({ ...ep, fileName: e.target.value })}
                  placeholder="ebook.pdf"
                />
              </div>
              <div>
                <label style={lbl}>🔗 다운로드 URL</label>
                <input
                  style={inp}
                  value={ep.downloadUrl || ""}
                  onChange={(e) =>
                    setEp({ ...ep, downloadUrl: e.target.value })
                  }
                  placeholder="구글드라이브 공유 링크"
                />
                <p
                  style={{
                    fontSize: 11,
                    color: COLORS.textMuted,
                    margin: "6px 0 0",
                  }}
                >
                  고객에게 발송될 링크
                </p>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 24,
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={() => setSf(false)}
                style={{
                  padding: "10px 24px",
                  borderRadius: 8,
                  background: "none",
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.textSecondary,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                취소
              </button>
              <button
                onClick={saveP}
                style={{
                  padding: "10px 24px",
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                저장하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminLogin = ({ onLogin, onBack }) => {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const go = () => {
    if (pw === ADMIN_PASSWORD) onLogin();
    else {
      setErr(true);
      setTimeout(() => setErr(false), 2000);
    }
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      <div
        style={{
          background: COLORS.bgCard,
          borderRadius: 16,
          padding: 40,
          maxWidth: 400,
          width: "90%",
          textAlign: "center",
          border: `1px solid ${COLORS.borderGreen}`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${COLORS.greenGlow}`,
        }}
      >
        <div style={{ marginBottom: 24 }}>
          <Icons.Lock />
        </div>
        <h2
          style={{
            fontSize: 22,
            color: COLORS.greenLight,
            margin: "0 0 8px",
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          관리자 로그인
        </h2>
        <p
          style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 28px" }}
        >
          비밀번호를 입력하세요
        </p>
        <input
          type="password"
          value={pw}
          onChange={(e) => {
            setPw(e.target.value);
            setErr(false);
          }}
          onKeyDown={(e) => e.key === "Enter" && go()}
          placeholder="비밀번호"
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: 8,
            background: COLORS.bg,
            border: `1px solid ${err ? COLORS.dangerLight : COLORS.border}`,
            color: COLORS.textPrimary,
            fontSize: 15,
            outline: "none",
            textAlign: "center",
            boxSizing: "border-box",
          }}
        />
        {err && (
          <p
            style={{
              color: COLORS.dangerLight,
              fontSize: 12,
              margin: "8px 0 0",
            }}
          >
            비밀번호가 올바르지 않습니다
          </p>
        )}
        <button
          onClick={go}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: 8,
            background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
            color: "#fff",
            fontSize: 15,
            fontWeight: 600,
            border: "none",
            cursor: "pointer",
            marginTop: 16,
          }}
        >
          로그인
        </button>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: COLORS.textMuted,
            fontSize: 13,
            cursor: "pointer",
            marginTop: 16,
          }}
        >
          ← 홈으로 돌아가기
        </button>
        <p
          style={{
            fontSize: 11,
            color: COLORS.textMuted,
            marginTop: 20,
            opacity: 0.6,
          }}
        >
          기본 비밀번호: secret1234
        </p>
      </div>
    </div>
  );
};

const BrandStory = () => {
  return (
    <section
      id="about"
      style={{
        padding: "120px 40px",
        background: `linear-gradient(180deg, transparent, ${COLORS.green}08, transparent)`,
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <Icons.Quote />
          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontFamily: "'Cormorant Garamond', serif",
              color: COLORS.greenLight,
              fontWeight: 400,
              margin: "24px 0 0",
              lineHeight: 1.2,
            }}
          >
            수익화의 진실을
            <br />
            이야기합니다
          </h2>
        </div>
        <div style={{ display: "grid", gap: 80 }}>
          {[
            {
              q: "비밀도서관은 왜 만들어졌나요?",
              a: (
                <>
                  혼탁해진 성인 강의시장에서 진짜 실용적인 지식은 점점 사라지고,
                  자극적인 후킹과 가짜 수익인증으로 시장 자체가 파괴되고
                  있습니다.{" "}
                  <strong style={{ color: COLORS.textPrimary }}>
                    비밀도서관
                  </strong>
                  은 이런 단점을 보완하고자 만들어졌습니다. 모든 강의는{" "}
                  <strong style={{ color: COLORS.greenLight }}>
                    10만원을 넘지 않습니다.
                  </strong>{" "}
                  물론 그 가치는 가격의 최소 몇배이상을 담고 있으며, 검증된
                  강의들만 선별해서 올립니다.
                </>
              ),
            },
            {
              q: "어떻게 검증되었다는거죠?",
              a: (
                <>
                  세상에 완벽한 지식은 없습니다. 같은 지식이라도 누가 하느냐에
                  따라 결과는 천차만별입니다. 하지만 엉터리 같은 지식, 해도
                  안되는 낡은 노하우는 분명히 존재합니다. '비밀도서관'은{" "}
                  <strong style={{ color: COLORS.textPrimary }}>
                    연매출 50억의 이커머스 법인 대표
                  </strong>
                  ,{" "}
                  <strong style={{ color: COLORS.textPrimary }}>
                    연매출 10억의 컨텐츠 마케터
                  </strong>
                  가 직접 2단계 검증을 완료한 컨텐츠입니다. 적어도 초보자들이
                  속기 좋은 내용이나 한물간 내용들은 걸러낼 수 있습니다. 그리고
                  2주에 한번씩 낡은 지식은 삭제하고 최신 지식은 업데이트하며
                  최신정보들로 유지하고 있습니다.
                </>
              ),
            },
            {
              q: "그럼 무조건 돈벌 수 있나요?",
              a: (
                <>
                  사실, 이런 질문을 하신다는 것은 아마도 매우 초보이시거나
                  온라인 수익화 시장에 처음 입문하셨을 확률이 크다고 생각합니다.
                  <br />
                  <br />
                  <strong style={{ color: COLORS.textPrimary }}>
                    네 맞습니다. 무조건 돈을 벌 수 있습니다.
                  </strong>
                  <br />
                  하지만 어떻게 하느냐에 따라 그 값이 너무나 차이가 큽니다. 이런
                  질문 자체에는 결과를 남에게 의존하려는 심리가 반영되어
                  있습니다. 단호하게 말씀드리지만, 수익은 본인이 어떻게 하느냐에
                  따라 달라집니다.
                  <br />
                  <br />
                  그럼에도 불구하고, 저희는 전자책의 결과값을 극대화하기 위해{" "}
                  <strong style={{ color: COLORS.greenLight }}>
                    실전 트레이닝 팀
                  </strong>
                  을 운영하고 있으며,{" "}
                  <strong style={{ color: COLORS.greenLight }}>단톡방</strong>
                  으로 입장 시 여러분들의 약한 멘탈과 실행력을 강화시켜줄 전문가
                  집단이 준비하고 있습니다. 궁금한 것들은 바로 물어보셔도
                  좋구요. 지금 바로 실행해보세요. 저희가 도와드리겠습니다.
                </>
              ),
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: 24,
                padding: "0 20px",
                opacity: 0,
                animation: `fadeSlideUp 0.8s ease ${i * 0.2}s forwards`,
              }}
            >
              <h3
                style={{
                  fontSize: 24,
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 700,
                  color: COLORS.greenLight,
                  margin: 0,
                  letterSpacing: -0.5,
                }}
              >
                Q. {item.q}
              </h3>
              <p
                style={{
                  fontSize: 16,
                  color: COLORS.textSecondary,
                  lineHeight: 1.8,
                  margin: 0,
                  wordBreak: "keep-all",
                }}
              >
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function SecretLibrary() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bankInfo, setBankInfo] = useState(DEFAULT_BANK);
  const [page, setPage] = useState("home");
  const [cat, setCat] = useState("전체");
  const [buying, setBuying] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  // 데이터 불러오기 (Supabase)
  const fetchData = async () => {
    setLoading(true);
    const { data: pData } = await supabase
      .from("products")
      .select("*")
      .order("id");
    const { data: oData } = await supabase
      .from("orders")
      .select("*")
      .order("createdAt", { ascending: false });
    // 은행 정보는 DB에 없으므로 로컬 유지하거나 필요시 테이블 추가 가능 (여기선 기본값 사용)

    if (pData) setProducts(pData);
    if (oData) setOrders(oData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // 주문 생성 (Supabase)
  const handleOrder = async (newOrder) => {
    const { error } = await supabase.from("orders").insert(newOrder);
    if (error) {
      alert("주문 실패: " + error.message);
    } else {
      fetchData(); // 주문 후 목록 갱신
    }
  };

  FontLoader();
  const filtered =
    cat === "전체" ? products : products.filter((p) => p.category === cat);

  if (loading)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: COLORS.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: `3px solid ${COLORS.border}`,
            borderTopColor: COLORS.greenLight,
            animation: "spin 1s linear infinite",
          }}
        />
      </div>
    );
  if (page === "adminLogin")
    return (
      <AdminLogin
        onLogin={() => setPage("admin")}
        onBack={() => setPage("home")}
      />
    );
  if (page === "admin")
    return (
      <AdminPage
        products={products}
        orders={orders}
        bankInfo={bankInfo}
        onSaveProducts={fetchData}
        onSaveOrders={fetchData}
        onSaveBankInfo={setBankInfo}
        onBack={() => setPage("home")}
      />
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.textPrimary,
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      <style>{`
@keyframes fadeSlideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
::selection{background:${COLORS.green};color:#fff}
*{scrollbar-width:thin;scrollbar-color:${COLORS.green}40 transparent}
::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${COLORS.green}40;border-radius:3px}
html{scroll-behavior:smooth}
`}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "12px 40px" : "20px 40px",
          background: scrolled ? `${COLORS.bg}ee` : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? `1px solid ${COLORS.border}`
            : "1px solid transparent",
          transition: "all 0.4s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            📚
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              fontFamily: "'Cormorant Garamond', serif",
              color: COLORS.greenLight,
              letterSpacing: 2,
            }}
          >
            비밀도서관
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <a
            href="#products"
            style={{
              color: COLORS.textSecondary,
              textDecoration: "none",
              fontSize: 14,
            }}
            onMouseEnter={(e) => (e.target.style.color = COLORS.greenLight)}
            onMouseLeave={(e) => (e.target.style.color = COLORS.textSecondary)}
          >
            전자책
          </a>
          <a
            href="#about"
            style={{
              color: COLORS.textSecondary,
              textDecoration: "none",
              fontSize: 14,
            }}
            onMouseEnter={(e) => (e.target.style.color = COLORS.greenLight)}
            onMouseLeave={(e) => (e.target.style.color = COLORS.textSecondary)}
          >
            소개
          </a>
          <button
            onClick={() => setPage("adminLogin")}
            style={{
              background: "none",
              border: `1px solid ${COLORS.border}`,
              color: COLORS.textMuted,
              padding: "6px 14px",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 12,
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = COLORS.greenMuted;
              e.currentTarget.style.color = COLORS.greenLight;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = COLORS.border;
              e.currentTarget.style.color = COLORS.textMuted;
            }}
          >
            <Icons.Settings /> 관리자
          </button>
        </div>
      </nav>

      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          padding: "0 40px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 800px 600px at 30% 40%, ${COLORS.green}12, transparent), radial-gradient(ellipse 600px 400px at 70% 60%, ${COLORS.green}08, transparent)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "15%",
            right: "10%",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.green}08, transparent)`,
            animation: "float 6s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "5%",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.green}06, transparent)`,
            animation: "float 8s ease-in-out infinite 2s",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.03,
            backgroundImage: `linear-gradient(${COLORS.greenLight} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.greenLight} 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
            maxWidth: 800,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: COLORS.greenLight,
              letterSpacing: 6,
              textTransform: "uppercase",
              marginBottom: 24,
              fontWeight: 500,
              opacity: 0,
              animation: "fadeSlideUp 0.8s ease 0.2s forwards",
            }}
          >
            Online Monetization Library
          </div>
          <h1
            style={{
              fontSize: "clamp(40px, 7vw, 80px)",
              fontWeight: 300,
              fontFamily: "'Cormorant Garamond', serif",
              color: COLORS.greenLight,
              margin: "0 0 24px",
              lineHeight: 1.1,
              letterSpacing: -1,
              opacity: 0,
              animation: "fadeSlideUp 0.8s ease 0.4s forwards",
            }}
          >
            비밀도서관
          </h1>
          <p
            style={{
              fontSize: 18,
              color: COLORS.textSecondary,
              maxWidth: 560,
              margin: "0 auto 16px",
              lineHeight: 1.7,
              fontWeight: 300,
              opacity: 0,
              animation: "fadeSlideUp 0.8s ease 0.6s forwards",
            }}
          >
            수익화의 비밀을 담은 전자책 컬렉션
          </p>
          <p
            style={{
              fontSize: 14,
              color: COLORS.textMuted,
              maxWidth: 480,
              margin: "0 auto 40px",
              lineHeight: 1.6,
              opacity: 0,
              animation: "fadeSlideUp 0.8s ease 0.7s forwards",
            }}
          >
            숏폼 · 유튜브 · 이커머스 · 블로그
            <br />
            검증된 전문가들의 실전 노하우를 지금 만나보세요
          </p>
          <div
            style={{
              opacity: 0,
              animation: "fadeSlideUp 0.8s ease 0.8s forwards",
            }}
          >
            <a
              href="#products"
              style={{
                padding: "14px 36px",
                borderRadius: 8,
                background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: `0 8px 30px ${COLORS.greenGlow}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Icons.Eye /> 컬렉션 보기
            </a>
          </div>
          <div
            style={{
              display: "flex",
              gap: 32,
              justifyContent: "center",
              marginTop: 60,
              opacity: 0,
              animation: "fadeSlideUp 0.8s ease 1s forwards",
            }}
          >
            {[
              { v: "989+", l: "구매자" },
              { v: "4.8", l: "평균 평점" },
              { v: `${products.length}종`, l: "전자책" },
            ].map((i, idx) => (
              <div key={idx} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.greenLight,
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {i.v}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: COLORS.textMuted,
                    marginTop: 4,
                  }}
                >
                  {i.l}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            animation: "float 2s ease-in-out infinite",
          }}
        >
          <div
            style={{
              width: 24,
              height: 40,
              borderRadius: 12,
              border: `2px solid ${COLORS.greenMuted}`,
              display: "flex",
              justifyContent: "center",
              paddingTop: 8,
            }}
          >
            <div
              style={{
                width: 3,
                height: 8,
                borderRadius: 2,
                background: COLORS.greenLight,
              }}
            />
          </div>
        </div>
      </section>

      <section
        id="products"
        style={{ padding: "100px 40px", maxWidth: 1200, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div
            style={{
              fontSize: 11,
              color: COLORS.greenLight,
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            COLLECTION
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              fontFamily: "'Cormorant Garamond', serif",
              color: COLORS.greenLight,
              fontWeight: 400,
              margin: "0 0 16px",
            }}
          >
            전자책 컬렉션
          </h2>
          <p
            style={{
              fontSize: 15,
              color: COLORS.textSecondary,
              maxWidth: 500,
              margin: "0 auto",
            }}
          >
            각 분야 전문가가 집필한 실전 가이드
          </p>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            marginBottom: 48,
            flexWrap: "wrap",
          }}
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding: "8px 20px",
                borderRadius: 20,
                background:
                  cat === c
                    ? `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`
                    : "transparent",
                border: cat === c ? "none" : `1px solid ${COLORS.border}`,
                color: cat === c ? "#fff" : COLORS.textSecondary,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 24,
          }}
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onBuy={setBuying} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <p style={{ color: COLORS.textMuted }}>
              해당 카테고리에 등록된 전자책이 없습니다.
            </p>
          </div>
        )}
      </section>

      <BrandStory />

      <section style={{ padding: "80px 40px", textAlign: "center" }}>
        <div
          style={{
            maxWidth: 600,
            margin: "0 auto",
            background: `linear-gradient(135deg, ${COLORS.green}15, ${COLORS.green}05)`,
            border: `1px solid ${COLORS.borderGreen}`,
            borderRadius: 16,
            padding: "48px 40px",
          }}
        >
          <h2
            style={{
              fontSize: 28,
              fontFamily: "'Cormorant Garamond', serif",
              color: COLORS.greenLight,
              fontWeight: 400,
              margin: "0 0 12px",
            }}
          >
            수익화의 비밀, 지금 시작하세요
          </h2>
          <p
            style={{
              fontSize: 14,
              color: COLORS.textSecondary,
              margin: "0 0 28px",
            }}
          >
            당신만의 온라인 수익 파이프라인을 구축할 시간입니다
          </p>
          <a
            href="#products"
            style={{
              padding: "14px 36px",
              borderRadius: 8,
              background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
              color: "#fff",
              fontSize: 15,
              fontWeight: 600,
              textDecoration: "none",
              boxShadow: `0 8px 30px ${COLORS.greenGlow}`,
              display: "inline-block",
            }}
          >
            전자책 둘러보기
          </a>
        </div>
      </section>

      <footer
        style={{
          padding: "40px 40px 32px",
          borderTop: `1px solid ${COLORS.border}`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontFamily: "'Cormorant Garamond', serif",
            color: COLORS.greenLight,
            marginBottom: 12,
            letterSpacing: 2,
          }}
        >
          비밀도서관
        </div>
        <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0 }}>
          © 2025 Secret Library. All rights reserved.
        </p>
      </footer>

      {buying && (
        <PurchaseModal
          product={buying}
          bankInfo={bankInfo}
          onClose={() => setBuying(null)}
          onOrder={handleOrder}
        />
      )}
    </div>
  );
}
