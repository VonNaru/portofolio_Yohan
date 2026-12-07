import React, { useEffect, useState } from "react";

// IDs of the portfolio sections (must match the id attribute on each <section>)
const SECTION_IDS = ["hero", "about", "professional-skills", "selected-projects", "projects"];

export default function ScrollButtons() {
  const total = SECTION_IDS.length;
  const [activeIdx, setActiveIdx] = useState(0);

  // Scroll to a given index
  const scrollTo = (idx) => {
    const el = document.getElementById(SECTION_IDS[idx]);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const goPrev = () => {
    if (activeIdx > 0) {
      const target = activeIdx - 1;
      // Scroll to previous section; activeIdx will be updated by the scroll listener
      scrollTo(target);
    }
  };

  const goNext = () => {
    if (activeIdx < total - 1) {
      const target = activeIdx + 1;
      // Scroll to next section; activeIdx will be updated by the scroll listener
      scrollTo(target);
    }
  };

  // Listen to scroll events and determine the active section based on the vertical midpoint of the viewport
  useEffect(() => {
    const handleScroll = () => {
      const middleY = window.scrollY + window.innerHeight / 2;
      for (let i = 0; i < SECTION_IDS.length; i++) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (middleY >= top && middleY < top + height) {
            setActiveIdx(i);
            break;
          }
        }
      }
    };
    // initial check
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // ----- Styles (inline) -----
  const containerStyle = {
    position: "fixed",
    right: "24px",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 9999,
    background: "#16151a",
    borderRadius: "999px",
    padding: "16px 12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
  };
  const buttonBase = {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#5B7CFF",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };
  const disabledStyle = { opacity: 0.3, cursor: "not-allowed" };
  const lineStyle = { width: "24px", height: "1px", background: "#5B7CFF", marginBottom: "4px", marginTop: "4px" };
  const numberStyle = { fontSize: "20px", fontWeight: "bold", color: "#5B7CFF" };
  const totalStyle = { fontSize: "14px", color: "#52505b" };

  return (
    <div style={containerStyle} aria-label="Section navigation">
      {/* Up button */}
      <button
        onClick={goPrev}
        disabled={activeIdx === 0}
        style={{ ...buttonBase, ...(activeIdx === 0 ? disabledStyle : {}) }}
      >
        <div style={lineStyle} />
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="7" y1="5.5" x2="17" y2="5.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M4.5 17.5L12 11L19.5 17.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Active section number */}
      <div style={numberStyle}>{String(activeIdx + 1).padStart(2, "0")}</div>

      {/* Down button */}
      <button
        onClick={goNext}
        disabled={activeIdx === total - 1}
        style={{ ...buttonBase, ...(activeIdx === total - 1 ? disabledStyle : {}) }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 6.5L12 13L19.5 6.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="7" y1="18.5" x2="17" y2="18.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
        </svg>
        <div style={lineStyle} />
      </button>

      {/* Total sections */}
      <div style={totalStyle}>{String(total).padStart(2, "0")}</div>
    </div>
  );
}
