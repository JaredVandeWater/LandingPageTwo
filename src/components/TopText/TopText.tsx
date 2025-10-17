import { useEffect, useRef } from "react";
import "./TopText.css";

interface BlobTextProps {
  text: string;
  delay?: number;
}

function TopText({ text, delay = 0.0 }: BlobTextProps) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const revealText = revealRef.current;
    if (!revealText) return;

    const letters = text.split("");
    revealText.textContent = "";

    const middle = letters.filter((e) => e !== " ").length / 2;

    letters.forEach((letter, i) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.animationDelay = `${delay + Math.abs(i - middle) * 0.1}s`;
      revealText.appendChild(span);
    });
  }, [text]);

  return (
    <div className="reveal font-marker" ref={revealRef}>
      {text}
    </div>
  );
}

export default TopText;
