import {
  Coins,
  Leaf,
  Scale,
  Code2,
  Palette,
  Rocket,
  Sparkles,
  Star,
} from "lucide-react";
import { useSchool } from "./SchoolState";
import { SectionHeading } from "./SchoolUI";

/** Original, local vector artwork. Decorative only: never a source of scores. */
export function ExplorerIllustration() {
  return (
    <svg
      viewBox="0 0 380 210"
      fill="none"
      aria-hidden="true"
      className="s-kid-illustration"
    >
      <ellipse
        cx="200"
        cy="187"
        rx="143"
        ry="14"
        fill="#241346"
        opacity=".12"
      />
      <circle cx="219" cy="101" r="83" fill="#D1F6A5" />
      <circle cx="219" cy="101" r="64" stroke="#9DC574" strokeDasharray="4 7" />
      <g transform="rotate(-12 106 144)">
        <rect x="47" y="102" width="99" height="74" rx="12" fill="#FFBD72" />
        <path
          d="M97 116v48m0-42c-12-10-25-10-36-7v39c12-3 25-2 36 8 12-10 24-11 37-8v-39c-13-3-25-2-37 7Z"
          fill="#FFF6E9"
        />
        <path
          d="m68 125 19 4m-19 6 19 4m20-10 19-4m-19 14 19-4"
          stroke="#D59045"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M170 112c-17 8-29 25-29 48l23 10 17-24m86-34c17 8 29 25 29 48l-23 10-17-24"
        fill="#9474DF"
      />
      <rect x="171" y="105" width="96" height="73" rx="30" fill="#7445C8" />
      <rect x="181" y="112" width="76" height="49" rx="23" fill="#B69AEF" />
      <path
        d="m201 172-4 13h-20m62-13 4 13h20"
        stroke="#4C2A89"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <rect x="156" y="45" width="126" height="87" rx="34" fill="#FAF7FF" />
      <rect x="167" y="57" width="104" height="59" rx="26" fill="#372653" />
      <ellipse cx="196" cy="82" rx="6" ry="9" fill="#C8FA9E" />
      <ellipse cx="242" cy="82" rx="6" ry="9" fill="#C8FA9E" />
      <path
        d="M207 99q12 10 24 0"
        stroke="#C8FA9E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M219 45V29" stroke="#FAF7FF" strokeWidth="5" />
      <circle cx="219" cy="24" r="7" fill="#FFBD72" />
      <rect x="146" y="75" width="13" height="26" rx="6" fill="#B69AEF" />
      <rect x="279" y="75" width="13" height="26" rx="6" fill="#B69AEF" />
      <path
        d="m315 45 5 13 14 2-11 9 3 14-12-7-12 7 3-14-11-9 15-2Z"
        fill="#FFBD72"
      />
      <path
        d="m89 47 4 10 11 1-9 7 3 11-9-6-10 6 3-11-9-7 11-1Z"
        fill="#BDA5F0"
      />
      <circle cx="324" cy="131" r="18" fill="#E4DAFA" />
      <path
        d="m316 131 6 6 10-12"
        stroke="#7445C8"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M122 35v12m-6-6h12M317 100v10m-5-5h10"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function KidsWelcome() {
  const { session } = useSchool();
  const hi = session.language === "hinglish";
  return (
    <section className="s-kid-welcome" aria-label="Your discovery clubhouse">
      <div className="s-kid-welcome-copy">
        <SectionHeading
          eyebrow={`CLASS ${session.grade} / THE DISCOVERY CLUB`}
          title="Explore your spark. One small challenge at a time."
          text={
            hi
              ? "Banao. Khelo. Kuch naya discover karo."
              : "Big ideas start with a little curiosity. What will you discover today?"
          }
        />
        <div className="s-kid-welcome-tags">
          <span>
            <Sparkles size={13} />
            {hi ? "Tumhara apna adventure" : "Your own adventure"}
          </span>
          <span>
            <Star size={13} />
            {session.curiosityStars.length} / 6{" "}
            {hi ? "curiosity stars" : "curiosity stars"}
          </span>
        </div>
      </div>
      <ExplorerIllustration />
    </section>
  );
}
const zoneIcons = [Coins, Palette, Leaf, Scale, Rocket, Code2];
export function KidsZoneCover({ index }: { index: number }) {
  const Icon = zoneIcons[index % zoneIcons.length];
  return (
    <div className={`s-kid-zone-cover s-kid-cover-${index}`} aria-hidden="true">
      <span className="s-kid-cover-orbit" />
      <span className="s-kid-cover-icon">
        <Icon size={40} strokeWidth={1.5} />
      </span>
      <span className="s-kid-cover-spark">✦</span>
      <span className="s-kid-cover-index">0{index + 1} / DISCOVERY</span>
    </div>
  );
}
