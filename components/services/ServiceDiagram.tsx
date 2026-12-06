type ServiceDiagramProps = {
  serviceId: string;
};

/**
 * Lightweight animated SVG technical diagrams for each service discipline.
 * Uses .signal-dash and CSS transitions; respects prefers-reduced-motion via globals.css.
 */
export function ServiceDiagram({ serviceId }: ServiceDiagramProps) {
  switch (serviceId) {
    case "mobile-app-development":
      return (
        <svg viewBox="0 0 260 150" aria-hidden className="h-auto w-full">
          <rect x="16" y="14" width="228" height="122" rx="16" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          {/* Phone frame */}
          <rect x="34" y="26" width="58" height="98" rx="12" fill="#171B26" stroke="#555BFF" strokeOpacity="0.6" />
          <rect x="44" y="38" width="38" height="14" rx="4" fill="#555BFF" fillOpacity="0.25" />
          <rect x="44" y="60" width="38" height="8" rx="4" fill="#E8EAF0" fillOpacity="0.2" />
          <rect x="44" y="74" width="28" height="8" rx="4" fill="#65D9E8" fillOpacity="0.4" />
          <rect x="44" y="96" width="38" height="16" rx="6" fill="#555BFF" />
          {/* Sync signal path */}
          <path d="M98 75 H158" stroke="#65D9E8" strokeWidth="1.5" className="signal-dash" />
          {/* Offline/Cloud node */}
          <rect x="162" y="42" width="64" height="66" rx="12" fill="#171B26" stroke="rgba(101,217,232,0.4)" />
          <circle cx="194" cy="64" r="9" fill="#65D9E8" fillOpacity="0.2" stroke="#65D9E8" strokeWidth="1.5" />
          <rect x="176" y="82" width="36" height="6" rx="3" fill="#E8EAF0" fillOpacity="0.3" />
          <rect x="182" y="93" width="24" height="5" rx="2.5" fill="#A477FF" fillOpacity="0.6" />
        </svg>
      );

    case "web-app-development":
      return (
        <svg viewBox="0 0 260 150" aria-hidden className="h-auto w-full">
          <rect x="16" y="14" width="228" height="122" rx="16" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          {/* Browser shell */}
          <rect x="30" y="26" width="200" height="98" rx="10" fill="#171B26" stroke="rgba(232,234,240,0.14)" />
          <path d="M30 44 H230" stroke="rgba(232,234,240,0.1)" />
          <circle cx="42" cy="35" r="2.5" fill="#65D9E8" />
          <circle cx="51" cy="35" r="2.5" fill="#A477FF" />
          <circle cx="60" cy="35" r="2.5" fill="#555BFF" />
          {/* Responsive layout blocks */}
          <rect x="42" y="54" width="84" height="26" rx="6" fill="#555BFF" fillOpacity="0.22" stroke="#555BFF" strokeOpacity="0.5" />
          <rect x="134" y="54" width="84" height="26" rx="6" fill="#080A0F" stroke="rgba(101,217,232,0.35)" />
          <rect x="42" y="88" width="54" height="24" rx="5" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          <rect x="103" y="88" width="54" height="24" rx="5" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          <rect x="164" y="88" width="54" height="24" rx="5" fill="#65D9E8" fillOpacity="0.16" stroke="#65D9E8" strokeOpacity="0.45" />
          <path d="M84 67 H134" stroke="#65D9E8" strokeWidth="1.2" className="signal-dash" />
        </svg>
      );

    case "backend-api-development":
      return (
        <svg viewBox="0 0 260 150" aria-hidden className="h-auto w-full">
          <rect x="16" y="14" width="228" height="122" rx="16" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          {/* Client -> API -> DB */}
          <rect x="30" y="50" width="48" height="50" rx="10" fill="#171B26" stroke="rgba(232,234,240,0.2)" />
          <circle cx="54" cy="75" r="8" fill="#555BFF" fillOpacity="0.3" stroke="#555BFF" />
          <path d="M78 75 H106" stroke="#65D9E8" strokeWidth="1.5" className="signal-dash" />
          <rect x="106" y="38" width="48" height="74" rx="10" fill="#171B26" stroke="#65D9E8" strokeOpacity="0.55" />
          <rect x="116" y="50" width="28" height="6" rx="3" fill="#65D9E8" />
          <rect x="116" y="64" width="28" height="6" rx="3" fill="#A477FF" fillOpacity="0.7" />
          <rect x="116" y="78" width="28" height="6" rx="3" fill="#E8EAF0" fillOpacity="0.25" />
          <rect x="116" y="92" width="20" height="6" rx="3" fill="#555BFF" />
          <path d="M154 75 H182" stroke="#A477FF" strokeWidth="1.5" className="signal-dash" />
          <rect x="182" y="50" width="48" height="50" rx="10" fill="#171B26" stroke="#A477FF" strokeOpacity="0.45" />
          <ellipse cx="206" cy="64" rx="12" ry="5" fill="#A477FF" fillOpacity="0.35" stroke="#A477FF" />
          <path d="M194 64 v20 c0 3 5 5 12 5 s12-2 12-5 V64" fill="none" stroke="#A477FF" strokeOpacity="0.7" />
        </svg>
      );

    case "ui-ux-implementation":
      return (
        <svg viewBox="0 0 260 150" aria-hidden className="h-auto w-full">
          <rect x="16" y="14" width="228" height="122" rx="16" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          <rect x="38" y="32" width="122" height="86" rx="12" fill="#171B26" stroke="rgba(232,234,240,0.16)" />
          <rect x="52" y="46" width="52" height="10" rx="5" fill="#E8EAF0" fillOpacity="0.8" />
          <rect x="52" y="64" width="90" height="7" rx="3.5" fill="#E8EAF0" fillOpacity="0.2" />
          <rect x="52" y="84" width="64" height="20" rx="8" fill="#555BFF" />
          {/* Precision measurement guides */}
          <path d="M38 24 H62 M168 32 V56" stroke="#65D9E8" strokeWidth="1.2" />
          {/* Token loupe */}
          <circle cx="192" cy="84" r="28" fill="#080A0F" stroke="#65D9E8" strokeWidth="2" />
          <circle cx="192" cy="84" r="14" fill="#A477FF" fillOpacity="0.2" stroke="#A477FF" strokeDasharray="3 3" />
          <circle cx="192" cy="84" r="3.5" fill="#65D9E8" />
        </svg>
      );

    case "product-maintenance":
      return (
        <svg viewBox="0 0 260 150" aria-hidden className="h-auto w-full">
          <rect x="16" y="14" width="228" height="122" rx="16" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          <circle cx="130" cy="75" r="40" fill="none" stroke="rgba(232,234,240,0.12)" strokeWidth="1.5" />
          <circle cx="130" cy="75" r="40" fill="none" stroke="#65D9E8" strokeWidth="2" strokeDasharray="48 200" className="signal-dash" />
          <rect x="98" y="56" width="64" height="38" rx="10" fill="#171B26" stroke="#555BFF" strokeOpacity="0.6" />
          <path d="M112 75 l8 8 l18 -18" fill="none" stroke="#65D9E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="56" cy="48" r="5" fill="#555BFF" />
          <circle cx="204" cy="102" r="5" fill="#A477FF" />
          <path d="M61 51 L94 66 M166 84 L199 99" stroke="rgba(232,234,240,0.2)" strokeWidth="1.2" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 260 150" aria-hidden className="h-auto w-full">
          <rect x="16" y="14" width="228" height="122" rx="16" fill="#080A0F" stroke="rgba(232,234,240,0.12)" />
          <rect x="34" y="34" width="192" height="82" rx="12" fill="#171B26" stroke="rgba(232,234,240,0.14)" />
          <path
            d="M48 82 H78 L92 56 L108 98 L124 64 L138 82 H212"
            fill="none"
            stroke="#65D9E8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="signal-dash"
          />
          <circle cx="92" cy="56" r="3.5" fill="#A477FF" />
          <circle cx="124" cy="64" r="3.5" fill="#555BFF" />
        </svg>
      );
  }
}
