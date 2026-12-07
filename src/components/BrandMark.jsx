export default function BrandMark() {
  return (
    <span className="brand-mark">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M4 18 L12 5 L20 18 Z"
          fill="none"
          stroke="#76B900"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-mark__word">NVIDIA</span>
      <span className="brand-mark__divider" aria-hidden="true" />
      <span className="brand-mark__product">GeForce RTX</span>
    </span>
  );
}
