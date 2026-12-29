export default function Logo({ className = "h-8 w-8" }) {
        return (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                className={className}
                fill="none"
            >
                    {/* Zmniejszona kartka papieru */}
                    <path
                        d="M10 15 H50 L65 30 V85 H10 Z"
                        fill="#ffffff"
                        stroke="#111827"
                        strokeWidth="6"
                        strokeLinejoin="round"
                    />
                    {/* Zagięcie rogu kartki */}
                    <path
                        d="M50 15 V30 H65 Z"
                        fill="#f3f4f6"
                        stroke="#111827"
                        strokeWidth="6"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />

                    {/* Skrócone linie notatek na kartce */}
                    <line
                        x1="20" y1="40" x2="52" y2="40"
                        stroke="#111827"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />
                    <line
                        x1="20" y1="56" x2="52" y2="56"
                        stroke="#111827"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />

                    {/* STOSIK TRZECH DUŻYCH CEGIEŁ (2 na dole, 1 na górze) */}

                    {/* Lewa dolna cegła */}
                    <rect
                        x="32" y="77" width="28" height="18" rx="2"
                        fill="#ef4444"
                        stroke="#111827"
                        strokeWidth="3"
                    />

                    {/* Prawa dolna cegła */}
                    <rect
                        x="63" y="77" width="28" height="18" rx="2"
                        fill="#dc2626"
                        stroke="#111827"
                        strokeWidth="3"
                    />

                    {/* Górna cegła (wyśrodkowana na dwóch dolnych) */}
                    <rect
                        x="47" y="57" width="32" height="18" rx="2"
                        fill="#f87171"
                        stroke="#111827"
                        strokeWidth="3"
                    />
            </svg>
        );
}