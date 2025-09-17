import React, { useRef, useEffect } from "react";

export default function PdfPageWithHighlights({
  pageNumber,
  scale,
  children,
  highlights = [],
  onSelection 
}) {
  const containerRef = useRef();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseUp = (e) => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) return;

      const range = sel.getRangeAt(0);
      if (!containerRef.current.contains(range.commonAncestorContainer)) {
        sel.removeAllRanges();
        return;
      }

      const rect = range.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      const top = ((rect.top - containerRect.top) / containerRect.height) * 100;
      const left = ((rect.left - containerRect.left) / containerRect.width) * 100;
      const width = (rect.width / containerRect.width) * 100;
      const height = (rect.height / containerRect.height) * 100;
      const text = sel.toString();

      sel.removeAllRanges();
      if (onSelection && text.trim()) {
        onSelection({
          pageNumber,
          text,
          rectPercent: { top, left, width, height }
        });
      }
    };

    el.addEventListener("mouseup", handleMouseUp);
    return () => el.removeEventListener("mouseup", handleMouseUp);
  }, [pageNumber, onSelection]);

  return (
<div
  ref={containerRef}
  className="relative inline-block"
  style={{ display: "block" }}
  onMouseUp={(e) => e.preventDefault()}   
>
  {children}
  {highlights.map(h => (
    <div key={h._id}
      style={{
        position: "absolute",
        pointerEvents: "none",
        top: `${h.rectPercent.top}%`,
        left: `${h.rectPercent.left}%`,
        width: `${h.rectPercent.width}%`,
        height: `${h.rectPercent.height}%`,
        background: "rgba(255, 255, 0, 0.45)"
      }}
    />
  ))}
</div>

  );
}
