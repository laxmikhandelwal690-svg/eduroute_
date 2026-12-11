import { SectionHeading } from "./SchoolUI";
import { useSchool } from "./SchoolState";

/** Original decorative SVGs: no simulated achievements or measured results. */
export function StudioArtwork({ senior = false }: { senior?: boolean }) {
  return (
    <svg
      className="s-studio-art"
      viewBox="0 0 320 170"
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        cx="164"
        cy="151"
        rx="125"
        ry="10"
        fill="currentColor"
        opacity=".08"
      />
      <circle cx="172" cy="82" r="70" fill="currentColor" opacity=".08" />
      <circle
        cx="172"
        cy="82"
        r="54"
        stroke="currentColor"
        strokeDasharray="3 7"
        opacity=".22"
      />
      {senior ? (
        <>
          <g transform="rotate(27 171 85)">
            <path
              d="M151 104V66c0-23 20-45 20-45s20 22 20 45v38Z"
              fill="white"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="m151 82-17 25v15l17-10m40-30 17 25v15l-17-10"
              fill="currentColor"
            />
            <circle cx="171" cy="64" r="12" fill="currentColor" />
            <circle cx="171" cy="64" r="7" fill="white" opacity=".5" />
            <path d="M159 106h24v12h-24z" fill="currentColor" />
            <path d="m163 121 8 25 8-25" fill="#F8B85C" />
            <path d="m168 121 3 15 3-15" fill="#FFF2BC" />
          </g>
          <g transform="rotate(-12 72 104)">
            <rect x="38" y="84" width="66" height="48" rx="10" fill="#fff" />
            <path
              d="m50 110 11-10 11 5 18-11"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="90" cy="94" r="4" fill="#F8B85C" />
          </g>
          <rect x="231" y="102" width="39" height="39" rx="12" fill="#D9F2C1" />
          <path
            d="m241 121 7 7 13-16"
            stroke="#477746"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <g transform="rotate(-9 130 87)">
            <rect
              x="69"
              y="38"
              width="127"
              height="94"
              rx="14"
              fill="#fff"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M69 60h127" stroke="currentColor" opacity=".15" />
            <circle cx="81" cy="49" r="3" fill="#FFBB79" />
            <circle cx="91" cy="49" r="3" fill="#B4D9D0" />
            <path
              d="M87 113V91m22 22V80m22 33V95m22 18V72m22 41V85"
              stroke="currentColor"
              strokeWidth="11"
              strokeLinecap="round"
              opacity=".65"
            />
          </g>
          <g transform="rotate(12 223 99)">
            <rect
              x="189"
              y="66"
              width="68"
              height="71"
              rx="14"
              fill="#FFE4BE"
            />
            <circle cx="223" cy="93" r="13" stroke="#B97D37" strokeWidth="2" />
            <path d="m223 82 4 11-4 11-4-11z" fill="#B97D37" />
            <path
              d="M208 118h30"
              stroke="#B97D37"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <path
            d="m105 137 14 9-4 17 30-20-40-6Z"
            fill="currentColor"
            opacity=".65"
          />
        </>
      )}
      <path
        d="m260 35 4 10 11 2-8 7 2 11-9-6-10 6 3-11-9-7 11-2Z"
        fill="#F8B85C"
      />
      <path
        d="M47 55v12m-6-6h12m217 21v10m-5-5h10"
        stroke="currentColor"
        opacity=".5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="100" cy="22" r="4" fill="currentColor" opacity=".3" />
    </svg>
  );
}
export default function StudioWelcome({
  senior = false,
}: {
  senior?: boolean;
}) {
  const { session } = useSchool();
  return (
    <section
      className={`s-studio-welcome ${senior ? "s-exam-welcome" : "s-career-welcome"}`}
      aria-label={senior ? "Your exam launchpad" : "Your career studio"}
    >
      <div className="s-studio-welcome-copy">
        <SectionHeading
          eyebrow={
            senior
              ? `CLASS ${session.grade} / ${session.stream.toUpperCase()} LAUNCHPAD`
              : `CLASS ${session.grade} / THE CAREER STUDIO`
          }
          title={
            senior
              ? "Your daily prep. One focused plan."
              : "Choose a direction. Not a label."
          }
          text={
            senior
              ? "Small wins. Sharper thinking. Make your next attempt count."
              : "Try a little of everything. Find the work that feels like you."
          }
        />
      </div>
      <StudioArtwork senior={senior} />
    </section>
  );
}
