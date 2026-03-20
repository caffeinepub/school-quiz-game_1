interface Bulb {
  id: string;
  color: string;
}

const BULBS: Bulb[] = [
  { id: "b01", color: "#F9C74F" },
  { id: "b02", color: "#F8961E" },
  { id: "b03", color: "#F94144" },
  { id: "b04", color: "#43AA8B" },
  { id: "b05", color: "#2F8FEA" },
  { id: "b06", color: "#FF8A1F" },
  { id: "b07", color: "#F9C74F" },
  { id: "b08", color: "#F94144" },
  { id: "b09", color: "#43AA8B" },
  { id: "b10", color: "#2F8FEA" },
  { id: "b11", color: "#F8961E" },
  { id: "b12", color: "#F9C74F" },
];

export function StringLights() {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: 48 }}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 800 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        role="presentation"
      >
        <path
          d="M0,8 Q67,24 133,8 Q200,24 267,8 Q333,24 400,8 Q467,24 533,8 Q600,24 667,8 Q733,24 800,8"
          fill="none"
          stroke="#2B3A4A"
          strokeWidth="1.5"
          opacity="0.4"
        />
      </svg>
      <div className="absolute inset-0 flex items-start justify-around pt-3 px-6">
        {BULBS.map((bulb) => (
          <div key={bulb.id} className="flex flex-col items-center gap-0.5">
            <div
              className="string-light"
              style={{
                width: 10,
                height: 16,
                borderRadius: "40% 40% 50% 50%",
                background: bulb.color,
                boxShadow: `0 0 8px 2px ${bulb.color}88`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
