type LandingAtmosphereProps = {
  variant?: "hero" | "default";
};

export function LandingAtmosphere({ variant = "default" }: LandingAtmosphereProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute -left-[18%] top-[-12%] h-[50vh] w-[65vw] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(243,232,255,0.95) 0%, rgba(221,214,254,0.4) 50%, transparent 72%)",
        }}
      />
      <div
        className="hi-animate-blob absolute -right-[12%] top-[8%] h-[45vh] w-[50vw] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(191,255,239,0.6) 0%, rgba(20,227,214,0.12) 45%, transparent 70%)",
          animationDelay: "3s",
        }}
      />
      {variant === "hero" ? (
        <>
          <div
            className="absolute right-[-5%] top-[15%] h-[70vh] w-[min(55vw,640px)] rounded-full blur-[80px]"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 60% 50%, rgba(237,233,254,0.85), rgba(196,181,253,0.25) 50%, transparent 75%)",
            }}
          />
          <div
            className="absolute bottom-[5%] right-[8%] h-[35vh] w-[40vw] max-w-[420px] rounded-full blur-[70px]"
            style={{
              background: "radial-gradient(circle, rgba(191,255,239,0.5), transparent 68%)",
            }}
          />
        </>
      ) : (
        <div
          className="absolute left-[25%] top-[35%] h-[35vh] w-[45vw] rounded-full blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 65%)",
          }}
        />
      )}
    </div>
  );
}
