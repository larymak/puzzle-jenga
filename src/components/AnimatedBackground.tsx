// Floating Jenga block shapes — pure CSS, no JS randomness to avoid hydration issues.
const BLOCKS = [
  { w: 82, h: 22, l: 4,  dur: 18, del: 0,    op: 0.042 },
  { w: 58, h: 16, l: 13, dur: 24, del: -6,   op: 0.055 },
  { w: 94, h: 26, l: 22, dur: 14, del: -10,  op: 0.032 },
  { w: 46, h: 14, l: 31, dur: 28, del: -3,   op: 0.060 },
  { w: 76, h: 20, l: 40, dur: 20, del: -15,  op: 0.038 },
  { w: 62, h: 18, l: 49, dur: 16, del: -8,   op: 0.050 },
  { w: 88, h: 24, l: 58, dur: 22, del: -1,   op: 0.035 },
  { w: 52, h: 16, l: 67, dur: 19, del: -12,  op: 0.058 },
  { w: 70, h: 20, l: 76, dur: 26, del: -5,   op: 0.042 },
  { w: 44, h: 14, l: 88, dur: 21, del: -18,  op: 0.048 },
  { w: 38, h: 12, l: 8,  dur: 23, del: -9,   op: 0.030 },
  { w: 98, h: 28, l: 18, dur: 13, del: -4,   op: 0.038 },
  { w: 56, h: 16, l: 28, dur: 29, del: -14,  op: 0.052 },
  { w: 74, h: 20, l: 38, dur: 17, del: -7,   op: 0.040 },
  { w: 86, h: 24, l: 52, dur: 25, del: -2,   op: 0.033 },
  { w: 48, h: 14, l: 62, dur: 15, del: -11,  op: 0.060 },
  { w: 66, h: 18, l: 72, dur: 27, del: -16,  op: 0.044 },
  { w: 80, h: 22, l: 82, dur: 12, del: -13,  op: 0.036 },
  { w: 54, h: 16, l: 92, dur: 20, del: -0.5, op: 0.055 },
  { w: 42, h: 12, l: 96, dur: 18, del: -19,  op: 0.048 },
];

export default function AnimatedBackground() {
  return (
    <div className="anim-bg" aria-hidden="true">
      {BLOCKS.map((b, i) => (
        <div
          key={i}
          className="anim-block"
          style={{
            width: b.w,
            height: b.h,
            left: `${b.l}%`,
            opacity: b.op,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.del}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
