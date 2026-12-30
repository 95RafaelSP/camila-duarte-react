import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

// Contorno continental simplificado a partir de Natural Earth (domínio público).
const brazilOutline =
  "M32.0 156.6 34.6 154.4 34.2 150.7 39.9 146.7 39.0 143.3 42.1 134.5 51.6 128.8 61.1 125.8 68.7 127.0 73.9 98.7 71.7 92.5 67.8 89.1 67.9 82.6 76.1 81.9 74.7 78.3 69.8 78.2 69.8 72.3 85.0 72.2 84.9 69.8 87.2 71.9 92.1 68.6 94.6 72.3 95.0 77.1 96.8 76.7 102.1 81.0 107.7 78.9 109.6 81.6 113.0 77.8 121.2 73.9 122.9 70.3 128.5 67.6 128.6 65.9 122.6 65.1 121.0 55.2 115.8 48.9 122.8 52.1 129.0 52.0 133.4 55.1 134.7 51.3 150.3 46.6 153.9 42.8 152.7 40.5 157.2 40.0 159.5 41.6 158.1 46.6 162.1 48.0 163.5 52.1 160.7 55.2 159.5 62.7 161.6 70.6 169.8 76.9 173.0 76.2 174.5 73.4 177.3 74.0 185.6 69.5 196.2 70.9 194.6 67.3 196.2 64.9 198.3 66.0 205.1 64.2 212.8 68.5 216.1 66.4 223.4 68.0 237.1 48.6 239.3 50.6 243.9 68.4 246.2 71.2 250.8 72.7 251.3 77.3 243.5 85.8 238.7 88.6 232.4 100.3 226.2 102.0 232.7 102.3 242.3 96.4 244.1 103.9 246.7 106.2 256.7 103.6 253.7 112.0 257.6 105.3 262.2 101.4 264.4 102.5 265.4 101.3 264.5 98.3 267.6 94.6 273.9 94.8 274.1 93.6 291.7 100.2 292.9 103.5 295.2 101.2 299.1 103.7 300.1 106.5 298.1 108.5 299.0 109.4 301.1 107.6 301.5 109.4 298.4 117.0 302.9 110.3 304.1 110.5 303.3 113.4 310.7 109.5 328.0 114.4 341.7 113.9 355.3 121.7 367.1 132.6 382.5 134.9 388.7 154.2 388.4 160.4 383.8 171.8 365.5 191.6 365.4 190.2 362.5 198.0 357.4 204.7 355.1 205.8 353.3 202.7 351.9 204.2 349.7 211.5 351.6 232.2 348.7 244.2 349.1 249.0 344.6 253.9 343.4 266.0 332.7 281.1 332.3 288.0 325.9 290.9 322.8 296.7 314.5 296.8 312.7 294.6 312.1 297.1 299.2 297.7 299.8 299.6 291.7 304.5 287.1 304.4 278.9 308.4 268.7 315.7 266.8 319.1 265.0 317.8 264.3 319.4 262.0 318.7 265.0 320.8 262.6 323.0 261.8 326.9 263.6 335.3 261.3 347.9 252.7 355.1 242.0 372.3 231.9 380.1 231.6 377.5 238.8 374.3 245.1 364.8 245.3 363.2 241.1 364.2 238.6 361.2 239.9 364.2 238.7 367.7 232.5 373.4 231.1 380.6 226.3 389.4 219.7 394.9 218.3 394.1 218.3 389.7 222.0 385.8 216.2 379.6 203.3 372.5 199.4 368.6 195.8 370.7 195.4 367.9 188.2 361.8 184.8 363.4 181.2 362.6 196.8 346.0 198.7 346.1 198.3 344.5 206.5 338.6 215.5 334.6 217.0 326.5 213.9 320.6 208.4 320.6 211.8 306.7 208.3 304.5 201.1 305.8 197.6 291.3 191.7 288.7 187.3 290.5 177.7 288.5 179.2 278.9 176.2 271.3 178.9 269.7 176.4 267.5 182.2 253.6 179.1 247.2 174.0 244.7 174.5 236.0 157.8 235.9 157.2 228.7 154.1 225.2 156.9 225.2 154.8 213.3 149.6 210.6 143.1 210.9 140.1 207.6 134.3 206.1 131.5 203.1 119.2 201.0 114.0 196.8 110.4 190.2 110.3 176.2 99.6 177.9 81.0 188.9 75.4 187.5 62.6 188.0 63.5 173.7 57.2 178.5 48.6 178.9 46.8 174.4 39.2 173.5 41.4 169.7 32.0 156.6 Z";

const locations = [
  {
    id: "manaus",
    name: "Manaus · Norte",
    x: 159.2,
    y: 116.1,
    path: "M257.1 319.3 Q208.1 199.7 159.2 116.1",
    labelX: 48,
    labelY: 62,
  },
  {
    id: "belem",
    name: "Belém · Norte",
    x: 264.1,
    y: 101.0,
    path: "M257.1 319.3 Q260.6 192.2 264.1 101.0",
    labelX: 184,
    labelY: 40,
  },
  {
    id: "fortaleza",
    name: "Fortaleza · Nordeste",
    x: 354.9,
    y: 121.8,
    path: "M257.1 319.3 Q306.0 202.5 354.9 121.8",
    labelX: 208,
    labelY: 78,
  },
  {
    id: "salvador",
    name: "Salvador · Nordeste",
    x: 355.1,
    y: 205.9,
    path: "M257.1 319.3 Q306.1 244.6 355.1 205.9",
    labelX: 196,
    labelY: 166,
  },
  {
    id: "brasilia",
    name: "Brasília · Centro-Oeste",
    x: 269.3,
    y: 231.5,
    path: "M257.1 319.3 Q263.2 257.4 269.3 231.5",
    labelX: 72,
    labelY: 198,
  },
  {
    id: "sao-paulo",
    name: "São Paulo · Sudeste",
    x: 281.1,
    y: 302.2,
    path: "M257.1 319.3 Q269.1 292.7 281.1 302.2",
    labelX: 62,
    labelY: 266,
  },
  {
    id: "porto-alegre",
    name: "Porto Alegre · Sul",
    x: 239.2,
    y: 361.1,
    path: "M257.1 319.3 Q248.1 322.2 239.2 361.1",
    labelX: 48,
    labelY: 370,
  },
];

export function BrazilMap() {
  const [active, setActive] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-primary/10 bg-secondary p-4 sm:p-8">
      <svg
        viewBox="0 0 420 460"
        className="mx-auto h-auto w-full max-w-[500px]"
        role="img"
        aria-label="Mapa estilizado do Brasil com atendimento on-line a partir de Curitiba"
      >
        <defs>
          <pattern id="map-texture" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="var(--primary-foreground)" opacity="0.12" />
          </pattern>
          <filter id="map-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="12"
              floodColor="var(--bronze)"
              floodOpacity="0.16"
            />
          </filter>
        </defs>

        <path
          d={brazilOutline}
          fill="var(--primary)"
          stroke="var(--bronze)"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeLinejoin="round"
          filter="url(#map-glow)"
        />
        <path d={brazilOutline} fill="url(#map-texture)" />

        {locations.map((location, index) => (
          <motion.path
            key={location.id}
            d={location.path}
            fill="none"
            stroke="var(--bronze)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="3 5"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: 0.15 + index * 0.1 }}
          />
        ))}

        <g aria-label="Curitiba, Paraná — origem do atendimento">
          <circle
            className="map-pulse"
            cx="257.1"
            cy="319.3"
            r="17"
            fill="none"
            stroke="var(--bronze)"
            strokeWidth="1.5"
          />
          <circle
            cx="257.1"
            cy="319.3"
            r="7"
            fill="var(--bronze)"
            stroke="var(--background)"
            strokeWidth="3"
          />
          <text
            x="269"
            y="337"
            fill="var(--primary)"
            stroke="var(--secondary)"
            strokeWidth="3"
            paintOrder="stroke"
            fontSize="12"
            fontWeight="600"
          >
            Curitiba · PR
          </text>
        </g>

        {locations.map((location) => {
          const isActive = active === location.id;
          return (
            <g
              key={location.id}
              role="button"
              tabIndex={0}
              aria-label={`Atendimento on-line · ${location.name}`}
              aria-pressed={isActive}
              className="cursor-pointer outline-hidden"
              onMouseEnter={() => setActive(location.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(location.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(location.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActive(location.id);
                }
                if (event.key === "Escape") {
                  setActive(null);
                }
              }}
            >
              <circle cx={location.x} cy={location.y} r="20" fill="transparent" />
              <circle
                cx={location.x}
                cy={location.y}
                r={isActive ? 6 : 4}
                fill={isActive ? "var(--background)" : "var(--bronze)"}
                stroke="var(--primary)"
                strokeWidth="2"
                className="transition-all"
              />
              {isActive ? (
                <g
                  className="hidden sm:block"
                  transform={`translate(${location.labelX} ${location.labelY})`}
                  pointerEvents="none"
                >
                  <rect
                    width="190"
                    height="48"
                    rx="12"
                    fill="var(--primary)"
                    stroke="var(--bronze)"
                    strokeOpacity="0.5"
                  />
                  <text
                    x="14"
                    y="19"
                    fill="var(--primary-foreground)"
                    fontSize="11"
                    fontWeight="500"
                  >
                    Atendimento on-line
                  </text>
                  <text x="14" y="36" fill="var(--dark-muted)" fontSize="11">
                    {location.name}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
      {active ? (
        <div
          role="status"
          className="mt-3 flex items-center justify-between rounded-2xl border border-bronze/40 bg-primary px-4 py-3 text-xs text-primary-foreground sm:hidden"
        >
          <div>
            <p className="font-semibold">Atendimento on-line</p>
            <p className="text-dark-muted">
              {locations.find((item) => item.id === active)?.name}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActive(null)}
            className="cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium text-primary-foreground/80 underline-offset-2 hover:underline"
          >
            Fechar
          </button>
        </div>
      ) : null}
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Passe o cursor ou selecione um ponto para explorar.
      </p>
    </div>
  );
}
