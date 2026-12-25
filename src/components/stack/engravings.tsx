import type { ReactNode } from "react";
import type { LayerId } from "@/lib/layers";

/*
 * The drawings on the sheets, each on a 400 by 400 grid and drawn in the
 * sheet's own colour (currentColor). They are decoration, hidden from screen
 * readers: the skills next to them say the same in words.
 */

/** This page as a wireframe, with its first button selected. */
function Interface() {
  return (
    <g strokeLinejoin="round">
      <path d="M0 52H400" />
      <g strokeWidth="3">
        <path d="m26 20 9 6 9-6M26 28l9 6 9-6" />
        <path strokeLinecap="round" d="M236 27h26M284 27h26M332 27h38" />
        <path strokeLinecap="round" d="M27 178h150M27 192h118" />
      </g>
      <g fill="currentColor" stroke="none" fontSize="35" letterSpacing="-1">
        <text x="26" y="112">
          Every layer
        </text>
        <text x="26" y="148">
          of a web app
        </text>
      </g>
      <rect x="26" y="218" width="96" height="38" rx="7" fill="currentColor" />
      <rect x="134" y="218" width="96" height="38" rx="7" />
      <path d="M312 98 366 130 312 162 258 130ZM258 154l54 32 54-32M258 178l54 32 54-32" />
      <rect x="26" y="292" width="106" height="84" rx="7" />
      <rect x="147" y="292" width="106" height="84" rx="7" />
      <rect x="268" y="292" width="106" height="84" rx="7" />
      <path
        strokeWidth="1.6"
        d="m26 350 30-26 26 22 18-14 32 26M147 350l40-30 30 24 36-22M268 340l28 12 34-34 44 30"
      />
      <path strokeWidth="1.5" strokeDasharray="4 4" d="M18 210H130V264H18Z" />
      <path
        stroke="none"
        fill="currentColor"
        d="M14 206h8v8h-8zM126 206h8v8h-8zM14 260h8v8h-8zM126 260h8v8h-8z"
      />
      <path
        d="m112 244 9 27 6-11 12-5Z"
        fill="var(--ink)"
        stroke="var(--ground)"
      />
    </g>
  );
}

/** The contact form's own handler (src/app/api/contact/route.ts), shortened. */
const HANDLER = `export async function POST(request) {
  const body = await request.json();
  if (body.website) return ok();

  const fields = cleanContact(body);
  const errors = validate(fields);
  if (hasAny(errors)) {
    return reply({ errors }, 422);
  }

  await sendEmail({
    replyTo: fields.email,
    subject: \`From \${fields.name}\`,
    text: fields.message,
  });
  return ok();
}`.split("\n");

function Server() {
  return (
    <g
      fill="currentColor"
      stroke="none"
      fontSize="15"
      fontWeight="400"
      style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}
    >
      {HANDLER.map((line, i) => {
        const text = line.trimStart();
        const indent = line.length - text.length;
        return (
          text && (
            <text key={i} x={26 + indent * 9} y={46 + i * 19.6}>
              {text}
            </text>
          )
        );
      })}
    </g>
  );
}

const STEPS = ["Live", "Build", "Types", "Lint"];

/** A branch merging into main, and the checks a change passes to go live. */
function Release() {
  return (
    <>
      <path d="M70 366V34M70 300C70 262 130 270 130 236V170C130 136 70 142 70 104" />
      <g fill="var(--ground)">
        <circle cx="70" cy="340" r="9" />
        <circle cx="70" cy="300" r="9" />
        <circle cx="130" cy="236" r="9" />
        <circle cx="130" cy="170" r="9" />
      </g>
      <g fill="currentColor">
        <circle cx="70" cy="104" r="9" />
        <circle cx="70" cy="56" r="9" />
      </g>
      {STEPS.map((step, i) => (
        <g key={step} transform={`translate(190 ${40 + i * 86})`}>
          <rect width="170" height="62" rx="8" />
          {i > 0 && <path d="M85 0v-24" />}
          {i === 0 ? (
            <circle cx="30" cy="31" r="7" fill="currentColor" />
          ) : (
            <path
              d="m20 32 7 8 14-16"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <text x="58" y="39" fontSize="24" fill="currentColor" stroke="none">
            {step}
          </text>
        </g>
      ))}
    </>
  );
}

const DRAWINGS: Record<LayerId, () => ReactNode> = {
  frontend: Interface,
  backend: Server,
  tools: Release,
};

export function Engraving({ layer }: { layer: LayerId }) {
  const Drawing = DRAWINGS[layer];
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      fontWeight="600"
    >
      <Drawing />
    </svg>
  );
}
