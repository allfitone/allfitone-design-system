/**
 * Third-party marks: someone else's identity, not part of the Allfit icon vocabulary.
 *
 * `GoogleGlyph` is Google's own "G", so a "Continue with Google" button carries the
 * mark people recognise. The geometry and colours are copied from Google's official
 * sign-in bundle (https://developers.google.com/static/identity/images/signin-assets.zip),
 * the same in its light, dark and neutral files. Google's branding guidelines govern
 * it (https://developers.google.com/identity/branding-guidelines): always in full
 * colour, never recoloured, never redrawn, and never on its own without a bordered
 * button and text. The G is cropped from the bundle's 40 px tile to its 20 px box.
 *
 * Each instance derives its mask, clip and filter ids from `useId`, so two buttons on
 * one page never share a definition.
 */

import { useId, type SVGProps } from "react";

export type GoogleGlyphProps = Omit<
  SVGProps<SVGSVGElement>,
  "children" | "viewBox" | "width" | "height" | "fill" | "color"
> & {
  /** Rendered size in px. Google's web button uses 20. */
  readonly size?: number;
  /** Accessible name when the glyph carries meaning on its own. */
  readonly title?: string;
  /** Hidden from assistive technology; the button's text already names the action. */
  readonly decorative?: boolean;
};

const G_PATH =
  "M29.3987 18.1814H19.9849V22.0445H25.3598C25.1286 23.294 24.4294 24.3596 23.3676 25.0712C22.4746 25.6716 21.3266 26.0211 19.9849 26.0211C17.3864 26.0211 15.1823 24.2666 14.3947 21.9004C14.1952 21.2989 14.0853 20.6599 14.0853 19.9983C14.0853 19.3367 14.1952 18.6966 14.3947 18.0962C15.1823 15.7311 17.3864 13.9755 19.9849 13.9755C21.4524 13.9755 22.767 14.4816 23.8039 15.4713L26.6653 12.6057C24.936 10.9908 22.6786 10 19.9849 10C16.0832 10 12.705 12.2414 11.0618 15.5076C10.383 16.8592 10 18.3834 10 19.9994C10 21.6155 10.383 23.1396 11.0618 24.4913C12.705 27.7597 16.0832 30 19.9849 30C22.6797 30 24.9485 29.1137 26.6018 27.5861C28.4887 25.8452 29.5732 23.2702 29.5732 20.2275C29.5732 19.5182 29.5131 18.835 29.3987 18.1825V18.1814Z";

const DISC_PATH =
  "M7.25922 19.7927C7.25922 12.6759 13.0209 6.90668 20.1283 6.90668C27.2357 6.90668 32.9973 12.6759 32.9973 19.7927C32.9973 26.9094 27.2357 32.6786 20.1283 32.6786C13.0209 32.6786 7.25921 26.9094 7.25922 19.7927Z";

/** Google's angular gradient for the G, stop for stop. */
const CONIC_GRADIENT =
  "conic-gradient(from 90deg,rgba(255,70,65,1) 0deg,rgba(255,70,65,1) 4.14555deg,rgba(49,134,255,1) 39.154deg,rgba(49,134,255,1) 72.0044deg,rgba(0,165,183,1) 96.7463deg,rgba(14,188,95,1) 120.897deg,rgba(14,188,95,1) 154.722deg,rgba(108,196,0,1) 179.136deg,rgba(255,204,0,1) 203.588deg,rgba(255,211,20,1) 226.915deg,rgba(255,204,0,1) 251.688deg,rgba(255,106,43,1) 273.129deg,rgba(253,70,65,1) 289.305deg,rgba(255,70,65,1) 359.593deg,rgba(255,70,65,1) 360deg)";

/** The soft colour lobes Google layers over the gradient, each with its blur box. */
const LOBES = [
  { filter: [12.9977, 14.828, 14.1038, 10.8265], cx: 20.0496, cy: 20.2413, rx: 5.39634, ry: 2.83537, rotate: 24.4473, fill: "#3186FF" },
  { filter: [23.9146, 13.1219, 18.8784, 10.1871], cx: 33.3538, cy: 18.2155, rx: 7.43918, ry: 3.09357, rotate: 0, fill: "#3186FF" },
  { filter: [15.8659, 11.8415, 18.8171, 8.7561], cx: 25.2744, cy: 16.2195, rx: 7.40854, ry: 2.37805, rotate: 0, fill: "#FF4641" },
  { filter: [20.1341, 8.54878, 18.8171, 8.7561], cx: 29.5427, cy: 12.9268, rx: 7.40854, ry: 2.37805, rotate: 0, fill: "#FF5B8B" },
  { filter: [13.9756, 14.7683, 21.0122, 10.2195], cx: 24.4817, cy: 19.878, rx: 8.5061, ry: 3.10976, rotate: 0, fill: "#3186FF" },
  { filter: [19.0404, 9.00419, 12.2878, 10.0309], cx: 25.1842, cy: 14.0197, rx: 4.53882, ry: 2.37805, rotate: -28.6599, fill: "#FF4641" },
] as const;

function Blur({ id, box }: { id: string; box: readonly [number, number, number, number] }) {
  const [x, y, width, height] = box;
  return (
    <filter
      id={id}
      x={x}
      y={y}
      width={width}
      height={height}
      filterUnits="userSpaceOnUse"
      colorInterpolationFilters="sRGB"
    >
      <feFlood floodOpacity="0" result="BackgroundImageFix" />
      <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
      <feGaussianBlur stdDeviation="1" />
    </filter>
  );
}

export function GoogleGlyph({ size = 20, title, decorative, ...props }: GoogleGlyphProps) {
  const id = useId().replace(/[^A-Za-z0-9_-]/g, "");
  const mask = `afo-google-${id}-mask`;
  const clip = `afo-google-${id}-clip`;
  const disc = `afo-google-${id}-disc`;
  const titleId = `afo-google-${id}-title`;
  const named = !decorative && Boolean(title);

  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox="10 10 20 20"
      fill="none"
      focusable="false"
      {...(named
        ? { role: "img", "aria-labelledby": titleId }
        : { "aria-hidden": true })}
      data-slot="google-glyph"
    >
      {named ? <title id={titleId}>{title}</title> : null}
      <mask id={mask} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="10" y="10" width="20" height="20">
        <path d={G_PATH} fill="#E94FFF" />
      </mask>
      <g mask={`url(#${mask})`}>
        <g filter={`url(#${disc})`}>
          <g clipPath={`url(#${clip})`}>
            <g transform="matrix(0.00804129 -0.00805186 0.00804128 0.00805186 19.6819 19.7927)">
              <foreignObject x="-2105.64" y="-2105.64" width="4211.29" height="4211.29">
                <div
                  style={{ background: CONIC_GRADIENT, height: "100%", width: "100%", opacity: 1 }}
                />
              </foreignObject>
            </g>
          </g>
        </g>
        {LOBES.map((lobe, index) => (
          <g key={index} filter={`url(#afo-google-${id}-lobe-${index})`}>
            <ellipse
              cx={lobe.cx}
              cy={lobe.cy}
              rx={lobe.rx}
              ry={lobe.ry}
              {...(lobe.rotate ? { transform: `rotate(${lobe.rotate} ${lobe.cx} ${lobe.cy})` } : {})}
              fill={lobe.fill}
            />
          </g>
        ))}
      </g>
      <defs>
        <Blur id={disc} box={[5.25922, 4.90668, 29.7381, 29.772]} />
        <clipPath id={clip}>
          <path d={DISC_PATH} />
        </clipPath>
        {LOBES.map((lobe, index) => (
          <Blur key={index} id={`afo-google-${id}-lobe-${index}`} box={lobe.filter} />
        ))}
      </defs>
    </svg>
  );
}
