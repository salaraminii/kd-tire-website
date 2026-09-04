"use client";

type QuoteButtonProps = {
  brand: string;
  model: string;
  size: string;
  label: string;
};

export default function QuoteButton({
  brand,
  model,
  size,
  label,
}: QuoteButtonProps) {
  function handleQuote() {
    window.dispatchEvent(
      new CustomEvent("kd:quote", {
        detail: {
          brand,
          model,
          size,
        },
      })
    );

    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  return (
    <button
      type="button"
      onClick={handleQuote}
      className="rounded-xl bg-[#F28C28] px-4 py-4 font-black text-[#0E1B2A] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
    >
      {label}
    </button>
  );
}