// Small hand-picked icon set (feather-style outline icons) used across the
// app's screens. Kept as plain react-native-svg components rather than
// pulling in a full icon library — the app only needs a dozen or so icons.
import React from "react";
import Svg, { Path, Rect, Circle } from "react-native-svg";

export type IconProps = {
  size?: number;
  color?: string;
};

const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24" });

export function IconPebble({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Path d="M8 34C8 19 21 8 42 8Q56 8 56 22C56 43 45 56 30 56C17 56 8 47 8 34Z" fill={color} />
    </Svg>
  );
}

export function IconPlus({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function IconTransfer({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M7 7h13l-3-3M17 17H4l3 3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconPocket({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={7} width={18} height={13} rx={2} stroke={color} strokeWidth={2} />
      <Path d="M3 10h18M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function IconMore({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={5} cy={12} r={1.5} fill={color} />
      <Circle cx={12} cy={12} r={1.5} fill={color} />
      <Circle cx={19} cy={12} r={1.5} fill={color} />
    </Svg>
  );
}

export function IconBell({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function IconChevronLeft({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="m15 18-6-6 6-6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconChevronRight({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="m9 18 6-6-6-6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconEdit({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M12 20h9" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path
        d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconBag({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M6 8h12l1 12H5L6 8z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M9 8a3 3 0 0 1 6 0" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function IconArrowDownLeft({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M17 7 7 17M17 17H7V7"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconArrowUpRight({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M7 17 17 7M7 7h10v10"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconHome({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconGrid({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={3} width={7} height={7} rx={1.5} stroke={color} strokeWidth={2} />
      <Rect x={14} y={3} width={7} height={7} rx={1.5} stroke={color} strokeWidth={2} />
      <Rect x={14} y={14} width={7} height={7} rx={1.5} stroke={color} strokeWidth={2} />
      <Rect x={3} y={14} width={7} height={7} rx={1.5} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function IconCard({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={1} y={4} width={22} height={16} rx={2} stroke={color} strokeWidth={2} />
      <Path d="M1 10h22" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function IconProfile({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={12} cy={7} r={4} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

// Alias — SelectRow's default avatar uses the same glyph as IconProfile but
// under a name that reads correctly at call sites picking a person icon.
export const IconUser = IconProfile;

export function IconSearch({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={11} cy={11} r={7} stroke={color} strokeWidth={2} />
      <Path d="m20 20-3.5-3.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function IconCheck({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M20 6 9 17l-5-5" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconCamera({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={13} r={4} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function IconShield({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="m9 12 2 2 4-4" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconAlert({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a1 1 0 0 0 .86 1.5h18.64a1 1 0 0 0 .86-1.5L13.71 3.86a1 1 0 0 0-1.72 0Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconInbox({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M22 12h-6l-2 3h-4l-2-3H2"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconLogout({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="m16 17 5-5-5-5M21 12H9" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconHelp({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
      <Path
        d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.2"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={17} r={0.9} fill={color} />
    </Svg>
  );
}

export function IconQrCode({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={3} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
      <Rect x={14} y={3} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
      <Rect x={3} y={14} width={7} height={7} rx={1} stroke={color} strokeWidth={2} />
      <Rect x={5.5} y={5.5} width={2} height={2} fill={color} />
      <Rect x={16.5} y={5.5} width={2} height={2} fill={color} />
      <Rect x={5.5} y={16.5} width={2} height={2} fill={color} />
      <Rect x={14} y={14} width={3} height={3} fill={color} />
      <Rect x={18} y={14} width={3} height={3} fill={color} />
      <Rect x={14} y={18} width={3} height={3} fill={color} />
      <Rect x={18} y={18} width={3} height={3} fill={color} />
    </Svg>
  );
}

// Backs SpendingInsightsScreen's entry point on TransactionsScreen — a
// simple pie/donut glyph (outline circle + one radius line marking a
// wedge) rather than a full chart icon, matching this set's plain
// feather-style outline approach.
export function IconPieChart({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
      <Path d="M12 3v9l7.79 4.5" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// Backs PocketDetailScreen's auto-save "Boost now" affordance.
export function IconBolt({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </Svg>
  );
}

// Backs e-wallet funding sources (GoPay/OVO/DANA) on TopUpScreen — a
// simple wallet glyph to read as distinct from IconCard's bank-card shape.
export function IconWallet({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v3M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-4"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15 13h5a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5a2 2 0 0 1 0-4Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// Backs the Bills quick action (Pulsa/PLN/BPJS) — a receipt/paper-slip
// glyph distinct from IconCard/IconBag, matching this set's plain
// feather-style outline approach.
export function IconReceipt({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M6 2h12v19l-3-2-3 2-3-2-3 2V2Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M9 8h6M9 12h6" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

// Backs the Rewards row (Profile) and RewardsScreen's hero — a gift-box
// glyph reads unambiguously as "perks/rewards" without needing a coin or
// points-badge motif this set doesn't otherwise use.
export function IconGift({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={8} width={18} height={4} rx={1} stroke={color} strokeWidth={2} />
      <Path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path
        d="M12 8c0-2-1.5-4-3.5-4S6 5.5 6 7c0 .7.6 1 1.3 1H12ZM12 8c0-2 1.5-4 3.5-4S18 5.5 18 7c0 .7-.6 1-1.3 1H12Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconBackspace({ size = 24, color = "#000" }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path
        d="M9 6h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-6-6 6-6Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="m13 10 4 4M17 10l-4 4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}
