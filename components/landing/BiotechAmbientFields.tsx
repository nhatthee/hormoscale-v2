/** Very subtle molecular / lattice texture for light editorial sections. */
export function BiotechAmbientFields() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.028] mix-blend-multiply"
        aria-hidden
        style={{
          backgroundImage: "radial-gradient(rgba(13, 148, 136, 0.45) 0.65px, transparent 0.75px)",
          backgroundSize: "38px 38px",
        }}
      />
      <svg
        className="pointer-events-none absolute -left-[8%] bottom-[-5%] h-[min(58vh,520px)] w-[min(55vw,480px)] max-w-[560px] opacity-[0.045] mix-blend-multiply"
        viewBox="0 0 420 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <g stroke="#64748b" strokeWidth="0.55" opacity="0.55">
          <circle cx="100" cy="70" r="8" fill="#cbd5e1" fillOpacity="0.2" />
          <circle cx="210" cy="95" r="6" fill="#cbd5e1" fillOpacity="0.15" />
          <circle cx="310" cy="130" r="9" fill="#cbd5e1" fillOpacity="0.18" />
          <path d="M100 70 L210 95 M210 95 L310 130 M190 180 L310 130" />
          <circle cx="190" cy="180" r="7" fill="#cbd5e1" fillOpacity="0.12" />
          <path d="M120 220 L190 180 M260 240 L310 200" />
          <circle cx="120" cy="220" r="5" fill="#cbd5e1" fillOpacity="0.12" />
          <circle cx="260" cy="240" r="8" fill="#cbd5e1" fillOpacity="0.14" />
          <circle cx="340" cy="300" r="6" fill="#cbd5e1" fillOpacity="0.12" />
          <path d="M310 130 L260 240 M260 240 L340 300" />
        </g>
      </svg>
      <svg
        className="pointer-events-none absolute -right-[6%] top-[12%] h-[min(42vh,380px)] w-[min(42vw,360px)] opacity-[0.038] mix-blend-multiply"
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path
          d="M140 24 L248 86 L248 194 L140 256 L32 194 L32 86 Z"
          stroke="#94a3b8"
          strokeWidth="0.45"
          opacity="0.45"
        />
        <path
          d="M140 64 L200 99 L200 169 L140 204 L80 169 L80 99 Z"
          stroke="#94a3b8"
          strokeWidth="0.35"
          opacity="0.35"
        />
      </svg>
    </>
  );
}
