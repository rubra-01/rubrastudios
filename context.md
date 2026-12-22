Build a great bcool, clean , light themed website, Rubra. the brand name is Rubra studios, but i write Rubra. i have given you logos, build a full website, with proper style set, like choose a ctyle for it and build every page. when you land on website you see about rubra. it is actually a creative agency, we build people ads, graphic design, website, 3d models and art, social media handling, portfolios,all kinds. show that, have many pages in this website, in about also include that the ceo is Areeb Altaf Dar . website: areebaltaf.online he lives in kashmir, include if nesasary. make the website profesional and have good elements not ai slop. when we land on website, a pop up pops up, showing what you want us to build, like say something like that where people will select what they want to build, then show many categories, in a good, clean ux, intresting way, and interactive way. show options for all the things we offer, all kinds, web development, then sub categories and all. also include other options in all where they will write themselves. then there will be message tab, that willbe optional, and there will be email tab mandatory, mobile number also, it should not be mandatory. address should be also tehre and similar item that i will need, then when theysubmit it, i shall recieve it on my email: rubra.001@gmail.com if you cant do that then make it store all the details in supabase, i mean ll details, user details device details, location fetched, who was active when was active, activity in my website, statistics all the statistics and graohs etc and keep that on admin page under /admin where i can login by entering my email rubra.001@gmail.com and password rubra@studios and it will show me a proper organised dasboard and all the users online, monthly , total, who submited, and most impportantly what someone wants, like the form details, it should pop up an alert. and i fou can , it should send message to my whattsapp number 9797880882, like the notification when a user enters details. and when a user enters submit, an animation plays of done. or check mark. saying thankyou, we will contact you soon. make all the pages, dont make it ai slop, make it look like a brand, use gradiends, use soft blends and blurs in the background, blended to make the background cool, you know what i mean? use elements like that, use brand colours, but dont make it look boring, add things to makae it look like we actually know design, like dotts, dotted background, etc, all the good design things. use buttons and elements of proper colour theory, like a good design and colour combinations, like grey buttons and all. and use this button animation and style in the form that a user has to fill, a popup form import FlyingButton from './FlyingButton';

<div style={{ position: 'relative', height: 440 }}>

  <FlyingButton

    theme="dark"

    size="medium"

    altitude={170}

    hoverTime={2.4}

    jets={2}

    thrusters

    trigger="hover"

    carryCursor

    smoke={1}

    turbulence={1}

    wobble={1}

    ramp={false}

    thrustColor="#ff0000"

    smokeColor="#eef1f6"

    onClick={() => console.log('Lift off')}

  >

    Take off

  </FlyingButton>

</div> 

make sure to create a proper animation like when the button animation is like rocket, the next thankyou message should appear like if blended, like rocket take off. 

use this for the footer of every page : the gradient prompt that i attached import GradientASCII from './GradientASCII';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GradientASCII
    colors={["#9f1239","#f43f5e","#fda4af","#fff1f2"]}
    shape="rise"
    characters=" =+xX0S8#@"
    cellSize={22}
    density={0.8}
  />
</div>
in the work with us page or similar page that you will build use this orb it should say work with us and have exact this animation and style on the websites background i have attacjhed it as well.import CrystalizedBall from './CrystalizedBall';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>

  <CrystalizedBall

    preset="plasma"

    color="#ff6464"

    size={0.7}

    crackle={0.85}

    fill={0.5}

    interactive

    hoverStrength={0.7}

  />

</div>
use exactly this style border for the divs and boxes , like normal boxes , testimonoials, all the small rectangular boxes, use this boarder exactly ## Integrate the <BorderGlow /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: BorderGlow
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import BorderGlow from './BorderGlow';

<BorderGlow
  edgeSensitivity={30}
  glowColor="40 80 80"
  backgroundColor="#120F17"
  borderRadius={28}
  glowRadius={40}
  glowIntensity={1.0}
  coneSpread={25}
  animated={false}
  colors={['#c084fc', '#f472b6', '#38bdf8']}
>
  <div style={{ padding: '2em' }}>
    <h2>Your Content Here</h2>
    <p>Hover near the edges to see the glow.</p>
  </div>
</BorderGlow>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | Content rendered inside the card. |
| className | string | "" | Additional CSS classes for the outer wrapper. |
| edgeSensitivity | number | 30 | How close the pointer must be to the edge for the glow to appear (0-100). |
| glowColor | string | "40 80 80" | HSL values for the glow color, as "H S L" (e.g. "40 80 80"). |
| backgroundColor | string | "#120F17" | Background color of the card. |
| borderRadius | number | 28 | Corner radius of the card in pixels. |
| glowRadius | number | 40 | How far the outer glow extends beyond the card in pixels. |
| glowIntensity | number | 1.0 | Multiplier for glow opacity (0.1-3.0). |
| coneSpread | number | 25 | Width of the directional cone mask as a percentage (5-45). |
| animated | boolean | false | Play an intro sweep animation on mount. |
| colors | string[] | [...] | Array of 3 hex colors for the mesh gradient border, distributed across positions. |

### Full Component Source
```jsx
'use client';

import { useRef, useCallback, useEffect } from 'react';
import './BorderGlow.css';

function parseHSL(hslStr) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 40, s: 80, l: 80 };
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

function buildGlowVars(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10'];
  const vars = {};
  for (let i = 0; i < opacities.length; i++) {
    vars[`--glow-color${keys[i]}`] = `hsl(${base} / ${Math.min(opacities[i] * intensity, 100)}%)`;
  }
  return vars;
}

const GRADIENT_POSITIONS = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
const GRADIENT_KEYS = ['--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four', '--gradient-five', '--gradient-six', '--gradient-seven'];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors) {
  const vars = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] = `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`;
  }
  vars['--gradient-base'] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

function isLightColor(color) {
  const value = color.trim().replace('#', '');
  if (!/^[\da-f]{3}([\da-f]{3})?$/i.test(value)) return false;
  const hex = value.length === 3 ? value.split('').map(char => char + char).join('') : value;
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 180;
}

function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
function easeInCubic(x) { return x * x * x; }

function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, ease = easeOutCubic, onUpdate, onEnd }) {
  const t0 = performance.now() + delay;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  setTimeout(() => requestAnimationFrame(tick), delay);
}

const BorderGlow = ({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = '40 80 80',
  backgroundColor = '#120F17',
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1.0,
  coneSpread = 25,
  animated = false,
  colors = ['#c084fc', '#f472b6', '#38bdf8'],
  fillOpacity = 0.5,
}) => {
  const cardRef = useRef(null);

  const getCenterOfElement = useCallback((el) => {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2];
  }, []);

  const getEdgeProximity = useCallback((el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    let kx = Infinity;
    let ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  }, [getCenterOfElement]);

  const getCursorAngle = useCallback((el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    const radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  }, [getCenterOfElement]);

  const handlePointerMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const edge = getEdgeProximity(card, x, y);
    const angle = getCursorAngle(card, x, y);

    card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(3)}`);
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`);
  }, [getEdgeProximity, getCursorAngle]);

  useEffect(() => {
    if (!animated || !cardRef.current) return;
    const card = cardRef.current;
    const angleStart = 110;
    const angleEnd = 465;
    card.classList.add('sweep-active');
    card.style.setProperty('--cursor-angle', `${angleStart}deg`);

    animateValue({ duration: 500, onUpdate: v => card.style.setProperty('--edge-proximity', v) });
    animateValue({ ease: easeInCubic, duration: 1500, end: 50, onUpdate: v => {
      card.style.setProperty('--cursor-angle', `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`);
    }});
    animateValue({ ease: easeOutCubic, delay: 1500, duration: 2250, start: 50, end: 100, onUpdate: v => {
      card.style.setProperty('--cursor-angle', `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`);
    }});
    animateValue({ ease: easeInCubic, delay: 2500, duration: 1500, start: 100, end: 0,
      onUpdate: v => card.style.setProperty('--edge-proximity', v),
      onEnd: () => card.classList.remove('sweep-active'),
    });
  }, [animated]);

  const glowVars = buildGlowVars(glowColor, glowIntensity);
  const lightSurface = isLightColor(backgroundColor);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card${lightSurface ? ' border-glow-card--light' : ''} ${className}`}
      style={{
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': `${borderRadius}px`,
        '--glow-padding': `${glowRadius}px`,
        '--cone-spread': coneSpread,
        '--fill-opacity': fillOpacity,
        ...glowVars,
        ...buildGradientVars(colors),
      }}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;

```

### Component CSS
```css
.border-glow-card {
  --edge-proximity: 0;
  --cursor-angle: 45deg;
  --edge-sensitivity: 30;
  --color-sensitivity: calc(var(--edge-sensitivity) + 20);
  --border-radius: 28px;
  --glow-padding: 40px;
  --cone-spread: 25;

  position: relative;
  border-radius: var(--border-radius);
  isolation: isolate;
  transform: translate3d(0, 0, 0.01px);
  display: grid;
  border: 1px solid rgb(255 255 255 / 15%);
  background: var(--card-bg, #120F17);
  overflow: visible;
  box-shadow:
    rgba(0, 0, 0, 0.1) 0px 1px 2px,
    rgba(0, 0, 0, 0.1) 0px 2px 4px,
    rgba(0, 0, 0, 0.1) 0px 4px 8px,
    rgba(0, 0, 0, 0.1) 0px 8px 16px,
    rgba(0, 0, 0, 0.1) 0px 16px 32px,
    rgba(0, 0, 0, 0.1) 0px 32px 64px;
}

.border-glow-card--light {
  border-color: rgb(24 24 27 / 12%);
  box-shadow:
    rgb(24 24 27 / 4%) 0 1px 2px,
    rgb(24 24 27 / 5%) 0 8px 24px;
}

.border-glow-card--light::after,
.border-glow-card--light > .edge-light {
  mix-blend-mode: normal;
}

.border-glow-card::before,
.border-glow-card::after,
.border-glow-card > .edge-light {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  transition: opacity 0.25s ease-out;
  z-index: -1;
}

.border-glow-card:not(:hover):not(.sweep-active)::before,
.border-glow-card:not(:hover):not(.sweep-active)::after,
.border-glow-card:not(:hover):not(.sweep-active) > .edge-light {
  opacity: 0;
  transition: opacity 0.75s ease-in-out;
}

/* colored mesh-gradient border */
.border-glow-card::before {
  border: 1px solid transparent;
  background:
    linear-gradient(var(--card-bg, #120F17) 0 100%) padding-box,
    linear-gradient(rgb(255 255 255 / 0%) 0% 100%) border-box,
    var(--gradient-one, radial-gradient(at 80% 55%, hsla(268, 100%, 76%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-two, radial-gradient(at 69% 34%, hsla(349, 100%, 74%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-three, radial-gradient(at 8% 6%, hsla(136, 100%, 78%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-four, radial-gradient(at 41% 38%, hsla(192, 100%, 64%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-five, radial-gradient(at 86% 85%, hsla(186, 100%, 74%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-six, radial-gradient(at 82% 18%, hsla(52, 100%, 65%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-seven, radial-gradient(at 51% 4%, hsla(12, 100%, 72%, 1) 0px, transparent 50%)) border-box,
    var(--gradient-base, linear-gradient(#c299ff 0 100%)) border-box;

  opacity: calc((var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity)));

  mask-image:
    conic-gradient(
      from var(--cursor-angle) at center,
      black calc(var(--cone-spread) * 1%),
      transparent calc((var(--cone-spread) + 15) * 1%),
      transparent calc((100 - var(--cone-spread) - 15) * 1%),
      black calc((100 - var(--cone-spread)) * 1%)
    );
}

/* colored mesh-gradient background fill near edges */
.border-glow-card::after {
  border: 1px solid transparent;
  background:
    var(--gradient-one, radial-gradient(at 80% 55%, hsla(268, 100%, 76%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-two, radial-gradient(at 69% 34%, hsla(349, 100%, 74%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-three, radial-gradient(at 8% 6%, hsla(136, 100%, 78%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-four, radial-gradient(at 41% 38%, hsla(192, 100%, 64%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-five, radial-gradient(at 86% 85%, hsla(186, 100%, 74%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-six, radial-gradient(at 82% 18%, hsla(52, 100%, 65%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-seven, radial-gradient(at 51% 4%, hsla(12, 100%, 72%, 1) 0px, transparent 50%)) padding-box,
    var(--gradient-base, linear-gradient(#c299ff 0 100%)) padding-box;

  mask-image:
    linear-gradient(to bottom, black, black),
    radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%),
    radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%),
    radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%),
    radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%),
    radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%),
    conic-gradient(from var(--cursor-angle) at center, transparent 5%, black 15%, black 85%, transparent 95%);

  mask-composite: subtract, add, add, add, add, add;
  opacity: calc(var(--fill-opacity, 0.5) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity)));
  mix-blend-mode: soft-light;
}

/* outer glow layer */
.border-glow-card > .edge-light {
  inset: calc(var(--glow-padding) * -1);
  pointer-events: none;
  z-index: 1;

  mask-image:
    conic-gradient(
      from var(--cursor-angle) at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%
    );

  opacity: calc((var(--edge-proximity) - var(--edge-sensitivity)) / (100 - var(--edge-sensitivity)));
  mix-blend-mode: plus-lighter;
}

.border-glow-card > .edge-light::before {
  content: "";
  position: absolute;
  inset: var(--glow-padding);
  border-radius: inherit;
  box-shadow:
    inset 0 0 0 1px var(--glow-color, hsl(40deg 80% 80% / 100%)),
    inset 0 0 1px 0 var(--glow-color-60, hsl(40deg 80% 80% / 60%)),
    inset 0 0 3px 0 var(--glow-color-50, hsl(40deg 80% 80% / 50%)),
    inset 0 0 6px 0 var(--glow-color-40, hsl(40deg 80% 80% / 40%)),
    inset 0 0 15px 0 var(--glow-color-30, hsl(40deg 80% 80% / 30%)),
    inset 0 0 25px 2px var(--glow-color-20, hsl(40deg 80% 80% / 20%)),
    inset 0 0 50px 2px var(--glow-color-10, hsl(40deg 80% 80% / 10%)),
    0 0 1px 0 var(--glow-color-60, hsl(40deg 80% 80% / 60%)),
    0 0 3px 0 var(--glow-color-50, hsl(40deg 80% 80% / 50%)),
    0 0 6px 0 var(--glow-color-40, hsl(40deg 80% 80% / 40%)),
    0 0 15px 0 var(--glow-color-30, hsl(40deg 80% 80% / 30%)),
    0 0 25px 2px var(--glow-color-20, hsl(40deg 80% 80% / 20%)),
    0 0 50px 2px var(--glow-color-10, hsl(40deg 80% 80% / 10%));
}

.border-glow-inner {
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: auto;
  z-index: 1;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.
import BorderGlow from './BorderGlow';

<BorderGlow
  edgeSensitivity={30}
  glowColor="40 80 80"
  backgroundColor="#120F17"
  borderRadius={28}
  glowRadius={40}
  glowIntensity={1.0}
  coneSpread={25}
  animated={false}
  colors={['#c084fc', '#f472b6', '#38bdf8']}
>
  <div style={{ padding: '2em' }}>
    <h2>Your Content Here</h2>
    <p>Hover near the edges to see the glow.</p>
  </div>
</BorderGlow>
for the user sumited form tha a user has to fill regarding what he wants , have this as the border for that popup import ElectricBorder from './ElectricBorder';

<ElectricBorder
  color="#7df9ff"
  speed={1}
  chaos={0.5}
  spread={0.6}
  strands={3}
  thickness={1.5}
  borderRadius={24}
>
  <div style={{ width: 300, height: 360, borderRadius: 24 }}>
    Your content
  </div>
</ElectricBorder>
## Integrate the <ElectricBorder /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: ElectricBorder
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import ElectricBorder from './ElectricBorder';

<ElectricBorder
  color="#7df9ff"
  speed={1}
  chaos={0.5}
  spread={0.6}
  strands={3}
  thickness={1.5}
  borderRadius={24}
>
  <div style={{ width: 300, height: 360, borderRadius: 24 }}>
    Your content
  </div>
</ElectricBorder>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | Content wrapped by the electric border. |
| color | string | '#7df9ff' | Color of the current. The strands burn whiter at their core. |
| glowColor | string | - | Color of the glow around the strands. Defaults to color. |
| speed | number | 1 | How fast the current crackles and moves. |
| chaos | number | 0.5 | How jagged the strands are, from 0 to 2. |
| spread | number | 0.6 | How far the strands wander from the edge, from 0 to 2. |
| thickness | number | 1.5 | Thickness of the strands, in px. |
| strands | number | 3 | Number of strands running along the edge, from 1 to 6. |
| glow | number | 0.6 | Strength of the glow around the border. |
| intensity | number | 0.8 | Overall brightness of the current. |
| arcs | number | 1 | How often sparks leap off the border. 0 turns them off. |
| flicker | number | 0.5 | How much the current flickers, from 0 to 1. |
| borderRadius | number | 24 | Corner radius of the border, in px. Match it to your content. |
| offset | number | 0 | Moves the border outward from the edge of the content, in px. Negative values move it inward. |
| active | boolean | true | Powers the border on or off. Turning it on sends the current racing around the edge again. |
| intro | boolean | true | The current races around the edge from the top when the border mounts. |
| interactive | boolean | true | The current surges near the cursor and clicks send a jolt around the edge. |
| cursorRadius | number | 90 | Size of the area around the cursor where the current surges, in px. |
| theme | 'dark' | 'light' | 'dark' | Glowing light for dark pages, or crisp ink with a white core for light ones. |
| className | string | '' | Extra class names for the wrapper. |
| style | CSSProperties | - | Inline styles for the wrapper. |

### Full Component Source
```jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import './ElectricBorder.css';

const ARCS = 4;
const PULSES = 3;
const MARGIN = 64;
const PIXEL_BUDGET = 3e6;
const SURGE_SPEED = 560;
const HALF_PI = Math.PI / 2;

const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 uSize;
uniform float uRatio;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform vec3 uParam;
uniform float uPerimeter;
uniform vec4 uCells;
uniform vec2 uSoft;
uniform float uTime;
uniform float uPower;
uniform float uReveal;
uniform vec3 uHover;
uniform float uHoverRadius;
uniform vec4 uPulses[${PULSES}];
uniform vec3 uCore;
uniform vec3 uGlowColor;
uniform float uIntensity;
uniform float uGlow;
uniform float uThickness;
uniform float uStrands;
uniform float uChaos;
uniform float uSpread;
uniform float uFlicker;
uniform float uInk;
uniform vec4 uArcEnds[${ARCS}];
uniform vec4 uArcShape[${ARCS}];

out vec4 fragColor;

uint scramble(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}

vec2 slant(uint x, uint y, uint seed) {
  uint h = scramble(x * 0x8da6b343u + y * 0xd8163841u + seed * 0xcb1ab31fu);
  return vec2(uvec2(h, h >> 8u) & 255u) / 127.5 - 1.0;
}

vec2 ring(vec2 p, float period, uint seed) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float du = 30.0 * f.x * f.x * (f.x * (f.x - 2.0) + 1.0);
  uint x0 = uint(mod(i.x, period));
  uint x1 = uint(mod(i.x + 1.0, period));
  uint y0 = uint(i.y + 65536.0);
  vec2 ga = slant(x0, y0, seed);
  vec2 gb = slant(x1, y0, seed);
  vec2 gc = slant(x0, y0 + 1u, seed);
  vec2 gd = slant(x1, y0 + 1u, seed);
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  float gx = ga.x + u.x * (gb.x - ga.x) + u.y * (gc.x - ga.x) + u.x * u.y * (ga.x - gb.x - gc.x + gd.x);
  return vec2(value, gx + du * (vb - va + u.y * k));
}

float wobble(float x, uint seed) {
  return ring(vec2(x, 0.5), 1048576.0, seed).x;
}

vec2 frameAt(vec2 p) {
  vec2 inner = max(uHalf - uRadius, 0.0);
  vec2 q = abs(p) - inner;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float quarter = uPerimeter * 0.25;
  vec2 v = abs(p) - uParam.xy;
  float t;
  if (v.x > 0.0 && v.y > 0.0) t = uParam.x + uParam.z * atan(v.x, v.y);
  else if (v.x > v.y) t = uParam.x + 1.5707963 * uParam.z + uParam.y - abs(p.y);
  else t = abs(p.x);
  t = clamp(t, 0.0, quarter);
  float s = p.x >= 0.0 ? (p.y < 0.0 ? t : 2.0 * quarter - t) : (p.y < 0.0 ? 4.0 * quarter - t : 2.0 * quarter + t);
  return vec2(s, d);
}

vec2 glowShape(float line, float spread, float w) {
  float x = abs(line);
  float y = abs(spread);
  return vec2(exp(-x * x / (w * w * 0.5)) + exp(-y / (w * 2.2)) * 0.6, exp(-y / (w * 4.5)) * 0.5);
}

void addArc(vec2 p, vec4 ends, vec4 info, float t, inout vec3 light, inout float energy, inout float hot) {
  if (info.y < 0.002) return;
  vec2 ab = ends.zw - ends.xy;
  float len = max(length(ab), 1.0);
  vec2 dir = ab / len;
  vec2 rel = p - ends.xy;
  float along = dot(rel, dir);
  float side = dot(rel, vec2(-dir.y, dir.x));
  float margin = abs(info.x) + (0.6 + uChaos) * (2.0 + len * 0.08) + uThickness * 12.0 + 10.0;
  if (along < -margin || along > len + margin || abs(side) > margin) return;
  float u = clamp(along / len, 0.0, 1.0);
  float taper = sin(3.14159265 * u);
  float settle = smoothstep(0.0, 0.15, u) * smoothstep(1.0, 0.85, u);
  float bendSlope = 3.14159265 / len * cos(3.14159265 * u) * settle;
  float beyond = max(-along, 0.0) + max(along - len, 0.0);
  for (int c = 0; c < 2; c++) {
    uint seed = uint(info.z * 131.0) + uint(c) * 29u + 7u;
    float jag = 0.0;
    float jagSlope = 0.0;
    float wave = max(len * 0.3, 14.0);
    float weight = (0.6 + uChaos) * (1.5 + len * 0.05) * (c == 0 ? 1.0 : 1.5);
    for (int o = 0; o < 3; o++) {
      vec2 n = ring(vec2(along / wave + info.z * 3.0, t * (1.4 + float(o) * 1.1)), 1048576.0, seed + uint(o));
      jag += n.x * weight;
      jagSlope += n.y * weight / wave;
      wave *= 0.42;
      weight *= 0.4;
    }
    float offset = (info.x + jag) * taper;
    float offsetSlope = (info.x + jag) * bendSlope + jagSlope * taper * settle;
    float across = (side - offset) / sqrt(1.0 + offsetSlope * offsetSlope);
    float gap = length(vec2(beyond, across));
    float w = uThickness * (c == 0 ? 0.9 : 0.6);
    vec2 g = glowShape(gap, gap, w);
    float k = info.y * (c == 0 ? 1.0 : 0.45);
    light += (uCore * g.x + uGlowColor * g.y * uGlow) * k;
    energy += (g.x + g.y * uGlow) * k;
    hot += exp(-gap * gap / (w * w * 0.16)) * k * (c == 0 ? 1.0 : 0.0);
  }
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / uRatio, uSize.y - gl_FragCoord.y / uRatio);
  vec2 frame = frameAt(p - uCenter);
  float s = frame.x;
  float d = frame.y;
  float t = uTime;
  vec3 light = vec3(0.0);
  float energy = 0.0;
  float hot = 0.0;

  float along = min(s, uPerimeter - s);
  float front = uReveal * (uPerimeter * 0.5 + 80.0);
  float shown = smoothstep(front, front - 70.0, along) * uPower;
  float flare = uReveal < 1.0 ? exp(-pow((along - front + 30.0) / 26.0, 2.0)) * uPower : 0.0;

  vec2 toHover = p - uHover.xy;
  float heat = uHover.z * exp(-dot(toHover, toHover) / (uHoverRadius * uHoverRadius));
  float surge = 0.0;
  for (int i = 0; i < ${PULSES}; i++) {
    vec4 pulse = uPulses[i];
    if (pulse.z <= 0.0) continue;
    float gap = abs(s - pulse.x);
    gap = min(gap, uPerimeter - gap);
    float wave = (gap - pulse.y * ${SURGE_SPEED}.0) / 46.0;
    surge += exp(-wave * wave) * pulse.z * exp(-pulse.y * 1.2);
  }
  heat = min(heat * 0.7 + surge * 0.8 + flare * 0.6, 1.2);
  vec2 inset = min(p, uSize - p);
  float frameFade = smoothstep(0.0, 14.0, min(inset.x, inset.y));

  float edge = abs(d);
  float inward = d < 0.0 ? exp(d / 14.0) : 1.0;
  float bloom = (exp(-edge / 3.0) * 0.1 + exp(-edge / 16.0) * 0.05 * inward) * uGlow * (1.0 + heat * 0.6) * shown;
  light += uGlowColor * bloom;
  energy += bloom;

  float bendAmp = uSpread * 16.0 * (1.0 + heat * 0.35);
  float rippleAmp = uSpread * 6.0 * (1.0 + heat * 0.3);
  float crinkleAmp = uChaos * 4.5 * (1.0 + heat * 0.3);
  float squeeze = min(1.0, 34.0 / max((bendAmp + rippleAmp) * 1.6 + crinkleAmp, 1e-3));
  bendAmp *= squeeze;
  rippleAmp *= squeeze;
  crinkleAmp *= squeeze;
  float reach = (bendAmp * 1.9 + rippleAmp + crinkleAmp * 1.6) * 1.3 + uThickness * 14.0 + 8.0;
  if (edge < reach && shown > 0.0) {
    float fade = smoothstep(reach, reach * 0.55, edge);
    float count = min(uStrands + heat * 1.2, 6.0);
    float slopeScale = 1.0 / uPerimeter;
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      if (fi >= ceil(count)) break;
      float present = clamp(count - fi, 0.0, 1.0);
      uint seed = uint(i) * 7u + 3u;
      float lead = i == 0 ? 1.0 : 0.0;
      float range = mix(1.35 + fi * 0.18, 0.7, lead);
      float x = s * slopeScale;
      vec2 a = ring(vec2(x * uCells.x, t * 0.7 + fi * 3.1), uCells.x, seed);
      vec2 b = ring(vec2(x * uCells.y, t * 1.9 + fi * 1.7), uCells.y, seed + 1u);
      vec2 c = ring(vec2(x * uCells.z, t * 4.6 + fi * 0.9), uCells.z, seed + 2u);
      vec2 e = ring(vec2(x * uCells.w, t * 6.8), uCells.w, seed + 3u);
      float offset = (a.x * bendAmp + b.x * rippleAmp) * range + (c.x + e.x * 0.35) * crinkleAmp;
      float slope =
        ((a.y * uCells.x * bendAmp + b.y * uCells.y * rippleAmp) * range +
          (c.y * uCells.z + e.y * 0.35 * uCells.w) * crinkleAmp) *
        slopeScale;
      float drift = lead > 0.5 ? 0.0 : wobble(fi * 7.3, seed + 9u) * 2.5 * uSpread;
      offset += drift;
      float across = (d - offset) / sqrt(1.0 + slope * slope);
      float spread = d - a.x * bendAmp * range - drift;
      float swell = 0.5 + 0.5 * ring(vec2(x * uSoft.y, t * 2.0 + fi * 5.1), uSoft.y, seed + 8u).x;
      float w = uThickness * mix(0.55, 1.0, lead) * (0.5 + swell);
      float vis = mix(0.3 + 0.45 * smoothstep(-0.25, 0.2, ring(vec2(x * uSoft.x, t * 0.5 + fi * 3.7), uSoft.x, seed + 5u).x), 1.0, lead);
      float spark = 1.0 - uFlicker * 0.3 * (0.5 + 0.5 * wobble(t * 13.0 + fi * 2.3, seed + 6u));
      float weight = max(vis, heat * 0.6) * spark * fade * present * (0.7 + 0.6 * swell);
      vec2 g = glowShape(across, spread, w) * weight;
      g.y *= inward;
      float haze = uGlow * (1.0 + heat * 0.5) * (1.0 - uInk * 0.7);
      light += uCore * g.x + uGlowColor * g.y * haze;
      energy += g.x + g.y * haze;
      hot += exp(-across * across / (w * w * 0.16)) * lead * weight;
    }
    light *= shown;
    energy *= shown;
    hot *= shown;
  }

  for (int i = 0; i < ${ARCS}; i++) addArc(p, uArcEnds[i], uArcShape[i], t, light, energy, hot);

  float breath = 1.0 + uFlicker * 0.5 * wobble(t * 4.6 + 7.0, 3u);
  float gain = uIntensity * breath * (1.0 + heat * 0.25) * 1.4;
  light *= frameFade;
  energy *= frameFade;
  hot *= frameFade;
  float alpha = 1.0 - exp(-energy * gain);
  vec3 color = mix(1.0 - exp(-light * gain), alpha * light / max(energy, 1e-4), uInk);
  color = mix(color, vec3(alpha), clamp(hot, 0.0, 1.0) * uInk * 0.85);
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  alpha = clamp(alpha + grain, 0.0, 1.0);
  fragColor = vec4(clamp(color + grain, 0.0, alpha), alpha);
}`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseColor = value => {
  const text = String(value || '').trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, digit => digit + digit) : hex[1];
    return [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16) / 255);
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
  if (rgb) return [rgb[1], rgb[2], rgb[3]].map(channel => clamp(parseFloat(channel) / 255, 0, 1));
  if (typeof document !== 'undefined') {
    const context = document.createElement('canvas').getContext('2d');
    if (context) {
      context.fillStyle = '#000000';
      context.fillStyle = text;
      const normal = String(context.fillStyle);
      if (normal !== '#000000' || /^(#0{3}|#0{6}|black)$/i.test(text)) return parseColor(normal);
    }
  }
  return [0.49, 0.98, 1];
};

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const link = gl => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = vertex && fragment ? gl.createProgram() : null;
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let index = 0; index < count; index++) {
    const info = gl.getActiveUniform(program, index);
    if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};

const roundBox = (x, y, hx, hy, r) => {
  const qx = Math.abs(x) - (hx - r);
  const qy = Math.abs(y) - (hy - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
};

const pathOf = (width, height, radius, offset) => {
  const hx = Math.max(1, width / 2 + offset);
  const hy = Math.max(1, height / 2 + offset);
  const r = clamp(radius + offset, 0, Math.min(hx, hy));
  const vr = Math.min(r + 48, Math.min(hx, hy));
  const ax = hx - vr;
  const ay = hy - vr;
  const quarter = ax + ay + HALF_PI * vr;
  return { hx, hy, r, vr, ax, ay, quarter, perimeter: quarter * 4 };
};

const pointOn = (path, s) => {
  const { hx, hy, r, vr, ax, ay, quarter, perimeter } = path;
  const u = ((s % perimeter) + perimeter) % perimeter;
  const part = Math.min(3, Math.floor(u / quarter));
  const rest = u - part * quarter;
  const local = part % 2 ? quarter - rest : rest;
  let x;
  let y;
  if (local <= ax) {
    x = local;
    y = -hy;
  } else if (local <= ax + HALF_PI * vr) {
    const angle = vr > 0 ? (local - ax) / vr : 0;
    const dx = Math.sin(angle);
    const dy = -Math.cos(angle);
    let low = 0;
    let high = vr + r + 2;
    for (let step = 0; step < 18; step++) {
      const mid = (low + high) / 2;
      if (roundBox(ax + dx * mid, -ay + dy * mid, hx, hy, r) < 0) low = mid;
      else high = mid;
    }
    x = ax + dx * low;
    y = -ay + dy * low;
  } else {
    x = hx;
    y = -ay + (local - ax - HALF_PI * vr);
  }
  const flipX = part >= 2 ? -1 : 1;
  const flipY = part === 1 || part === 2 ? -1 : 1;
  const px = x * flipX;
  const py = y * flipY;
  const nx = roundBox(px + 0.5, py, hx, hy, r) - roundBox(px - 0.5, py, hx, hy, r);
  const ny = roundBox(px, py + 0.5, hx, hy, r) - roundBox(px, py - 0.5, hx, hy, r);
  const length = Math.hypot(nx, ny) || 1;
  return { x: px, y: py, nx: nx / length, ny: ny / length };
};

const nearestOn = (path, x, y) => {
  const { ax, ay, vr, quarter } = path;
  const qx = Math.abs(x) - ax;
  const qy = Math.abs(y) - ay;
  let t;
  if (qx > 0 && qy > 0) t = ax + vr * Math.atan2(qx, qy);
  else if (qx > qy) t = ax + HALF_PI * vr + ay - Math.abs(y);
  else t = Math.abs(x);
  t = clamp(t, 0, quarter);
  if (x >= 0) return y < 0 ? t : 2 * quarter - t;
  return y < 0 ? 4 * quarter - t : 2 * quarter + t;
};

const ElectricBorder = ({
  children,
  color = '#7df9ff',
  glowColor,
  speed = 1,
  chaos = 0.5,
  spread = 0.6,
  thickness = 1.5,
  strands = 3,
  glow = 0.6,
  intensity = 0.8,
  arcs = 1,
  flicker = 0.5,
  borderRadius = 24,
  offset = 0,
  active = true,
  intro = true,
  interactive = true,
  cursorRadius = 90,
  theme = 'dark',
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const [generation, setGeneration] = useState(0);

  const base = parseColor(color);
  const settings = {
    core: base.map(channel => channel + (1 - channel) * 0.55),
    glowColor: glowColor ? parseColor(glowColor) : base,
    speed: Math.max(0, speed),
    chaos: clamp(chaos, 0, 2),
    spread: clamp(spread, 0, 2),
    thickness: Math.max(0.25, thickness),
    strands: clamp(Math.round(strands), 1, 6),
    glow: clamp(glow, 0, 3),
    intensity: Math.max(0, intensity),
    arcs: Math.max(0, arcs),
    flicker: clamp(flicker, 0, 1),
    borderRadius: Math.max(0, borderRadius),
    offset,
    active,
    intro,
    interactive,
    cursorRadius: Math.max(1, cursorRadius),
    light: theme === 'light'
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'default'
    });
    const program = gl ? link(gl) : null;
    if (!gl || !program) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vao = gl.createVertexArray();
    const arcEnds = new Float32Array(ARCS * 4);
    const arcShape = new Float32Array(ARCS * 4);
    const pulseData = new Float32Array(PULSES * 4);
    const size = { width: 1, height: 1, ratio: 1 };
    const pointer = { x: 0, y: 0, over: false, near: false };
    const hover = { x: 0, y: 0, vx: 0, vy: 0, power: 0 };
    const sparks = [];
    const pulses = [];
    const first = settingsRef.current;
    let power = first.active && !(first.intro && !reduced && generation === 0) ? 1 : 0;
    let reveal = power;
    let wasActive = first.active;
    let ink = first.light ? 1 : 0;
    let path = pathOf(1, 1, 0, 0);
    let time = Math.random() * 100;
    let raf = 0;
    let last = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== 'hidden';
    let lost = false;

    const resize = () => {
      const s = settingsRef.current;
      const width = Math.max(1, container.offsetWidth);
      const height = Math.max(1, container.offsetHeight);
      const canvasWidth = width + MARGIN * 2;
      const canvasHeight = height + MARGIN * 2;
      const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (canvasWidth * canvasHeight)));
      const pixelWidth = Math.max(1, Math.round(canvasWidth * ratio));
      const pixelHeight = Math.max(1, Math.round(canvasHeight * ratio));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      canvas.style.width = `${canvasWidth}px`;
      canvas.style.height = `${canvasHeight}px`;
      Object.assign(size, { width, height, ratio: pixelWidth / canvasWidth });
      path = pathOf(width, height, s.borderRadius, s.offset);
    };

    const spawnArc = (now, near) => {
      const span = Math.min(path.perimeter * 0.3, 60 + Math.random() * 90);
      const start = near ?? Math.random() * path.perimeter;
      const from = start - span * (0.2 + Math.random() * 0.6);
      const to = from + span;
      const a = pointOn(path, from);
      const b = pointOn(path, to);
      const mid = pointOn(path, (from + to) / 2);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const length = Math.hypot(dx, dy) || 1;
      const side = (-dy / length) * mid.nx + (dx / length) * mid.ny;
      const bow = Math.min(MARGIN - 30, length * (0.14 + Math.random() * 0.16) + 5);
      return {
        ax: a.x,
        ay: a.y,
        bx: b.x,
        by: b.y,
        bow: side >= 0 ? bow : -bow,
        seed: 1 + Math.random() * 60,
        born: now,
        life: 0.35 + Math.random() * 0.45
      };
    };

    const render = (s, heatPower) => {
      const u = program.uniforms;
      const width = size.width + MARGIN * 2;
      const height = size.height + MARGIN * 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (power <= 0.001 && !sparks.length) return;
      gl.useProgram(program.program);
      gl.uniform2f(u.uSize, width, height);
      gl.uniform1f(u.uRatio, size.ratio);
      gl.uniform2f(u.uCenter, width / 2, height / 2);
      gl.uniform2f(u.uHalf, path.hx, path.hy);
      gl.uniform1f(u.uRadius, path.r);
      gl.uniform3f(u.uParam, path.ax, path.ay, path.vr);
      gl.uniform1f(u.uPerimeter, path.perimeter);
      gl.uniform4f(
        u.uCells,
        Math.max(1, Math.round(path.perimeter / 75)),
        Math.max(2, Math.round(path.perimeter / 25)),
        Math.max(3, Math.round(path.perimeter / 9)),
        Math.max(4, Math.round(path.perimeter / 4))
      );
      gl.uniform2f(
        u.uSoft,
        Math.max(1, Math.round(path.perimeter / 150)),
        Math.max(1, Math.round(path.perimeter / 50))
      );
      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uPower, power * power * (3 - 2 * power));
      gl.uniform1f(u.uReveal, reveal);
      gl.uniform3f(u.uHover, hover.x + MARGIN, hover.y + MARGIN, heatPower);
      gl.uniform1f(u.uHoverRadius, s.cursorRadius);
      gl.uniform4fv(u.uPulses, pulseData);
      gl.uniform3fv(u.uCore, s.core);
      gl.uniform3fv(u.uGlowColor, s.glowColor);
      gl.uniform1f(u.uIntensity, s.intensity);
      gl.uniform1f(u.uGlow, s.glow);
      gl.uniform1f(u.uThickness, s.thickness);
      gl.uniform1f(u.uStrands, s.strands);
      gl.uniform1f(u.uChaos, s.chaos);
      gl.uniform1f(u.uSpread, s.spread);
      gl.uniform1f(u.uFlicker, reduced ? 0 : s.flicker);
      gl.uniform1f(u.uInk, ink);
      gl.uniform4fv(u.uArcEnds, arcEnds);
      gl.uniform4fv(u.uArcShape, arcShape);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = now => {
      raf = 0;
      if (lost) return;
      const s = settingsRef.current;
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      const motion = reduced ? 0.2 : 1;
      time += dt * s.speed * motion;

      if (s.active && !wasActive) reveal = 0;
      wasActive = s.active;
      power += ((s.active ? 1 : 0) - power) * (1 - Math.exp(-dt / (s.active ? 0.28 : 0.4)));
      if (s.active) reveal = reduced ? 1 : Math.min(1, reveal + dt / 0.9);
      ink += ((s.light ? 1 : 0) - ink) * (1 - Math.exp(-dt / 0.25));

      const engaged = s.interactive && pointer.near && s.active;
      if (engaged && hover.power < 0.01) {
        hover.x = pointer.x;
        hover.y = pointer.y;
        hover.vx = 0;
        hover.vy = 0;
      }
      hover.vx += ((pointer.x - hover.x) * 120 - hover.vx * 19) * dt;
      hover.vy += ((pointer.y - hover.y) * 120 - hover.vy * 19) * dt;
      hover.x += hover.vx * dt;
      hover.y += hover.vy * dt;
      hover.power += ((engaged ? 1 : 0) - hover.power) * (1 - Math.exp(-dt / (engaged ? 0.3 : 0.55)));

      for (let index = sparks.length - 1; index >= 0; index--) {
        if (time - sparks[index].born > sparks[index].life) sparks.splice(index, 1);
      }
      if (!reduced && s.active && reveal >= 1 && s.arcs > 0 && sparks.length < ARCS) {
        const chance = dt * s.speed * s.arcs;
        if (Math.random() < chance * 5 * hover.power) {
          sparks.push(spawnArc(time, nearestOn(path, hover.x - size.width / 2, hover.y - size.height / 2)));
        } else if (Math.random() < chance * (0.6 + path.perimeter / 2400)) {
          sparks.push(spawnArc(time, null));
        }
      }
      const fit = power * power * (3 - 2 * power);
      for (let index = 0; index < ARCS; index++) {
        const o = index * 4;
        const spark = sparks[index];
        if (!spark) {
          arcShape[o + 1] = 0;
          continue;
        }
        const k = clamp((time - spark.born) / spark.life, 0, 1);
        arcEnds[o] = spark.ax + size.width / 2 + MARGIN;
        arcEnds[o + 1] = spark.ay + size.height / 2 + MARGIN;
        arcEnds[o + 2] = spark.bx + size.width / 2 + MARGIN;
        arcEnds[o + 3] = spark.by + size.height / 2 + MARGIN;
        arcShape[o] = spark.bow;
        arcShape[o + 1] = Math.sin(Math.PI * k) * fit;
        arcShape[o + 2] = spark.seed;
      }

      for (let index = pulses.length - 1; index >= 0; index--) {
        if (now - pulses[index].born > 2200) pulses.splice(index, 1);
      }
      for (let index = 0; index < PULSES; index++) {
        const o = index * 4;
        const pulse = pulses[index];
        if (!pulse) {
          pulseData[o + 2] = 0;
          continue;
        }
        pulseData[o] = pulse.s;
        pulseData[o + 1] = (now - pulse.born) / 1000;
        pulseData[o + 2] = 1;
      }

      render(s, hover.power * (s.interactive ? 1 : 0));

      const busy = power > 0.002 || s.active || sparks.length > 0;
      if (busy && visible && pageVisible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || lost || !visible || !pageVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = () => {
      resize();
      wake();
    };

    const locate = event => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.over = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      pointer.near =
        pointer.x >= -MARGIN / 2 &&
        pointer.y >= -MARGIN / 2 &&
        pointer.x <= rect.width + MARGIN / 2 &&
        pointer.y <= rect.height + MARGIN / 2;
    };

    const onPointerMove = event => {
      locate(event);
      if (pointer.near) wake();
    };

    const onPointerDown = event => {
      locate(event);
      const s = settingsRef.current;
      if (!pointer.over || !s.interactive || !s.active || reduced) return;
      const along = nearestOn(path, pointer.x - size.width / 2, pointer.y - size.height / 2);
      pulses.push({ s: along, born: performance.now() });
      if (pulses.length > PULSES) pulses.shift();
      if (sparks.length < ARCS) sparks.push(spawnArc(time, along));
      wake();
    };

    const onLeave = () => {
      pointer.over = false;
      pointer.near = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    const onLost = event => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => setGeneration(value => value + 1);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      wake();
    });
    intersection.observe(container);

    const onVisibility = () => {
      pageVisible = document.visibilityState !== 'hidden';
      wake();
    };
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program.program);
      }
    };
  }, [generation]);

  return (
    <div
      ref={containerRef}
      className={`electric-border${className ? ` ${className}` : ''}`}
      style={{ borderRadius, ...style }}
    >
      {children}
      <canvas
        ref={canvasRef}
        className="electric-border__canvas"
        style={{ top: -MARGIN, left: -MARGIN }}
        aria-hidden="true"
      />
    </div>
  );
};

export default ElectricBorder;

```

### Component CSS
```css
.electric-border {
  position: relative;
  isolation: isolate;
}

.electric-border__canvas {
  position: absolute;
  z-index: 1;
  display: block;
  pointer-events: none;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.

 use this on the hero section of contact us  page the next thing that i have attached import AcidSquares from './AcidSquares';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>

  <AcidSquares

    color="#120f17"

    accentColor="#ff4fb8"

    secondaryColor="#ff3b3b"

    tileSize={1}

    gap={0.12}

    roundness={0.25}

    rotation={35}

    waves={1}

    pulse={1}

    lighting="split"

    tilt={0.7}

    grain={0.12}

    intro={true}

    mouseInteraction={true}

  />

</div>
on our work page show a lot of testimonials as well oas on home page. show Redflix.rubrastudios.site , that we have built this , reseach online about it and list that too, and clicking it should take to redflix, make sure to include the image of redflix as well, that i have uploaded to you, then show anoterh app, as worklink, clicking it takes to worlink.html page on the same folder, dont create that just put the path. use proper backgrounds and imaegs for it like blue gradient for worklink, i have uploaded the logos to you of worlink and images of redflix, and show many more clients ... be the next.  in admin page there should be option to add more work so that when i add, i can add screenshots and description and links and that will staright come up on the website. use supabase. use this drift wall as teh background of entire our work page that i have uploaded to you , use images form the web regarding web development and web design video editing etc. use this soft aurora where every you think will fit best  use exact this light pilar on main landing page hero ## Integrate the <LightPillar /> component from React Bits

You are helping integrate an open-source React component into an existing application.

Component: LightPillar

Variant: JavaScript + CSS

---

Usage Example

```jsx

import LightPillar from './LightPillar';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>

  <LightPillar

    topColor="#7027ff"

    bottomColor="#fa0000"

    intensity={1}

    glowAmount={0.002}

    bloom={0.5}

    pillarWidth={3}

    pillarHeight={0.4}

    pillarRotation={25}

    rotationSpeed={0.3}

    interactive

    clickPulse

    intro

    quality="high"

    mixBlendMode="screen"

  />

</div>

```

Props

| Prop | Type | Default | Description |

|------|------|---------|-------------|

| topColor | string | '#5227FF' | Color of the lower, denser part of the pillar. |

| bottomColor | string | '#FF9FFC' | Color the light fades into toward the top. |

| intensity | number | 1 | Overall brightness. |

| glowAmount | number | 0.002 | How much light the strands gather. Higher values burn brighter and whiter. |

| bloom | number | 0.5 | Soft halo around the brightest strands, from 0 to 1. |

| pillarWidth | number | 3 | Width of the pillar. |

| pillarHeight | number | 0.4 | Vertical stretch of the strands. Higher values pack them tighter. |

| pillarRotation | number | 25 | Tilts the pillar, in degrees. |

| twist | number | 0.4 | How much the strands swirl around each other. |

| detail | number | 4 | Layers of turbulence in the strands, from 1 to 6. Fewer layers are smoother and faster. |

| rotationSpeed | number | 0.3 | How fast the pillar turns. Also drives the overall animation speed. |

| flow | number | 1 | How fast the light streams along the pillar, relative to the rotation. |

| noiseIntensity | number | 0.5 | Strength of the film grain. |

| interactive | boolean | true | The pillar leans, drifts and turns toward the cursor. |

| clickPulse | boolean | true | Clicking sends a surge of light racing up the pillar. |

| intro | boolean | true | The pillar ignites from the bottom and widens when it first appears. |

| fade | number | 0 | Fades the edges into the page, from 0 to 1. |

| quality | 'low' | 'medium' | 'high' | 'high' | Render resolution of the light. The pillar is soft, so lower settings look almost the same. |

| resolution | number | - | Exact render scale relative to the element size, from 0.25 to 2. Overrides quality. |

| mixBlendMode | string | 'screen' | CSS blend mode for the canvas. Screen lets the page show through the dark areas. |

| lightMode | boolean | false | Draws the pillar as colored light on a white background. |

| paused | boolean | false | Freezes the animation. |

| className | string | '' | Extra class names for the container. |

| style | CSSProperties | - | Inline styles for the container. |

Full Component Source

```jsx

'use client';

import { useEffect, useRef, useState } from 'react';

import './LightPillar.css';

const VERTEX = `#version 300 es

in vec2 aPosition;

void main() {

  gl_Position = vec4(aPosition, 0.0, 1.0);

}`;

const MARCH = `#version 300 es

precision highp float;

uniform float uTime;

uniform vec2 uResolution;

uniform vec2 uTarget;

uniform vec2 uRot;

uniform vec2 uPillarRot;

uniform vec2 uWave;

uniform float uShift;

uniform float uPillarWidth;

uniform float uPillarHeight;

uniform int uDetail;

uniform vec3 uTopColor;

uniform vec3 uBottomColor;

uniform float uGlowAmount;

uniform float uWidthNorm;

out vec4 outColor;

void main() {

  vec2 vUv = gl_FragCoord.xy / uTarget;

  vec2 uv = (vUv * 2.0 - 1.0) * vec2(uResolution.x / uResolution.y, 1.0);

  uv.x -= uShift;

  uv = vec2(uPillarRot.x * uv.x - uPillarRot.y * uv.y, uPillarRot.y * uv.x + uPillarRot.x * uv.y);

  vec3 ro = vec3(0.0, 0.0, -10.0);

  vec3 rd = normalize(vec3(uv, 1.0));

  vec3 origin = vec3(uRot.x * ro.x - uRot.y * ro.z, ro.y, uRot.y * ro.x + uRot.x * ro.z);

  vec3 dir = vec3(uRot.x * rd.x - uRot.y * rd.z, rd.y, uRot.y * rd.x + uRot.x * rd.z);

  float glow = 0.0;

  float lift = 0.0;

  float t = 0.1;

  for (int i = 0; i < 80; i++) {

    vec3 p = origin + dir * t;

    vec3 q = p;

    q.y = p.y * uPillarHeight + uTime;

    float freq = 1.0;

    float amp = 1.0;

    for (int j = 0; j < 6; j++) {

      if (j >= uDetail) break;

      q.xz = vec2(uWave.y * q.x - uWave.x * q.z, uWave.x * q.x + uWave.y * q.z);

      q += cos(q.zxy * freq - uTime * float(j) * 2.0) * amp;

      freq *= 2.0;

      amp *= 0.5;

    }

    float d = length(cos(q.xz)) - 0.2;

    float bound = length(p.xz) - uPillarWidth;

    float h = max(4.0 - abs(d - bound), 0.0);

    d = max(d, bound) + h * h * 0.015625;

    d = abs(d) * 0.15 + 0.01;

    float weight = 1.0 / d;

    glow += weight;

    lift += clamp((15.0 - p.y) / 30.0, 0.0, 1.0) * weight;

    t += d;

    if (t > 50.0) break;

  }

  vec3 col = tanh((uBottomColor * glow + (uTopColor - uBottomColor) * lift) * uGlowAmount / uWidthNorm);

  float peak = max(col.r, max(col.g, col.b));

  outColor = vec4(col, smoothstep(0.62, 1.0, peak));

}`;

const COMPOSITE = `#version 300 es

precision highp float;

uniform sampler2D uField;

uniform vec2 uFieldSize;

uniform vec2 uView;

uniform vec2 uAspect;

uniform vec2 uPillarRot;

uniform float uShift;

uniform float uIntensity;

uniform float uNoiseIntensity;

uniform float uLightMode;

uniform float uNeutral;

uniform float uBloom;

uniform float uFade;

uniform float uReveal;

uniform float uFlare;

uniform vec4 uPulses[3];

out vec4 outColor;

vec3 tap(vec2 uv) {

  return textureLod(uField, uv, 0.0).rgb;

}

vec3 bicubic(vec2 uv) {

  vec2 position = uv * uFieldSize;

  vec2 center = floor(position - 0.5) + 0.5;

  vec2 f = position - center;

  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));

  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);

  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));

  vec2 w3 = f * f * (-0.5 + 0.5 * f);

  vec2 w12 = w1 + w2;

  vec2 t0 = (center - 1.0) / uFieldSize;

  vec2 t3 = (center + 2.0) / uFieldSize;

  vec2 t12 = (center + w2 / w12) / uFieldSize;

  vec3 result = vec3(0.0);

  result += tap(vec2(t0.x, t0.y)) * w0.x * w0.y;

  result += tap(vec2(t12.x, t0.y)) * w12.x * w0.y;

  result += tap(vec2(t3.x, t0.y)) * w3.x * w0.y;

  result += tap(vec2(t0.x, t12.y)) * w0.x * w12.y;

  result += tap(vec2(t12.x, t12.y)) * w12.x * w12.y;

  result += tap(vec2(t3.x, t12.y)) * w3.x * w12.y;

  result += tap(vec2(t0.x, t3.y)) * w0.x * w3.y;

  result += tap(vec2(t12.x, t3.y)) * w12.x * w3.y;

  result += tap(vec2(t3.x, t3.y)) * w3.x * w3.y;

  return max(result, 0.0);

}

float smootherstep01(float t) {

  t = clamp(t, 0.0, 1.0);

  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);

}

void main() {

  vec2 uv = gl_FragCoord.xy / uView;

  vec3 col = bicubic(uv);

  if (uBloom > 0.0) {

    vec4 l3 = textureLod(uField, uv, 3.0);

    vec4 l4 = textureLod(uField, uv, 4.0);

    vec4 l5 = textureLod(uField, uv, 5.0);

    vec4 l6 = textureLod(uField, uv, 6.0);

    float halo = l3.a * 0.3 + l4.a * 0.3 + l5.a * 0.25 + l6.a * 0.15;

    vec3 tint = l4.rgb + l5.rgb;

    tint /= max(max(tint.r, max(tint.g, tint.b)), 0.001);

    vec3 glow = clamp(tint * halo * uBloom * 1.1, 0.0, 1.0);

    col = 1.0 - (1.0 - clamp(col, 0.0, 1.0)) * (1.0 - glow);

  }

  vec2 p = (uv * 2.0 - 1.0) * uAspect;

  p.x -= uShift;

  float axis = uPillarRot.y * p.x + uPillarRot.x * p.y;

  float boost = 0.0;

  for (int i = 0; i < 3; i++) {

    vec4 pulse = uPulses[i];

    if (pulse.y <= 0.0) continue;

    float offset = (axis - pulse.x) / 0.24;

    boost += exp(-offset * offset) * pulse.y;

  }

  float head = (axis - uReveal + 0.35) / 0.3;

  boost += exp(-head * head) * uFlare;

  float lum = max(col.r, max(col.g, col.b));

  col += mix(col, vec3(lum), 0.45) * boost * 1.8;

  col -= fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 15.0 * uNoiseIntensity;

  vec3 result = clamp(col * uIntensity, 0.0, 1.0);

  float mask = smoothstep(uReveal, uReveal - 0.9, axis);

  float edge = uFade * 0.5;

  if (edge > 0.0) {

    mask *= smootherstep01(uv.x / edge) * smootherstep01((1.0 - uv.x) / edge);

    mask *= smootherstep01(uv.y / edge) * smootherstep01((1.0 - uv.y) / edge);

  }

  if (uLightMode > 0.5) {

    float energy = max(result.r, max(result.g, result.b));

    vec3 hue = result / max(energy, 0.001);

    float coverage = smoothstep(0.025, 0.95, energy);

    hue = pow(clamp(hue, 0.0, 1.0), vec3(1.25));

    vec3 tinted = mix(vec3(1.0), hue, coverage * 0.94 * mask);

    vec3 ink = vec3(1.0) - pow(result, vec3(1.6)) * 0.85 * mask;

    result = mix(tinted, ink, uNeutral);

  } else {

    result *= mask;

  }

  outColor = vec4(result, 1.0);

}`;

const QUALITY = { low: 0.35, medium: 0.5, high: 0.6 };

const INTRO_SECONDS = 2.1;

const PULSE_LIFE = 1.4;

const MIN_SCALE = 0.25;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const easeOut = t => 1 - Math.pow(1 - t, 3);

const ease = t => t * t * t * (t * (t * 6 - 15) + 10);

const compile = (gl, type, source) => {

  const shader = gl.createShader(type);

  if (!shader) return null;

  gl.shaderSource(shader, source);

  gl.compileShader(shader);

  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  gl.deleteShader(shader);

  return null;

};

const link = (gl, fragmentSource) => {

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);

  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);

  const program = gl.createProgram();

  if (!vertex || !fragment || !program) return null;

  gl.attachShader(program, vertex);

  gl.attachShader(program, fragment);

  gl.bindAttribLocation(program, 0, 'aPosition');

  gl.linkProgram(program);

  gl.deleteShader(vertex);

  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {

    gl.deleteProgram(program);

    return null;

  }

  const uniforms = {};

  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);

  for (let i = 0; i < count; i++) {

    const info = gl.getActiveUniform(program, i);

    if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);

  }

  return { program, uniforms };

};

const LightPillar = ({

  topColor = '#5227FF',

  bottomColor = '#FF9FFC',

  intensity = 1.0,

  rotationSpeed = 0.3,

  flow = 1,

  interactive = true,

  clickPulse = true,

  glowAmount = 0.002,

  bloom = 0.5,

  pillarWidth = 3.0,

  pillarHeight = 0.4,

  pillarRotation = 25,

  twist = 0.4,

  detail = 4,

  noiseIntensity = 0.5,

  fade = 0,

  intro = true,

  mixBlendMode = 'screen',

  quality = 'high',

  resolution,

  lightMode = false,

  paused = false,

  className = '',

  style

}) => {

  const containerRef = useRef(null);

  const canvasRef = useRef(null);

  const wakeRef = useRef(null);

  const settingsRef = useRef(null);

  const [generation, setGeneration] = useState(0);

  settingsRef.current = {

    topColor: String(topColor),

    bottomColor: String(bottomColor),

    intensity: Math.max(0, intensity),

    rotationSpeed,

    flow,

    interactive,

    clickPulse,

    glowAmount: Math.max(0, glowAmount),

    bloom: Math.max(0, bloom),

    pillarWidth: Math.max(0.05, pillarWidth),

    pillarHeight,

    pillarRotation,

    twist,

    detail: Math.round(clamp(detail, 1, 6)),

    noiseIntensity: Math.max(0, noiseIntensity),

    fade: clamp(fade, 0, 1),

    intro,

    scale: clamp(resolution ?? QUALITY[quality] ?? QUALITY.high, MIN_SCALE, 2),

    lightMode,

    paused

  };

  useEffect(() => {

    const container = containerRef.current;

    const canvas = canvasRef.current;

    const gl = canvas?.getContext('webgl2', {

      alpha: true,

      premultipliedAlpha: true,

      antialias: false,

      depth: false,

      stencil: false,

      powerPreference: 'high-performance'

    });

    if (!container || !canvas || !gl) return undefined;

    const floatTargets = !!gl.getExtension('EXT_color_buffer_float');

    const marchProgram = link(gl, MARCH);

    const compositeProgram = link(gl, COMPOSITE);

    if (!marchProgram || !compositeProgram) return undefined;

    const onContextLost = event => {

      event.preventDefault();

    };

    const onContextRestored = () => setGeneration(value => value + 1);

    canvas.addEventListener('webglcontextlost', onContextLost);

    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const buffer = gl.createBuffer();

    const vao = gl.createVertexArray();

    gl.bindVertexArray(vao);

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    gl.enableVertexAttribArray(0);

    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    let texture = null;

    const framebuffer = gl.createFramebuffer();

    const target = { width: 0, height: 0 };

    const sizeTarget = (width, height) => {

      if (target.width === width && target.height === height) return;

      target.width = width;

      target.height = height;

      if (texture) gl.deleteTexture(texture);

      texture = gl.createTexture();

      gl.bindTexture(gl.TEXTURE_2D, texture);

      const levels = Math.floor(Math.log2(Math.max(width, height))) + 1;

      gl.texStorage2D(gl.TEXTURE_2D, levels, floatTargets ? gl.RGBA16F : gl.RGBA8, width, height);

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);

      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);

      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

    };

    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });

    const colorCache = new Map();

    const toRgb = value => {

      if (colorCache.has(value)) return colorCache.get(value);

      let rgb = [1, 1, 1];

      if (probe) {

        probe.clearRect(0, 0, 1, 1);

        probe.fillStyle = '#ffffff';

        probe.fillStyle = value;

        probe.fillRect(0, 0, 1, 1);

        const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;

        rgb = [r / 255, g / 255, b / 255];

      }

      colorCache.set(value, rgb);

      return rgb;

    };

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const view = { width: 1, height: 1, ratio: 1 };

    const pointer = { x: 0, y: 0, inside: false };

    const pulses = [];

    const pulseData = new Float32Array(12);

    const state = {

      clock: 0,

      intro: settingsRef.current.intro && !reduce ? 0 : 1,

      touch: 0,

      spin: 0,

      lean: 0,

      shift: 0,

      governor: 1,

      slow: 0,

      quick: 0

    };

    let raf = 0;

    let last = 0;

    let visible = true;

    const axisAt = (x, y, angle) => {

      const aspect = view.width / view.height;

      const px = ((x / view.width) * 2 - 1) * aspect - state.shift;

      const py = 1 - (y / view.height) * 2;

      return Math.sin(angle) * px + Math.cos(angle) * py;

    };

    const render = () => {

      const s = settingsRef.current;

      const scale = Math.max(MIN_SCALE, s.scale * state.governor);

      const fieldWidth = Math.max(1, Math.round(view.width * scale));

      const fieldHeight = Math.max(1, Math.round(view.height * scale));

      sizeTarget(fieldWidth, fieldHeight);

      const grow = ease(state.intro);

      const rise = easeOut(state.intro);

      const tilt = ((s.pillarRotation + state.lean) * Math.PI) / 180;

      const angle = state.clock * 0.3 + state.spin;

      const width = s.pillarWidth * (0.3 + 0.7 * grow);

      gl.bindVertexArray(vao);

      const m = marchProgram.uniforms;

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);

      gl.viewport(0, 0, target.width, target.height);

      gl.useProgram(marchProgram.program);

      gl.uniform1f(m.uTime, state.clock * s.flow);

      gl.uniform2f(m.uResolution, view.width, view.height);

      gl.uniform2f(m.uTarget, target.width, target.height);

      gl.uniform2f(m.uRot, Math.cos(angle), Math.sin(angle));

      gl.uniform2f(m.uPillarRot, Math.cos(tilt), Math.sin(tilt));

      gl.uniform2f(m.uWave, Math.sin(s.twist), Math.cos(s.twist));

      gl.uniform1f(m.uShift, state.shift);

      gl.uniform1f(m.uPillarWidth, width);

      gl.uniform1f(m.uPillarHeight, s.pillarHeight);

      gl.uniform1i(m.uDetail, s.detail);

      gl.uniform3fv(m.uTopColor, toRgb(s.topColor));

      gl.uniform3fv(m.uBottomColor, toRgb(s.bottomColor));

      gl.uniform1f(m.uGlowAmount, s.glowAmount);

      gl.uniform1f(m.uWidthNorm, width / 3);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindTexture(gl.TEXTURE_2D, texture);

      if (s.bloom > 0) gl.generateMipmap(gl.TEXTURE_2D);

      pulseData.fill(0);

      pulses.forEach((pulse, index) => {

        pulseData.set([pulse.axis + pulse.age * 1.7, Math.exp(-pulse.age / (PULSE_LIFE * 0.45)), 0, 0], index * 4);

      });

      const c = compositeProgram.uniforms;

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.useProgram(compositeProgram.program);

      gl.activeTexture(gl.TEXTURE0);

      gl.bindTexture(gl.TEXTURE_2D, texture);

      gl.uniform1i(c.uField, 0);

      gl.uniform2f(c.uFieldSize, target.width, target.height);

      gl.uniform2f(c.uView, canvas.width, canvas.height);

      gl.uniform2f(c.uAspect, view.width / view.height, 1);

      gl.uniform2f(c.uPillarRot, Math.cos(tilt), Math.sin(tilt));

      gl.uniform1f(c.uShift, state.shift);

      gl.uniform1f(c.uIntensity, s.intensity * (0.15 + 0.85 * rise) * (1 + 0.12 * state.touch));

      gl.uniform1f(c.uNoiseIntensity, s.noiseIntensity);

      gl.uniform1f(c.uLightMode, s.lightMode ? 1 : 0);

      const chroma = rgb => Math.max(...rgb) - Math.min(...rgb);

      const vivid = Math.max(chroma(toRgb(s.topColor)), chroma(toRgb(s.bottomColor)));

      gl.uniform1f(c.uNeutral, 1 - clamp((vivid - 0.08) / 0.12, 0, 1));

      gl.uniform1f(c.uBloom, s.bloom);

      gl.uniform1f(c.uFade, s.fade);

      const span = view.width / view.height + 1.2;

      gl.uniform1f(c.uReveal, state.intro >= 1 ? 1e4 : -span + rise * (span * 2 + 1.2));

      gl.uniform1f(c.uFlare, state.intro >= 1 ? 0 : (1 - rise) * 1.3 * Math.min(1, state.intro * 8));

      gl.uniform4fv(c.uPulses, pulseData);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

    };

    const tune = dt => {

      if (dt > 1 / 40) {

        state.slow += 1;

        state.quick = 0;

      } else if (dt < 1 / 55) {

        state.quick += 1;

        state.slow = 0;

      }

      if (state.slow > 20) {

        state.governor = Math.max(0.5, state.governor * 0.85);

        state.slow = 0;

      } else if (state.quick > 180 && state.governor < 1) {

        state.governor = Math.min(1, state.governor * 1.1);

        state.quick = 0;

      }

    };

    const frame = now => {

      raf = 0;

      if (!visible || document.hidden) return;

      const s = settingsRef.current;

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;

      if (last) tune((now - last) / 1000);

      last = now;

      const running = !s.paused && !reduce && s.rotationSpeed !== 0;

      if (running) state.clock += dt * 0.96 * s.rotationSpeed;

      if (!s.intro || reduce) state.intro = 1;

      else if (state.intro < 1) state.intro = Math.min(1, state.intro + dt / INTRO_SECONDS);

      const engaged = s.interactive && pointer.inside && !reduce;

      const aim = engaged ? pointer.x / view.width - 0.5 : 0;

      const follow = 1 - Math.exp(-dt * 2.4);

      state.spin += (aim * 1.4 - state.spin) * follow;

      state.lean += (aim * 9 - state.lean) * follow;

      state.shift += (aim * 0.35 * (view.width / view.height) - state.shift) * follow;

      state.touch += ((engaged ? 1 : 0) - state.touch) * (1 - Math.exp(-dt * 3));

      for (let i = pulses.length - 1; i >= 0; i--) {

        pulses[i].age += dt;

        if (pulses[i].age > PULSE_LIFE * 2.2) pulses.splice(i, 1);

      }

      render();

      const settling =

        state.intro < 1 ||

        pulses.length > 0 ||

        Math.abs(aim * 1.4 - state.spin) > 0.0005 ||

        Math.abs((engaged ? 1 : 0) - state.touch) > 0.002;

      if (running || settling) raf = requestAnimationFrame(frame);

      else last = 0;

    };

    const wake = () => {

      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);

    };

    const resize = () => {

      const width = Math.max(1, container.clientWidth);

      const height = Math.max(1, container.clientHeight);

      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      view.width = width;

      view.height = height;

      view.ratio = ratio;

      canvas.width = Math.max(1, Math.round(width * ratio));

      canvas.height = Math.max(1, Math.round(height * ratio));

      if (!raf) render();

      wake();

    };

    const locate = event => {

      const rect = container.getBoundingClientRect();

      const x = event.clientX - rect.left;

      const y = event.clientY - rect.top;

      return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };

    };

    const onPointerMove = event => {

      const point = locate(event);

      pointer.x = point.x;

      pointer.y = point.y;

      pointer.inside = point.inside;

      wake();

    };

    const onPointerDown = event => {

      const s = settingsRef.current;

      if (!s.clickPulse || reduce) return;

      const point = locate(event);

      if (!point.inside) return;

      const tilt = ((s.pillarRotation + state.lean) * Math.PI) / 180;

      pulses.push({ axis: axisAt(point.x, point.y, tilt), age: 0 });

      if (pulses.length > 3) pulses.shift();

      wake();

    };

    const onPointerLeave = () => {

      pointer.inside = false;

      wake();

    };

    const onVisibility = () => {

      last = 0;

      wake();

    };

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(container);

    const intersection = new IntersectionObserver(entries => {

      visible = entries.some(entry => entry.isIntersecting);

      if (visible) {

        last = 0;

        wake();

      }

    });

    intersection.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    document.addEventListener('visibilitychange', onVisibility);

    resize();

    wakeRef.current = () => {

      if (!raf) render();

      wake();

    };

    return () => {

      cancelAnimationFrame(raf);

      wakeRef.current = null;

      canvas.removeEventListener('webglcontextlost', onContextLost);

      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      resizeObserver.disconnect();

      intersection.disconnect();

      window.removeEventListener('pointermove', onPointerMove);

      window.removeEventListener('pointerdown', onPointerDown);

      document.documentElement.removeEventListener('pointerleave', onPointerLeave);

      document.removeEventListener('visibilitychange', onVisibility);

      if (texture) gl.deleteTexture(texture);

      gl.deleteFramebuffer(framebuffer);

      gl.deleteProgram(marchProgram.program);

      gl.deleteProgram(compositeProgram.program);

      gl.deleteBuffer(buffer);

      gl.deleteVertexArray(vao);

      if (!gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext();

    };

  }, [generation]);

  useEffect(() => {

    wakeRef.current?.();

  });

  return (

    <div

      ref={containerRef}

      className={`light-pillar-container${className ? ` ${className}` : ''}`}

      style={{ mixBlendMode, ...style }}

    >

      <canvas ref={canvasRef} className="light-pillar-canvas" aria-hidden="true" />

    </div>

  );

};

export default LightPillar;

```

Component CSS

```css

.light-pillar-container {

  position: absolute;

  top: 0;

  left: 0;

  width: 100%;

  height: 100%;

  overflow: hidden;

}

.light-pillar-canvas {

  position: absolute;

  inset: 0;

  display: block;

  width: 100%;

  height: 100%;

}

```

Integration Instructions

1. Install any listed dependencies.

2. Copy the component source into the appropriate directory in the project.

3. Import the CSS file alongside the component.

4. Import and render the component using the usage example above as a starting point.

5. Adjust props as needed for the specific use case — refer to the props table for all available options.

More from React Bits

The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.

use this light laser beam where you show some boxes or work or things so that it looks intresting import { useRef } from 'react';

import LaserFlow from './LaserFlow';

export default function Hero() {

  const cardRef = useRef(null);

  return (

    <div style={{ position: 'relative', height: '600px', overflow: 'hidden' }}>

      <LaserFlow

        surfaceRef={cardRef}

        beamPosition={0.6}

        color="#fa0000"

        intensity={1.8}

        flare={1.5}

        spread={1.5}

        spill={1}

        fog={0.2}

        dust={1.6}

        revealImage="/your-ui.png"

        revealRadius={220}

        revealOpacity={0.6}

      />

      <div

        ref={cardRef}

        style={{

          position: 'absolute',

          left: '18%',

          right: '28%',

          top: '52%',

          bottom: '-24px',

          borderRadius: '14px',

          background: '#0b0b0d'

        }}

      >

        {/ Your content here /}

      </div>

    </div>

  );

} 
use this as the cursor on all pages, import SwarmCursor from './SwarmCursor';

<div style={{ position: 'relative', width: '100%', height: '600px' }}>

  <SwarmCursor

    count={600}

    size={2.2}

    spread={90}

    swirl={0.4}

    clickEffect="burst"

  >

    {/ Your content here /}

  </SwarmCursor>

</div>

build teh whole website dont stop until all done. use the codes and items that i gaev you prompt of and i gave you code of, use exact that , and build the full clean light themed website please  , i havent uploaded worklink logo  and details  and redflix screenshot find online at rubrastudios.site/worklink and redflix.rubrastudios.site respectively. please build this amazing full website. pleaseee .all the prompts , that i told you uinrespective places are here , use coreectly, and integrate these components perrfectly: ## Integrate the <FlyingButton /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: FlyingButton
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import FlyingButton from './FlyingButton';

<div style={{ position: 'relative', height: 440 }}>
  <FlyingButton
    theme="dark"
    size="medium"
    altitude={170}
    hoverTime={2.4}
    jets={2}
    thrusters
    trigger="hover"
    carryCursor
    smoke={1}
    turbulence={1}
    wobble={1}
    ramp={false}
    thrustColor="#ff0000"
    smokeColor="#eef1f6"
    onClick={() => console.log('Lift off')}
  >
    Take off
  </FlyingButton>
</div>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | "Take off" | The button label. |
| onClick | (event) => void | - | Called on click, including clicks while it is in the air. Dragging the flying button moves it instead, and it lands wherever you let go. |
| theme | "dark" | "light" | "dark" | Shades the smoke for a dark or a light page and picks the matching default colours. |
| size | "small" | "medium" | "large" | "extra-large" | "medium" | Button size. The pods, jets, flames and smoke scale with it. |
| radius | number | undefined | Corner radius in pixels. Fully rounded when unset. |
| altitude | number | 170 | How high the button climbs, in pixels. Capped by the container height. |
| hoverTime | number | 2.4 | Seconds it hovers at altitude before it comes back down and lands. |
| jets | number | 2 | Number of exhaust jets under the button, from 1 to 4. |
| thrusters | boolean | true | Shows thruster pods under the button. Off, the jets fire straight out of its underside. |
| trigger | "hover" | "click" | "hover" | Whether hovering or clicking starts the flight. Touch always starts it on tap. With the ramp on, a click starts the ride instead. |
| carryCursor | boolean | true | Carries the cursor up with the button while you hover it, and sets it back down on landing. |
| smoke | number | 1 | How much smoke the jets and the ground blast put out. |
| turbulence | number | 1 | How much the smoke curls and billows. |
| wobble | number | 1 | Strength of the gusts the flight controller fights while it hovers. 0 flies dead steady. |
| ramp | boolean | false | Adds a loop ramp on the right. A click drives the button up the wall and along the ceiling, then it flips off the end, lands and rolls back. |
| thrustColor | string | undefined | Colour of the jet flames and the light they cast. Defaults to a pale blue for the theme. |
| smokeColor | string | undefined | Base colour of the smoke. Its shadows are derived from it. |
| buttonColor | string | undefined | Button fill. Defaults to dark grey on dark pages and near black on light ones. |
| textColor | string | undefined | Label colour. |
| rampColor | string | undefined | Ramp colour. Defaults to a raised surface for the theme. |
| className | string | "" | Extra classes for the root. |
| style | CSSProperties | undefined | Inline styles for the root. |

### Full Component Source
```jsx
'use client';

import { useEffect, useRef } from 'react';
import './FlyingButton.css';

const G = 1100;
const SPRING = 380;
const DAMP = 10;
const REST = G / (2 * SPRING);
const POD_H = 5;
const MAX_JETS = 4;
const TILT_MAX = 0.55;
const G_RIDE = G * 0.75;
const FLIP_TIME = 0.42;
const SIZES = {
  small: { h: 36, px: 16, fs: 13, k: 0.82 },
  medium: { h: 44, px: 22, fs: 14, k: 1 },
  large: { h: 52, px: 26, fs: 16, k: 1.18 },
  'extra-large': { h: 60, px: 30, fs: 18, k: 1.36 }
};

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const num = (v, d) => (Number.isFinite(Number(v)) && v !== null && v !== '' ? Number(v) : d);
const smooth = t => {
  const s = clamp(t, 0, 1);
  return s * s * (3 - 2 * s);
};
const jerk = t => {
  const s = clamp(t, 0, 1);
  return s * s * s * (10 + s * (6 * s - 15));
};
const jerkV = t => {
  const s = clamp(t, 0, 1);
  return 30 * s * s * (1 - s) * (1 - s);
};
const jerkA = t => {
  const s = clamp(t, 0, 1);
  return 60 * s * (1 - s) * (1 - 2 * s);
};
const wave = (t, k) =>
  Math.sin(t * 1.31 + k) * 0.5 + Math.sin(t * 2.73 + k * 1.7) * 0.3 + Math.sin(t * 5.19 + k * 2.3) * 0.2;
const waveD = (t, k) =>
  Math.cos(t * 1.31 + k) * 0.655 + Math.cos(t * 2.73 + k * 1.7) * 0.819 + Math.cos(t * 5.19 + k * 2.3) * 1.038;

const rgb = hex => {
  const h = String(hex || '').replace('#', '');
  const v = h.length === 3 ? h.replace(/(.)/g, '$1$1') : h.padEnd(6, '0').slice(0, 6);
  const n = parseInt(v, 16);
  if (!Number.isFinite(n)) return [1, 1, 1];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const VERT = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 outColor;
`;

const JETS = `
uniform vec4 uJetA[${MAX_JETS}];
uniform vec4 uJetB[${MAX_JETS}];
uniform float uJetBend[${MAX_JETS}];
float jetWeight(vec2 p, vec4 a, vec4 b, out float along) {
  vec2 rel = p - a.xy;
  along = dot(rel, a.zw);
  vec2 off = rel - a.zw * clamp(along, 0.0, b.z);
  return exp(-dot(off, off) / (b.y * b.y)) * smoothstep(-b.y, 0.0, along);
}
`;

const NOISE = `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`;

const ADVECT = `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uWorld;
uniform float uDt;
uniform float uKeep;
void main() {
  vec2 v = textureLod(uVelocity, vUv, 0.0).xy;
  if (!(abs(v.x) < 4000.0 && abs(v.y) < 4000.0)) v = vec2(0.0);
  vec4 c = textureLod(uSource, vUv - uDt * v / uWorld, 0.0) * uKeep;
  outColor = all(lessThan(abs(c), vec4(1e4))) ? c : vec4(0.0);
}`;

const FORCE = `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uDye;
uniform vec2 uWorld;
uniform float uDt;
uniform float uBuoyancy;
uniform float uLift;
uniform float uDamping;
uniform float uSpread;
uniform float uSplash;
uniform float uFriction;
uniform float uWind;
uniform vec3 uKick;
uniform vec4 uCraft;
uniform vec4 uCraftMotion;
uniform vec2 uTurb;
uniform float uTime;
uniform float uObstacle;
${JETS}
${NOISE}
vec2 curlNoise(vec2 p) {
  float e = 0.35;
  float a = noise(p + vec2(0.0, e));
  float b = noise(p - vec2(0.0, e));
  float c = noise(p + vec2(e, 0.0));
  float d = noise(p - vec2(e, 0.0));
  return vec2(a - b, d - c) / (2.0 * e);
}
void main() {
  vec2 p = vUv * uWorld;
  vec2 v = textureLod(uVelocity, vUv, 0.0).xy;
  vec2 d = textureLod(uDye, vUv, 1.0).xy;
  float smokeHere = smoothstep(0.02, 0.4, d.x + d.y);
  vec2 tq = p / uTurb.y;
  vec2 turb = curlNoise(tq + vec2(uTime * 0.21, -uTime * 0.37)) + 0.5 * curlNoise(tq * 2.3 + vec2(-uTime * 0.53, uTime * 0.29) + 7.0);
  v += turb * uTurb.x * smokeHere * uDt;
  v.y += (uBuoyancy * d.y + uLift * d.x) * uDt;
  v /= 1.0 + uDamping * uDt;
  v.x /= 1.0 + uFriction * exp(-p.y / 18.0) * uDt;
  v.x += (uWind - v.x) * (1.0 - exp(-0.35 * uDt)) * smoothstep(0.0, 60.0, p.y);
  for (int i = 0; i < ${MAX_JETS}; i++) {
    vec4 b = uJetB[i];
    if (b.w <= 0.0) continue;
    vec4 a = uJetA[i];
    vec2 rel = p - a.xy;
    float along = dot(rel, a.zw);
    float across = dot(rel, vec2(-a.w, a.z));
    float reach = a.w < -0.2 ? a.y / -a.w : max(b.z, 1.0);
    float bn = clamp(along / max(reach, 1.0), 0.0, 1.0);
    across -= uJetBend[i] * bn * bn;
    vec2 dir = normalize(a.zw + vec2(-a.w, a.z) * (2.0 * uJetBend[i] * bn / max(reach, 1.0)));
    float sN = clamp(along / max(b.z, 1.0), 0.0, 1.0);
    float R = b.y + uSpread * clamp(along, 0.0, b.z);
    float wr = exp(-across * across / (R * R));
    float wa = smoothstep(-b.y, 0.0, along) * (1.0 - smoothstep(0.55, 1.0, sN));
    float rate = mix(46.0, 7.0, sN);
    float w = (1.0 - exp(-uDt * rate)) * wr * wa * clamp(b.w * 3.0, 0.0, 1.0);
    float U = b.x * sqrt(b.y / R);
    v = mix(v, dir * U, w);
  }
  for (int i = 0; i < ${MAX_JETS}; i++) {
    vec4 b = uJetB[i];
    if (b.w <= 0.0) continue;
    vec4 a = uJetA[i];
    if (a.w > -0.2) continue;
    float reach = a.y / -a.w;
    float gx = a.x + a.z * reach - a.w * uJetBend[i];
    float near = exp(-reach / uKick.x);
    float sx = uKick.y + reach * 0.25;
    float kx = (p.x - gx) / (sx * 1.6);
    float ky = p.y / (uKick.z * 1.5);
    float k = exp(-kx * kx - ky * ky);
    float side = clamp((p.x - gx) / sx, -1.0, 1.0);
    v += uDt * uSplash * b.w * near * k * vec2(side * 0.7, 0.9);
  }
  vec2 q = p - uCraft.xy;
  float c = cos(uCraftMotion.z);
  float s = sin(uCraftMotion.z);
  vec2 lq = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);
  vec2 e = abs(lq) - uCraft.zw + uCraft.w;
  float sd = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - uCraft.w;
  float inside = smoothstep(2.0, -2.0, sd) * uObstacle;
  vec2 cv = uCraftMotion.xy + uCraftMotion.w * vec2(-q.y, q.x);
  v = mix(v, cv, inside);
  float speed = length(v);
  if (!(speed < 1e5)) v = vec2(0.0);
  else if (speed > 2600.0) v *= 2600.0 / speed;
  outColor = vec4(v, 0.0, 1.0);
}`;

const CURL = `${HEAD}
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {
  float L = textureLod(uVelocity, vUv - vec2(uTexel.x, 0.0), 0.0).y;
  float R = textureLod(uVelocity, vUv + vec2(uTexel.x, 0.0), 0.0).y;
  float B = textureLod(uVelocity, vUv - vec2(0.0, uTexel.y), 0.0).x;
  float T = textureLod(uVelocity, vUv + vec2(0.0, uTexel.y), 0.0).x;
  outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`;

const VORTICITY = `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexel;
uniform float uStrength;
uniform float uDt;
void main() {
  float L = textureLod(uCurl, vUv - vec2(uTexel.x, 0.0), 0.0).x;
  float R = textureLod(uCurl, vUv + vec2(uTexel.x, 0.0), 0.0).x;
  float B = textureLod(uCurl, vUv - vec2(0.0, uTexel.y), 0.0).x;
  float T = textureLod(uCurl, vUv + vec2(0.0, uTexel.y), 0.0).x;
  float C = textureLod(uCurl, vUv, 0.0).x;
  vec2 f = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  f /= length(f) + 1e-4;
  f *= uStrength * C;
  f.y *= -1.0;
  vec2 v = textureLod(uVelocity, vUv, 0.0).xy + f * uDt;
  if (!(abs(v.x) < 4000.0 && abs(v.y) < 4000.0)) v = vec2(0.0);
  outColor = vec4(v, 0.0, 1.0);
}`;

const DIVERGENCE = `${HEAD}
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {
  vec2 C = textureLod(uVelocity, vUv, 0.0).xy;
  float L = textureLod(uVelocity, vUv - vec2(uTexel.x, 0.0), 0.0).x;
  float R = textureLod(uVelocity, vUv + vec2(uTexel.x, 0.0), 0.0).x;
  float B = textureLod(uVelocity, vUv - vec2(0.0, uTexel.y), 0.0).y;
  float T = textureLod(uVelocity, vUv + vec2(0.0, uTexel.y), 0.0).y;
  if (vUv.y - uTexel.y < 0.0) B = -C.y;
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`;

const PRESSURE_SAMPLE = `
float pressureAt(sampler2D tex, vec2 uv, vec2 texel, float c, int side) {
  if (side == 0 && uv.x - texel.x < 0.0) return 0.0;
  if (side == 1 && uv.x + texel.x > 1.0) return 0.0;
  if (side == 2 && uv.y - texel.y < 0.0) return c;
  if (side == 3 && uv.y + texel.y > 1.0) return 0.0;
  vec2 o = side == 0 ? vec2(-texel.x, 0.0) : side == 1 ? vec2(texel.x, 0.0) : side == 2 ? vec2(0.0, -texel.y) : vec2(0.0, texel.y);
  return textureLod(tex, uv + o, 0.0).x;
}
`;

const PRESSURE = `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexel;
${PRESSURE_SAMPLE}
void main() {
  float C = textureLod(uPressure, vUv, 0.0).x;
  float L = pressureAt(uPressure, vUv, uTexel, C, 0);
  float R = pressureAt(uPressure, vUv, uTexel, C, 1);
  float B = pressureAt(uPressure, vUv, uTexel, C, 2);
  float T = pressureAt(uPressure, vUv, uTexel, C, 3);
  float div = textureLod(uDivergence, vUv, 0.0).x;
  float pr = (L + R + B + T - div) * 0.25;
  outColor = vec4(abs(pr) < 1e6 ? pr : 0.0, 0.0, 0.0, 1.0);
}`;

const GRADIENT = `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
${PRESSURE_SAMPLE}
void main() {
  float C = textureLod(uPressure, vUv, 0.0).x;
  float L = pressureAt(uPressure, vUv, uTexel, C, 0);
  float R = pressureAt(uPressure, vUv, uTexel, C, 1);
  float B = pressureAt(uPressure, vUv, uTexel, C, 2);
  float T = pressureAt(uPressure, vUv, uTexel, C, 3);
  vec2 v = textureLod(uVelocity, vUv, 0.0).xy - 0.5 * vec2(R - L, T - B);
  if (vUv.y - uTexel.y < 0.0) v.y = max(v.y, 0.0);
  if (!(abs(v.x) < 4000.0 && abs(v.y) < 4000.0)) v = vec2(0.0);
  outColor = vec4(v, 0.0, 1.0);
}`;

const BLUR = `${HEAD}
uniform sampler2D uSource;
uniform vec2 uStep;
void main() {
  vec2 c = textureLod(uSource, vUv, 0.0).xy * 0.2270270;
  c += textureLod(uSource, vUv + uStep * 1.3846154, 0.0).xy * 0.3162162;
  c += textureLod(uSource, vUv - uStep * 1.3846154, 0.0).xy * 0.3162162;
  c += textureLod(uSource, vUv + uStep * 3.2307692, 0.0).xy * 0.0702703;
  c += textureLod(uSource, vUv - uStep * 3.2307692, 0.0).xy * 0.0702703;
  outColor = vec4(c, 0.0, 1.0);
}`;

const SCALE = `${HEAD}
uniform sampler2D uSource;
uniform float uScale;
void main() {
  outColor = textureLod(uSource, vUv, 0.0) * uScale;
}`;

const DYE = `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uWorld;
uniform float uDt;
uniform vec2 uKeep;
uniform vec4 uRate;
uniform vec4 uCol;
uniform vec3 uKick;
uniform float uDisperse;
uniform float uDispV;
uniform vec4 uCraft;
uniform vec4 uCraftMotion;
uniform vec2 uGap;
uniform float uJetX[${MAX_JETS}];
uniform float uJetN;
uniform float uFloor;
uniform float uTime;
${JETS}
${NOISE}
void main() {
  vec2 v = textureLod(uVelocity, vUv, 0.0).xy;
  vec2 val = textureLod(uSource, vUv - uDt * v / uWorld, 0.0).xy * uKeep;
  val.x *= exp(-uDisperse * max(length(v) - uDispV, 0.0) * 0.01 * uDt);
  {
    vec2 q = vUv * uWorld - uCraft.xy;
    float c = cos(uCraftMotion.z);
    float sn = sin(uCraftMotion.z);
    vec2 lq = vec2(c * q.x + sn * q.y, -sn * q.x + c * q.y);
    float belly = uCraft.y - uCraft.w - 7.0;
    float depth = 0.68 * belly * smoothstep(40.0, 110.0, belly);
    float below = -lq.y - uCraft.w;
    float wy = smoothstep(-4.0, 6.0, below) * (1.0 - smoothstep(depth * 0.7, depth, below));
    float nearest = 1e4;
    float outer = 0.0;
    for (int k = 0; k < ${MAX_JETS}; k++) {
      if (float(k) >= uJetN) break;
      nearest = min(nearest, abs(lq.x - uJetX[k]));
      outer = max(outer, abs(uJetX[k]));
    }
    float wx = uGap.x > 1.0 ? smoothstep(uGap.x * 0.22, uGap.x * 0.4, nearest) * (1.0 - smoothstep(outer - uGap.x * 0.1, outer, abs(lq.x))) : 0.0;
    val.x *= exp(-uGap.y * wx * wy * uDt);
  }
  val.x = max(val.x - uFloor * uDt, 0.0);
  vec2 p = vUv * uWorld;
  for (int i = 0; i < ${MAX_JETS}; i++) {
    vec4 jb = uJetB[i];
    if (jb.w <= 0.0) continue;
    vec4 ja = uJetA[i];
    vec2 rel = p - ja.xy;
    float along = dot(rel, ja.zw);
    float across = dot(rel, vec2(-ja.w, ja.z));
    vec2 off = rel - ja.zw * clamp(along, 0.0, 6.0);
    float wn = exp(-dot(off, off) / (jb.y * jb.y)) * smoothstep(-jb.y, 0.0, along);
    float pulse = 0.6 + 0.8 * noise(vec2(uTime * 6.0 + float(i) * 13.1, along * 0.06 + float(i)));
    val.x += uRate.x * jb.w * wn * pulse * uDt;
    val.y += uRate.y * jb.w * wn * uDt;
    float reach = ja.w < -0.2 ? ja.y / -ja.w : 1e4;
    float sN = clamp(along / max(reach, 1.0), 0.0, 1.0);
    across -= uJetBend[i] * sN * sN;
    float R = uCol.y + uCol.x * clamp(along, 0.0, reach);
    float wc = exp(-across * across / (R * R)) * smoothstep(0.45, 0.8, sN) * (1.0 - step(reach + 2.0, along));
    float grain = 0.45 + 1.1 * noise(vec2(across * 0.12 + float(i) * 3.0, along * 0.05 - uTime * 9.0));
    val.x += uRate.w * jb.w * wc * grain * uDt;
    val.y += uRate.y * 0.25 * jb.w * wc * uDt;
    if (reach < 1e3) {
      float gx = ja.x + ja.z * reach - ja.w * uJetBend[i];
      float near = exp(-reach / uKick.x);
      float spread = uKick.y + reach * 0.25;
      float kx = (p.x - gx) / spread;
      float ky = p.y / uKick.z;
      float k = exp(-kx * kx - ky * ky);
      float g2 = 0.5 + noise(vec2(p.x * 0.08, uTime * 4.0 + float(i) * 9.0));
      val.x += uRate.z * jb.w * near * k * g2 * uDt;
      val.y += uRate.y * 0.4 * jb.w * near * k * uDt;
    }
  }
  if (!(val.x < 1e3 && val.y < 1e3 && val.x >= 0.0 && val.y >= 0.0)) val = vec2(0.0);
  outColor = vec4(val, 0.0, 1.0);
}`;

const RENDER = `${HEAD}
uniform sampler2D uDye;
uniform vec2 uWorld;
uniform vec2 uDyeSize;
uniform float uTime;
uniform float uLightTheme;
uniform vec3 uSmoke;
uniform vec3 uShade;
uniform vec3 uThrust;
uniform vec4 uLook;
uniform vec4 uLook2;
uniform vec4 uLook3;
uniform vec4 uCol;
uniform float uGamma;
uniform float uTone;
uniform vec3 uLight2;
uniform float uThreshold;
uniform float uScale;
uniform vec4 uCraft;
uniform vec4 uCraftMotion;
${JETS}
${NOISE}
float dens(vec2 p, float lod) {
  return textureLod(uDye, p / uWorld, lod).x;
}
float hash1(float n) {
  return fract(sin(n * 127.1) * 43758.5453);
}
float fbm2(vec2 p) {
  return noise(p) * 0.65 + noise(p * 2.13 + 17.0) * 0.35;
}
float flowNoise(float q, float xn, float t, float id, float rate) {
  float c = t / 0.7;
  float f1 = fract(c);
  float f2 = fract(c + 0.5);
  float k1 = floor(c);
  float k2 = floor(c + 0.5);
  float n1 = fbm2(vec2(q - f1 * 0.7 * rate + hash1(k1 + id * 7.0) * 41.0, xn * 1.15 + id * 3.7));
  float n2 = fbm2(vec2(q - f2 * 0.7 * rate + hash1(k2 + id * 7.0 + 0.5) * 41.0, xn * 1.15 + id * 3.7 + 11.0));
  float w1 = 1.0 - abs(2.0 * f1 - 1.0);
  float w2 = 1.0 - w1;
  return 0.5 + (n1 * w1 + n2 * w2 - 0.5) / sqrt(w1 * w1 + w2 * w2);
}
float column(vec2 p, vec4 a, float str, float id, float t, float bend, out float xn, out float s) {
  vec2 rel = p - a.xy;
  s = dot(rel, a.zw);
  float x = dot(rel, vec2(-a.w, a.z));
  float S = a.w < -0.2 ? a.y / -a.w : 1e4;
  float bn = clamp(s / max(S, 1.0), 0.0, 1.0);
  x -= bend * bn * bn;
  xn = 0.0;
  if (s < -4.0 || s > S + 6.0) return 0.0;
  float sc = clamp(s, 0.0, S);
  float R = uCol.y + uCol.x * sc;
  float flare = smoothstep(S - 32.0 * uScale, S + 2.0, sc);
  R *= 1.0 + 1.3 * flare * flare;
  xn = x / R;
  if (abs(xn) > 3.2) return 0.0;
  float q = log(1.0 + 0.22 * sc / (9.0 * uScale)) / 0.22;
  float lam = 9.0 * uScale + 0.22 * sc;
  float U = uCol.w * sqrt(str) * sqrt(uCol.y / R);
  float n = flowNoise(q, xn, t, id, U / lam);
  float amp = 0.12 + 0.5 * smoothstep(4.0, 70.0, sc);
  float u = abs(xn) * (1.0 - amp * (n - 0.5) * 1.8);
  float prof = exp(-u * u * 1.7);
  float dil = pow(uCol.y / R, 0.5);
  float onset = smoothstep(2.0 * uScale, 16.0 * uScale, s);
  float tail = 1.0 - smoothstep(S - 2.0, S + 6.0, s);
  return uCol.z * str * prof * dil * onset * tail * (0.7 + 0.6 * n);
}
float shape(vec2 p, float lod) {
  return log(1.0 + 3.0 * dens(p, lod));
}
void main() {
  vec2 p = vUv * uWorld;
  float texel = uWorld.x / uDyeSize.x;
  float D = textureLod(uDye, vUv, uLook.w).x;
  float heat = textureLod(uDye, vUv, 0.5).y;

  float e = uLook3.x;
  float lodN = max(log2(e / texel), 0.0) + uLook3.y;
  vec2 g = vec2(shape(p + vec2(e, 0.0), lodN) - shape(p - vec2(e, 0.0), lodN), shape(p + vec2(0.0, e), lodN) - shape(p - vec2(0.0, e), lodN)) / (2.0 * e);
  float e2 = e * 3.0;
  float lodB = lodN + 1.6;
  vec2 g2 = vec2(shape(p + vec2(e2, 0.0), lodB) - shape(p - vec2(e2, 0.0), lodB), shape(p + vec2(0.0, e2), lodB) - shape(p - vec2(0.0, e2), lodB)) / (2.0 * e2);
  vec3 nS = normalize(vec3(-(g * uLook3.z + g2 * uLook3.w) * uLook.y, 1.0));

  float colD = 0.0;
  vec2 colN = vec2(0.0);
  float colHot = 0.0;
  float colNear = 0.0;
  for (int i = 0; i < ${MAX_JETS}; i++) {
    vec4 jb = uJetB[i];
    if (jb.w <= 0.0) continue;
    vec4 ja = uJetA[i];
    float xn;
    float sa;
    float cd = column(p, ja, min(jb.w, 1.6), float(i), uTime, uJetBend[i], xn, sa);
    colD += cd;
    colN += vec2(-ja.w, ja.z) * clamp(xn, -1.6, 1.6) * cd;
    colHot += cd * exp(-max(sa, 0.0) / 45.0);
    colNear += cd * exp(-max(sa, 0.0) / 16.0);
  }
  float Dt = D + colD;
  float alpha = 1.0 - exp(-uLook.x * pow(max(D - uThreshold, 0.0) + colD, uGamma));
  vec2 cn = colD > 1e-5 ? colN / colD : vec2(0.0);
  vec3 nC = normalize(vec3(cn * 0.85, sqrt(max(1.0 - dot(cn, cn) * 0.72, 0.08))));
  float wC = colD / max(Dt, 1e-5);
  vec3 n = normalize(mix(nS, nC, wC));
  vec3 L = normalize(vec3(-0.38, 0.6, 0.72));
  float diff = clamp((dot(n, L) + uLook2.z) / (1.0 + uLook2.z), 0.0, 1.0);

  vec2 ld = normalize(L.xy);
  float tau = 0.0;
  float dist = 2.0;
  float stepLen = 3.0;
  for (int i = 0; i < 9; i++) {
    float lod = max(log2(stepLen / texel), 0.0);
    tau += dens(p + ld * dist, lod) * stepLen;
    dist += stepLen;
    stepLen *= 1.4;
  }
  float sun = mix(exp(-uLook.z * tau), 1.0, wC * 0.6);
  float ao = mix(exp(-uLook2.w * dens(p, 4.5)), 1.0, wC);

  vec3 amb = vec3(0.84, 0.88, 1.0) * uLook2.x;
  vec3 key = vec3(1.0, 0.985, 0.96) * uLook2.y;
  vec3 lit = amb * ao + key * sun * diff;

  vec3 jl = vec3(0.0);
  vec3 core = vec3(0.0);
  for (int i = 0; i < ${MAX_JETS}; i++) {
    vec4 jb = uJetB[i];
    if (jb.w <= 0.0) continue;
    vec4 ja = uJetA[i];
    vec2 rel = p - ja.xy;
    float along = dot(rel, ja.zw);
    float across = dot(rel, vec2(-ja.w, ja.z));
    float str = min(jb.w, 1.6);
    float flick = 0.9 + 0.2 * noise(vec2(uTime * 38.0, float(i) * 5.0));
    float len = (8.0 + 12.0 * str) * flick * uScale;
    float sN = along / len;
    float wid = 3.2 * uScale * (0.9 - 0.5 * clamp(sN, 0.0, 1.0)) + 0.3;
    float radial = exp(-across * across / (wid * wid));
    float axial = smoothstep(-0.12, 0.04, sN) * pow(clamp(1.0 - sN, 0.0, 1.0), 1.5);
    float c = radial * axial * str;
    core += mix(uThrust, vec3(1.0), smoothstep(0.25, 0.9, c)) * c * 1.3;
    float d = length(rel - ja.zw * clamp(along, 0.0, len));
    core += uThrust * str * (0.22 * exp(-d / (5.0 * uScale)) + 0.06 * exp(-d / (18.0 * uScale)));
    jl += uThrust * str * uLight2.x * (exp(-d / (30.0 * uScale)) + 0.45 * exp(-d / (100.0 * uScale)));
  }

  vec3 jlNear = jl * 0.35 + uThrust * colNear / max(Dt, 1e-4) * 0.9;
  jl += uThrust * colHot / max(Dt, 1e-4) * 0.9;
  if (uLightTheme > 0.5) {
    float shade = dot(lit + jl * 0.8, vec3(0.3333)) * uLight2.z;
    vec3 ink = mix(uShade, uSmoke, smoothstep(0.15, 1.2, shade));
    alpha = 1.0 - pow(1.0 - alpha, 1.25);
    ink = mix(ink, uThrust, clamp(dot(jlNear, vec3(0.3333)) * 0.5, 0.0, 0.3));
    float ca = clamp(max(core.r, max(core.g, core.b)) * 0.85, 0.0, 1.0);
    vec3 coreInk = mix(uThrust, vec3(1.0), 0.35 * smoothstep(0.7, 1.0, ca));
    vec3 lc = ink * alpha * (1.0 - ca) + coreInk * ca;
    float la = alpha + ca * (1.0 - alpha);
    outColor = vec4(lc, la);
    return;
  }
  vec3 smoke = uSmoke * (lit + jl) * uLight2.z;
  smoke = mix(smoke / (1.0 + 0.35 * max(smoke - 0.8, 0.0)), 1.0 - exp(-smoke * 1.35), uTone);
  vec3 emit = mix(uThrust, vec3(1.0), 0.5) * heat * heat * uLight2.y;
  vec3 col = (smoke + emit) * alpha + core;
  float a = clamp(max(alpha, max(col.r, max(col.g, col.b))), 0.0, 1.0);
  col = min(col, vec3(a));
  col += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0 * a;
  outColor = vec4(max(col, 0.0), a);
}`;

const SMOKE = {
  colSpread: 0.1,
  colR: 3.6,
  colD: 1.25,
  colU: 420,
  splash: 400,
  friction: 5,
  disperse: 0.6,
  dispV: 60,
  gap: 10,
  wind: 8,
  turb: 350,
  turbScale: 34,
  jetLight: 0.3,
  threshold: 0.035,
  blur: 3,
  emit: 0,
  exposure: 1.3,
  tone: 1,
  gamma: 0.6,
  kickNear: 45,
  kickW: 18,
  kickH: 14,
  vort: 6,
  spread: 0.1,
  floor: 0.02,
  keepD: 0.3,
  keepIdle: 0.45,
  keepH: 1.6,
  rateN: 0,
  rateH: 6,
  rateK: 20,
  rateC: 3,
  buoy: 330,
  lift: 22,
  damp: 0.55,
  radius: 6,
  speed: 380,
  reach: 0.9,
  forceMax: 240,
  alphaK: 4,
  relief: 9,
  shadow: 0.026,
  alphaLod: 0,
  ambient: 0.58,
  key: 0.82,
  wrap: 0.35,
  ao: 0.35,
  normalE: 3,
  normalLod: -0.8,
  fine: 0.35,
  broad: 0.9,
  iters: 28
};

function createEngine({ root, canvas, button, cursor, ramp, props }) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance'
  });
  const motionQuery =
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const s = {
    W: 0,
    H: 0,
    dpr: 1,
    bw: 0,
    bh: 0,
    x: 0,
    vx: 0,
    y: -REST,
    vy: 0,
    th: 0,
    w: 0,
    fvx: 0,
    fvy: 0,
    thrust: [0, 0, 0, 0],
    delay: [0, 0, 0, 0],
    phase: 'rest',
    pt: 0,
    clock: 0,
    seed: Math.random() * 100,
    wind: 1,
    alt: 160,
    climbT: 1.6,
    y0: 0,
    vrPrev: 0,
    hold: 2.4,
    xRef: 0,
    landX: 0,
    boost: false,
    contact: true,
    placed: false,
    track: null,
    back: null,
    flip: null,
    rampKey: '',
    rampGeo: null,
    strip: null,
    u: 0,
    v: 0,
    target: { x: 0, y: 0 },
    pointer: { in: false, x: 0, y: 0, type: 'mouse' },
    off: { x: 0, y: 0 },
    attached: false,
    hover: false,
    armed: true,
    carry: false,
    pressed: false,
    press: null,
    drag: null,
    suppress: false,
    lastC: null,
    lastTh: 0,
    quiet: 0,
    running: false,
    last: 0,
    raf: 0,
    simTime: 0,
    activity: 0
  };

  let sim = null;
  if (gl) {
    const floatOk = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    if (floatOk) {
      try {
        sim = createSim(gl);
      } catch (err) {
        sim = null;
      }
    }
  }

  const still = () => Boolean(motionQuery && motionQuery.matches);
  const scale = () => (SIZES[props.current.size] || SIZES.medium).k;
  const podH = () => POD_H * scale();
  const count = () => clamp(Math.round(num(props.current.jets, 2)), 1, MAX_JETS);
  const offsets = () => {
    const n = count();
    if (n === 1) return [0];
    const a = s.bw * (n === 2 ? 0.3 : 0.34);
    return Array.from({ length: n }, (_, k) => a * ((2 * k) / (n - 1) - 1));
  };
  const feet = () => {
    const xs = offsets();
    return xs.length > 1 ? [xs[0], xs[xs.length - 1]] : [-0.3 * s.bw, 0.3 * s.bw];
  };
  const totalThrust = () => s.thrust[0] + s.thrust[1] + s.thrust[2] + s.thrust[3];
  const flying = () =>
    s.phase === 'ignite' || s.phase === 'climb' || s.phase === 'hover' || s.phase === 'descend' || s.phase === 'drag';
  const riding = () => s.phase === 'drive' || s.phase === 'loop' || s.phase === 'flip' || s.phase === 'return';
  const xLimits = () => [s.bw / 2 + 4, Math.max(s.bw / 2 + 4, s.W - s.bw / 2 - 4)];
  const rampOn = () => Boolean(props.current.ramp);

  const rampGeo = () => {
    const base = podH() + s.bh / 2;
    const key = `${s.W}|${s.H}|${s.bw}|${base}`;
    if (s.rampKey === key && s.rampGeo) return s.rampGeo;
    const r = Math.max(s.H * 0.24, podH() + s.bh + 40);
    const K = 1 / r;
    const ease = r * 0.4;
    const arc = (r * Math.PI) / 2 - ease;
    const build = (rise, top) => {
      const segs = [
        [ease, 0, K],
        [arc, K, K],
        [ease, K, 0],
        [rise, 0, 0],
        [ease, 0, K],
        [arc, K, K],
        [ease, K, 0],
        [top, 0, 0]
      ];
      const g = { ss: [0], xs: [0], ys: [0], ps: [0], ks: [0] };
      let x = 0;
      let y = 0;
      let a = 0;
      let d = 0;
      segs.forEach(([len, k0, k1]) => {
        const n = Math.max(1, Math.round(len / 1.5));
        const h = len / n;
        for (let j = 0; j < n; j += 1) {
          const km = k0 + (k1 - k0) * ((j + 0.5) / n);
          const am = a + (km * h) / 2;
          x += Math.cos(am) * h;
          y += Math.sin(am) * h;
          a += km * h;
          d += h;
          g.ss.push(d);
          g.xs.push(x);
          g.ys.push(y);
          g.ps.push(a);
          g.ks.push(k0 + (k1 - k0) * ((j + 1) / n));
        }
      });
      return g;
    };
    const bends = build(0, 0);
    const rise = Math.max(0, s.H * 0.66 - Math.max(...bends.ys));
    const g = build(rise, Math.max(48, s.W * 0.16));
    const T = clamp(r * 0.12, 8, 16);
    const x0 = s.W - Math.max(18, s.W * 0.05) - T - Math.max(...g.xs);
    const xs = g.xs.map(v => v + x0);
    const n = g.ss.length - 1;
    const footAt = g.ys.findIndex(v => v > 3);
    const foot = footAt < 0 ? xs[n] : xs[footAt];
    const geo = {
      ...g,
      xs,
      r,
      T,
      x0,
      foot,
      S: g.ss[n],
      clear: Math.min(foot, xs[n]) - 12,
      ok: Math.max(...g.ys) + T < s.H - 8
    };
    s.rampKey = key;
    s.rampGeo = geo;
    return geo;
  };

  const home = () => {
    const [lo, hi] = xLimits();
    if (!rampOn()) return clamp(s.W / 2, lo, hi);
    const g = rampGeo();
    return clamp(Math.min(g.foot * 0.5, g.x0 - 90, g.clear - s.bw / 2 - 40), lo, hi);
  };

  const craftCenter = () => ({
    x: s.x,
    y: podH() + s.bh / 2 + s.y + REST
  });

  const nozzles = () => {
    const c = craftCenter();
    const cs = Math.cos(s.th);
    const sn = Math.sin(s.th);
    const ry = props.current.thrusters ? -(s.bh / 2 + podH()) + 1 : -(s.bh / 2) + 2;
    return offsets().map(rx => ({ x: c.x + rx * cs - ry * sn, y: c.y + rx * sn + ry * cs, dx: sn, dy: -cs }));
  };

  const cssCenter = () => {
    const c = craftCenter();
    return { x: c.x, y: s.H - c.y };
  };

  const quad = (x0, w, h, p0, p1, p2, p3) => {
    const dx1 = p1[0] - p2[0];
    const dx2 = p3[0] - p2[0];
    const dx3 = p0[0] - p1[0] + p2[0] - p3[0];
    const dy1 = p1[1] - p2[1];
    const dy2 = p3[1] - p2[1];
    const dy3 = p0[1] - p1[1] + p2[1] - p3[1];
    const det = dx1 * dy2 - dx2 * dy1 || 1e-6;
    const g = (dx3 * dy2 - dx2 * dy3) / det;
    const k = (dx1 * dy3 - dx3 * dy1) / det;
    const a = p1[0] - p0[0] + g * p1[0];
    const b = p3[0] - p0[0] + k * p3[0];
    const d = p1[1] - p0[1] + g * p1[1];
    const e = p3[1] - p0[1] + k * p3[1];
    const tx = p0[0] - (a * x0) / w;
    const ty = p0[1] - (d * x0) / w;
    if (Math.abs(g) < 1e-7 && Math.abs(k) < 1e-7) {
      return `matrix(${[a / w, d / w, b / h, e / h, tx, ty].map(v => v.toFixed(6)).join(',')})`;
    }
    const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, tx, ty, 0, 1 - (g * x0) / w];
    return `matrix3d(${m.map(v => v.toFixed(6)).join(',')})`;
  };

  const dropStrip = () => {
    if (!s.strip) return;
    s.strip.wrap.remove();
    s.strip.ink.remove();
    s.strip = null;
    button.style.visibility = '';
  };

  const makeStrip = () => {
    dropStrip();
    const t = s.track;
    if (!t) return;
    const g = t.geo;
    const d = podH() + s.bh / 2;
    const sn = [0];
    for (let i = 1; i < g.ss.length; i += 1) {
      const k = (g.ks[i] + g.ks[i - 1]) / 2;
      sn.push(sn[i - 1] + (g.ss[i] - g.ss[i - 1]) * Math.max(1 - k * d, 0.2));
    }
    const n = clamp(Math.round(s.bw / 8), 8, 32);
    const wrap = document.createElement('div');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none';
    const ink = document.createElement('div');
    ink.setAttribute('aria-hidden', 'true');
    ink.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;will-change:transform';
    const kids = Array.from(button.children);
    const label = kids[1];
    const pods = kids.slice(2).map(p => {
      const el = p.cloneNode(true);
      el.style.left = '0px';
      el.style.top = '0px';
      el.style.transformOrigin = '0 0';
      wrap.appendChild(el);
      return { el, x: p.offsetLeft, y: p.offsetTop + p.offsetHeight / 2, k: 1 };
    });
    const parts = [];
    for (let i = 0; i < n; i += 1) {
      const c = button.cloneNode(true);
      c.removeAttribute('data-hover');
      c.removeAttribute('data-pressed');
      c.setAttribute('tabindex', '-1');
      c.setAttribute('inert', '');
      Array.from(c.children)
        .slice(1)
        .forEach(k => {
          k.style.visibility = 'hidden';
        });
      const x0 = (s.bw * i) / n - (i ? 0.75 : 2);
      const x1 = (s.bw * (i + 1)) / n + (i < n - 1 ? 0.75 : 2);
      c.style.visibility = 'visible';
      c.style.transformOrigin = '0 0';
      c.style.clipPath = `polygon(${x0}px -2px, ${x1}px -2px, ${x1}px ${s.bh + 2}px, ${x0}px ${s.bh + 2}px)`;
      wrap.appendChild(c);
      parts.push(c);
    }
    const items = [];
    const text = label ? label.textContent || '' : '';
    const ctx = document.createElement('canvas').getContext('2d');
    if (label && ctx && text.trim() && !label.children.length) {
      const cs = getComputedStyle(label);
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      ctx.font = font;
      const chars = Array.from(text);
      const at = i => ctx.measureText(chars.slice(0, i).join('')).width;
      const span = at(chars.length) || 1;
      const yc = label.offsetTop + label.offsetHeight / 2;
      chars.forEach((ch, i) => {
        const el = document.createElement('span');
        el.textContent = ch;
        el.style.cssText = `position:absolute;left:0;top:0;white-space:pre;line-height:1;transform-origin:0 0;font:${font};color:${cs.color}`;
        ink.appendChild(el);
        items.push({ el, x: label.offsetLeft + ((at(i) + at(i + 1)) / 2) * (label.offsetWidth / span), y: yc, k: 0.5 });
      });
    } else if (label) {
      const el = label.cloneNode(true);
      el.style.position = 'absolute';
      el.style.left = '0px';
      el.style.top = '0px';
      el.style.transformOrigin = '0 0';
      ink.appendChild(el);
      items.push({
        el,
        x: label.offsetLeft + label.offsetWidth / 2,
        y: label.offsetTop + label.offsetHeight / 2,
        k: 0
      });
    }
    root.appendChild(wrap);
    root.appendChild(ink);
    button.style.visibility = 'hidden';
    s.strip = { wrap, ink, parts, n, sn, pods, items };
  };

  const placeStrip = () => {
    const st = s.strip;
    const t = s.track;
    if (!st || !t) return;
    const g = t.geo;
    const S = g.ss[g.ss.length - 1];
    const E = st.sn[st.sn.length - 1];
    const seek = (from, to, v) => {
      let lo = 0;
      let hi = from.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (from[mid] <= v) lo = mid;
        else hi = mid;
      }
      return to[lo] + (to[hi] - to[lo]) * ((v - from[lo]) / (from[hi] - from[lo]));
    };
    const neutral = u => (u <= 0 ? u : u >= S ? E + u - S : seek(g.ss, st.sn, u));
    const track = v => (v <= 0 ? v : v >= E ? S + v - E : seek(st.sn, g.ss, v));
    const nc = neutral(s.u);
    const lift = podH();
    const map = (x, y) => {
      const [px, py, a] = along(g, track(nc + x - s.bw / 2));
      const h = lift + s.bh - y;
      return [px - Math.sin(a) * h, s.H - py - Math.cos(a) * h, a];
    };
    const pose = (el, x, y, a) => {
      el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${(-a).toFixed(4)}rad) translate(-50%, -50%)`;
    };
    const w = s.bw / st.n;
    const top = [];
    const low = [];
    for (let j = 0; j <= st.n; j += 1) {
      top.push(map(j * w, 0));
      low.push(map(j * w, s.bh));
    }
    st.parts.forEach((part, i) => {
      part.style.transform = quad(i * w, w, s.bh, top[i], top[i + 1], low[i + 1], low[i]);
    });
    st.pods.forEach(p => {
      const [x, y, a] = map(p.x, p.y);
      pose(p.el, x, y, a);
    });
    st.items.forEach(it => {
      const [bx, by, ba] = map(it.x, it.y);
      const [ox, oy, oa] = map(s.bw / 2, it.y);
      const o = it.x - s.bw / 2;
      const rx = ox + Math.cos(oa) * o;
      const ry = oy - Math.sin(oa) * o;
      pose(it.el, rx + (bx - rx) * it.k, ry + (by - ry) * it.k, oa + (ba - oa) * it.k);
    });
  };

  const place = () => {
    if (s.strip) placeStrip();
    const c = craftCenter();
    const left = c.x - s.bw / 2;
    const top = s.H - c.y - s.bh / 2;
    button.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) rotate(${(-s.th).toFixed(5)}rad)`;
    root.style.setProperty('--fly-thrust', clamp(totalThrust() * 0.9, 0, 1.2).toFixed(3));
  };

  const drawRamp = () => {
    if (!ramp) return;
    const g = rampGeo();
    const paths = ramp.querySelectorAll('path');
    const body = paths[0];
    const edge = paths[1];
    const f = v => v.toFixed(1);
    const line = off => {
      const out = [];
      for (let i = 0; i < g.ss.length; i += 2) {
        const a = g.ps[i];
        out.push(`${f(g.xs[i] + Math.sin(a) * off)} ${f(s.H - g.ys[i] + Math.cos(a) * off)}`);
      }
      const a = g.ps[g.ss.length - 1];
      out.push(`${f(g.xs[g.ss.length - 1] + Math.sin(a) * off)} ${f(s.H - g.ys[g.ss.length - 1] + Math.cos(a) * off)}`);
      return `M ${out.join(' L ')}`;
    };
    ramp.setAttribute('viewBox', `0 0 ${f(s.W)} ${f(s.H)}`);
    ramp.style.visibility = g.ok ? '' : 'hidden';
    if (body) {
      body.setAttribute('d', line(g.T / 2));
      body.setAttribute('stroke-width', f(g.T));
    }
    if (edge) edge.setAttribute('d', line(0.75));
  };

  const jetUniforms = list => {
    const a = new Float32Array(MAX_JETS * 4);
    const b = new Float32Array(MAX_JETS * 4);
    const bend = [0, 0, 0, 0];
    const n = list.length;
    const K = SMOKE;
    const k = scale();
    list.forEach((q, i) => {
      const str = clamp(s.thrust[i] * n, 0, 2);
      const reach = q.dy < -0.2 ? q.y / -q.dy : K.forceMax;
      a.set([q.x, q.y, q.dx, q.dy], i * 4);
      b.set(
        [K.speed * Math.sqrt(str), K.radius * k, Math.min(K.forceMax, reach * K.reach), str > 0.004 ? str : 0],
        i * 4
      );
      const across = s.fvx * -q.dy + s.fvy * q.dx;
      bend[i] = clamp(-across * 0.22, -0.55 * reach, 0.55 * reach);
    });
    return { a, b, bend };
  };

  const draw = dt => {
    if (!sim) return;
    const P = props.current;
    const list = nozzles();
    const jets = jetUniforms(list);
    const c = craftCenter();
    const xs = offsets();
    const k = scale();
    const craft = [c.x, c.y, s.bw / 2, s.bh / 2];
    const motion = [s.vx, s.vy, s.th, s.w];
    const calm =
      (1 - smooth((Math.abs(s.fvx) - 40) / 100)) * (1 - smooth((Math.abs(s.th) - 0.1) / 0.2)) * (riding() ? 0 : 1);
    if (dt > 0) {
      s.simTime += dt;
      sim.step(dt, {
        jets,
        craft,
        motion,
        calm,
        scale: k,
        activity: s.activity,
        jetX: [0, 1, 2, 3].map(i => (i < xs.length ? xs[i] : 0)),
        jetN: xs.length,
        spacing: xs.length > 1 ? xs[1] - xs[0] : 0,
        wind: s.wind * SMOKE.wind,
        time: s.simTime,
        smoke: clamp(num(P.smoke, 1), 0, 3),
        turbulence: clamp(num(P.turbulence, 1), 0, 3)
      });
    }
    const smoke = rgb(P.smokeColor);
    sim.render(canvas.width, canvas.height, {
      jets,
      craft,
      motion,
      scale: k,
      activity: s.activity,
      time: s.simTime,
      light: P.theme === 'light',
      smokeColor: smoke,
      shadeColor: smoke.map((v, i) => v * 0.74 + [0.0, 0.012, 0.045][i]),
      thrustColor: rgb(P.thrustColor)
    });
  };

  const measure = () => {
    const r = root.getBoundingClientRect();
    const W0 = s.W;
    s.W = Math.max(1, r.width);
    s.H = Math.max(1, r.height);
    s.bw = button.offsetWidth;
    s.bh = button.offsetHeight;
    if (!s.placed) {
      s.x = home();
      s.placed = true;
    } else if (W0 > 0 && W0 !== s.W) s.x *= s.W / W0;
    if (!riding()) {
      const [lo, hi] = xLimits();
      s.x = clamp(s.x, lo, hi);
    }
    s.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(s.W * s.dpr);
    const ch = Math.round(s.H * s.dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    if (sim) sim.resize(s.W, s.H);
    drawRamp();
    root.dataset.ready = '';
    place();
    if (!s.running) draw(0);
  };

  const overCraft = (px, py, margin = 0) => {
    const c = cssCenter();
    const a = s.th;
    const dx = px - c.x;
    const dy = py - c.y;
    const lx = dx * Math.cos(a) - dy * Math.sin(a);
    const ly = dx * Math.sin(a) + dy * Math.cos(a);
    return Math.abs(lx) <= s.bw / 2 + 2 + margin && ly >= -s.bh / 2 - 2 - margin && ly <= s.bh / 2 + podH() + margin;
  };

  const begin = () => {
    s.pt = 0;
    s.armed = false;
    s.seed = Math.random() * 100;
    s.wind = Math.random() < 0.5 ? -1 - Math.random() : 1 + Math.random();
    s.vrPrev = 0;
    s.quiet = 0;
    s.boost = false;
  };

  const launch = () => {
    if (s.phase !== 'rest' || still()) return false;
    const P = props.current;
    begin();
    s.phase = 'ignite';
    s.delay = s.delay.map(() => Math.random() * 0.07);
    const top = s.H - s.bh - podH() - 30 - REST;
    s.alt = clamp(s.y + num(P.altitude, 170), s.y + 24, Math.max(s.y + 24, top));
    s.climbT = 1.15 + (s.alt - s.y) / 420;
    s.hold = Math.max(0, num(P.hoverTime, 2.4));
    s.xRef = s.x;
    wake();
    return true;
  };

  const along = (g, u) => {
    if (u <= 0) return [g.x0 + u, 0, 0, 0];
    let lo = 0;
    let hi = g.ss.length - 1;
    if (u >= g.ss[hi]) {
      const a = g.ps[hi];
      return [g.xs[hi] + Math.cos(a) * (u - g.ss[hi]), g.ys[hi] + Math.sin(a) * (u - g.ss[hi]), a, 0];
    }
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (g.ss[mid] <= u) lo = mid;
      else hi = mid;
    }
    const m = (u - g.ss[lo]) / (g.ss[hi] - g.ss[lo]);
    return [g.xs, g.ys, g.ps, g.ks].map(v => v[lo] + (v[hi] - v[lo]) * m);
  };

  const ridePose = (t, u) => {
    const [x, y, a, k] = along(t.geo, u);
    return { x: x - Math.sin(a) * t.base, cy: y + Math.cos(a) * t.base, th: a, bend: k * t.base };
  };

  const ride = () => {
    if (s.phase !== 'rest' || still() || !rampOn()) return false;
    const g = rampGeo();
    const run = g.x0 - s.x;
    if (run < 60 || !g.ok) return launch();
    begin();
    const base = podH() + s.bh / 2;
    const top = Math.max(...g.ys) - 2 * base;
    const v0 = Math.sqrt(2 * G_RIDE * top + 2.2 * G_RIDE * (g.r - base));
    s.track = { geo: g, base, v0, acc: (v0 * v0) / (2 * run) };
    s.phase = 'drive';
    s.u = -run;
    s.v = 0;
    s.thrust = [0, 0, 0, 0];
    makeStrip();
    wake();
    return true;
  };

  const chooseLanding = lead => {
    const [lo, hi] = xLimits();
    let x = s.x + lead;
    if (rampOn()) x = Math.min(x, rampGeo().clear - s.bw / 2);
    s.landX = clamp(x, lo, hi);
  };

  const physics = dt => {
    const P = props.current;
    const wob = clamp(num(P.wobble, 1), 0, 3);
    s.pt += dt;
    s.clock += dt;
    if (s.phase === 'return') {
      const b = s.back;
      const u = Math.min(s.pt / b.time, 1);
      s.x = b.from + (b.to - b.from) * jerk(u);
      s.vx = ((b.to - b.from) * jerkV(u)) / b.time;
      s.y = -REST;
      s.vy = 0;
      s.th = 0;
      s.w = 0;
      if (u >= 1) {
        s.phase = 'rest';
        s.pt = 0;
        s.vx = 0;
      }
      return;
    }
    if (s.phase === 'drive' || s.phase === 'loop') {
      const t = s.track;
      const prev = ridePose(t, s.u);
      if (s.phase === 'drive') s.v = Math.min(t.v0, s.v + t.acc * dt);
      else s.v = Math.sqrt(Math.max(t.v0 * t.v0 - 2 * G_RIDE * (prev.cy - t.base), 0.2 * t.v0 * t.v0));
      s.u += (s.v * dt) / Math.max(1 - prev.bend, 0.25);
      if (s.phase === 'drive' && s.u >= 0) s.phase = 'loop';
      const pose = ridePose(t, s.u);
      s.vx = (pose.x - prev.x) / dt;
      s.vy = (pose.cy - prev.cy) / dt;
      s.w = (pose.th - prev.th) / dt;
      s.x = pose.x;
      s.y = pose.cy - podH() - s.bh / 2 - REST;
      s.th = pose.th;
      s.thrust = s.thrust.map(v => v * Math.exp(-dt / 0.1));
      if (s.phase === 'loop' && s.u >= t.geo.S) {
        dropStrip();
        s.phase = 'flip';
        s.pt = 0;
        s.flip = { th: s.th, w: s.w };
      }
      return;
    }
    const I = (s.bw * s.bw + s.bh * s.bh) / 12;
    const cs = Math.max(Math.cos(s.th), 0.5);
    let total = 0;
    let control = false;
    let xt = s.xRef;
    let kp = 3;
    let kd = 3.6;
    let turn = null;
    if (s.phase === 'flip') {
      const u = Math.min(s.pt / FLIP_TIME, 1);
      const f = s.flip;
      const end = Math.PI * 2;
      turn = {
        th:
          (2 * u * u * u - 3 * u * u + 1) * f.th +
          (u * u * u - 2 * u * u + u) * FLIP_TIME * f.w +
          (3 * u * u - 2 * u * u * u) * end,
        w: ((6 * u * u - 6 * u) * (f.th - end)) / FLIP_TIME + (3 * u * u - 4 * u + 1) * f.w
      };
      total = 2.4 * smooth((Math.cos(turn.th) - 0.8) / 0.15);
      const nearGround = s.y + REST < s.bh * 0.6;
      if (u >= 1 || nearGround) {
        turn = null;
        s.th -= Math.PI * 2 * Math.round(s.th / (Math.PI * 2));
        s.phase = 'descend';
        s.pt = 0;
        s.boost = true;
        s.vrPrev = s.vy;
        chooseLanding((s.vx * Math.abs(s.vx)) / 700);
      }
    }
    if (s.phase === 'ignite') {
      total = 0.9 * smooth(s.pt / 0.5);
      if (s.pt >= 0.5) {
        s.phase = 'climb';
        s.pt = 0;
        s.y0 = s.y;
      }
    }
    if (s.phase === 'climb') {
      const u = s.pt / s.climbT;
      const span = s.alt - s.y0;
      const yr = s.y0 + span * jerk(u);
      const vr = (span * jerkV(u)) / s.climbT;
      const ar = (span * jerkA(u)) / (s.climbT * s.climbT);
      total = (G + ar + 30 * (yr - s.y) + 8 * (vr - s.vy)) / (G * cs);
      control = true;
      if (u >= 1) {
        s.phase = 'hover';
        s.pt = 0;
      }
    } else if (s.phase === 'hover') {
      const t = s.clock * 0.8;
      const yr = s.alt + 3.5 * wob * wave(t, s.seed);
      const vr = 3.5 * wob * 0.8 * waveD(t, s.seed);
      total = (G + 30 * (yr - s.y) + 8 * (vr - s.vy)) / (G * cs);
      control = true;
      if (s.pt >= s.hold) {
        s.phase = 'descend';
        s.pt = 0;
        s.vrPrev = 0;
        chooseLanding(0);
      }
    } else if (s.phase === 'drag') {
      const yr = s.target.y - podH() - s.bh / 2 - REST;
      total = (G + 34 * (yr - s.y) - 10 * s.vy) / (G * cs);
      control = true;
    } else if (s.phase === 'descend') {
      xt = s.landX;
      kp = s.boost ? 5 : 4;
      kd = s.boost ? 4.6 : 4.2;
      const vmax = 170;
      const vt = 32;
      const off = s.boost ? smooth((Math.abs(s.landX - s.x) - 20) / 40) : smooth((Math.abs(s.landX - s.x) - 3) / 23);
      const h = Math.max(s.y + REST, 0);
      const profile = (vt + (vmax - vt) * (1 - Math.exp(-h / 52))) * (1 - (s.boost ? 0.45 : 0.88) * off);
      const ramp = s.boost ? vmax * 3 : vmax * smooth(s.pt / 0.9) + 1;
      const vr = -Math.min(profile, ramp);
      const ar = clamp((vr - s.vrPrev) / Math.max(dt, 1e-4), -600, 600);
      s.vrPrev = vr;
      total = (G + ar + (s.boost ? 9 : 7) * (vr - s.vy)) / (G * cs);
      control = true;
      if (s.contact && s.pt > 0.3) {
        s.phase = 'landed';
        s.pt = 0;
        s.boost = false;
      }
    } else if (s.phase === 'landed') {
      total = 0;
      if (s.pt > 0.6 && totalThrust() < 0.03) {
        const back = rampOn() && s.track ? home() : s.x;
        s.phase = Math.abs(back - s.x) > 6 ? 'return' : 'rest';
        s.pt = 0;
        s.thrust = [0, 0, 0, 0];
        s.vy = 0;
        s.w = 0;
        s.vx = 0;
        s.track = null;
        s.back = { from: s.x, to: back, time: clamp(Math.abs(back - s.x) / 200, 0.7, 1.8) };
      }
    }
    total = Number.isFinite(total) ? clamp(total, 0, s.boost || s.phase === 'flip' ? 2.6 : 1.9) : 1;

    const xs = offsets();
    const n = xs.length;
    const sx2 = xs.reduce((acc, v) => acc + v * v, 0);
    const hand = s.phase === 'drag' ? clamp(100 * (s.target.x - s.x) - 17 * s.vx, -2400, 2400) : 0;
    let alphaCmd = 0;
    if (control) {
      const gust = 0.8 * wob * wave(s.clock * 1.7, s.seed + 3);
      const aCmd = s.phase === 'drag' ? hand * 0.75 : kp * (xt - s.x) - kd * s.vx;
      const lean = s.boost ? 0.45 : 0.32;
      const thRef = clamp(-Math.atan2(aCmd, G), -lean, lean);
      alphaCmd = -81 * (s.th - thRef) - 14 * s.w - gust;
    }
    const cap = (s.boost || s.phase === 'flip' ? 2.6 : 2.4) / n;
    const spool = (cur, cmd) => cur + (cmd - cur) * (1 - Math.exp(-dt / (cmd > cur ? 0.08 : 0.17)));
    const unit = sx2 > 1 ? (alphaCmd * I) / (G * sx2) : 0;
    const room = Math.abs(unit) * Math.max(0, ...xs.map(Math.abs));
    const base = Math.min(total / n, Math.max(cap - room, cap * 0.5));
    let torque = 0;
    for (let k = 0; k < MAX_JETS; k += 1) {
      let cmd = 0;
      if (k < n) {
        cmd = clamp(base + unit * xs[k], 0, cap);
        if (s.phase === 'ignite' && s.pt < s.delay[k]) cmd = 0;
      }
      s.thrust[k] = spool(s.thrust[k], cmd);
      if (k < n) torque += s.thrust[k] * xs[k];
    }

    const T = totalThrust() * G;
    let ax = s.phase === 'drag' ? hand : -T * Math.sin(s.th) - 0.8 * s.vx;
    let ay = T * Math.cos(s.th) - G - 0.3 * s.vy;
    let alpha = s.phase === 'flip' ? 0 : (torque * G) / I - 1.2 * s.w;
    if (control) {
      if (s.phase !== 'drag') ax += 12 * wob * wave(s.clock * 0.7, s.seed + 7);
      alpha += 0.9 * wob * wave(s.clock * 2.3, s.seed + 11);
      if (sx2 < 1) alpha += alphaCmd;
      if (Math.abs(s.th) > 0.35) alpha -= (s.th - Math.sign(s.th) * 0.35) * 160;
    }
    const c = craftCenter();
    const csn = Math.cos(s.th);
    const sn = Math.sin(s.th);
    const ry = -(s.bh / 2 + podH());
    let contact = false;
    if (s.phase !== 'flip') {
      feet().forEach(rx => {
        const ox = rx * csn - ry * sn;
        const oy = rx * sn + ry * csn;
        const footY = c.y + oy;
        const pen = REST - footY;
        if (pen > 0) {
          contact = true;
          const vpy = s.vy + s.w * ox;
          const vpx = s.vx - s.w * oy;
          const fy = Math.max(0, SPRING * pen - DAMP * vpy);
          const fx = -10 * vpx;
          ay += fy;
          ax += fx;
          alpha += (ox * fy - oy * fx) / I;
        }
      });
    }
    s.contact = contact;
    s.vx = clamp(s.vx + ax * dt, -1500, 1500);
    s.vy = clamp(s.vy + ay * dt, -1500, 1500);
    s.w = clamp(s.w + alpha * dt, -14, 14);
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.th += s.w * dt;
    if (turn) {
      s.th = turn.th;
      s.w = turn.w;
    }
    if (s.phase !== 'flip' && Math.abs(s.th) > TILT_MAX) {
      s.th = Math.sign(s.th) * TILT_MAX;
      if (s.w * s.th > 0) s.w = 0;
    }
    const [lo, hi] = xLimits();
    if (s.x < lo || s.x > hi) {
      s.x = clamp(s.x, lo, hi);
      s.vx = 0;
    }
    if (s.y + REST < -40) {
      s.y = -REST;
      s.vy = 0;
    }
    if (!Number.isFinite(s.y + s.x + s.th + s.vy + s.vx + s.w + totalThrust())) {
      Object.assign(s, { x: s.W / 2, vx: 0, y: -REST, vy: 0, th: 0, w: 0, thrust: [0, 0, 0, 0], phase: 'rest' });
      s.drag = null;
    }
  };

  const updatePointer = dt => {
    const P = props.current;
    const p = s.pointer;
    const c = cssCenter();
    if (s.attached && !s.drag && s.lastC) {
      const fx = p.x + s.off.x;
      const fy = p.y + s.off.y;
      const da = -(s.th - s.lastTh);
      const rx = fx - s.lastC.x;
      const ry = fy - s.lastC.y;
      const nx = c.x + rx * Math.cos(da) - ry * Math.sin(da);
      const ny = c.y + rx * Math.sin(da) + ry * Math.cos(da);
      s.off.x += nx - fx;
      s.off.y += ny - fy;
    }
    s.lastC = c;
    s.lastTh = s.th;
    const fx = p.x + s.off.x;
    const fy = p.y + s.off.y;
    const over = p.in && overCraft(fx, fy, s.attached || s.drag ? 10 : 0);
    if (over !== s.hover) {
      s.hover = over;
      if (over) button.dataset.hover = '';
      else delete button.dataset.hover;
    }
    if (!over && !s.drag) {
      s.attached = false;
      if (s.phase === 'rest') s.armed = true;
    }
    if (over && s.armed && s.phase === 'rest' && p.type === 'mouse' && P.trigger !== 'click' && !rampOn() && launch()) {
      s.attached = Boolean(P.carryCursor);
    }
    if (s.phase === 'rest' && Math.abs(s.off.x) + Math.abs(s.off.y) < 12) {
      const k = Math.exp(-dt * 6);
      s.off.x *= k;
      s.off.y *= k;
    }
    if (Math.abs(s.off.x) + Math.abs(s.off.y) < 0.3 && (!s.attached || s.phase === 'rest')) {
      s.off.x = 0;
      s.off.y = 0;
      if (s.phase === 'rest') s.attached = false;
    }
    const carry =
      Boolean(P.carryCursor) &&
      p.in &&
      p.type === 'mouse' &&
      (s.attached || Boolean(s.drag) || s.off.x !== 0 || s.off.y !== 0);
    if (carry !== s.carry) {
      s.carry = carry;
      if (carry) root.dataset.carry = '';
      else delete root.dataset.carry;
    }
    if (carry && cursor) {
      cursor.style.transform = `translate3d(${(fx - 1.8).toFixed(2)}px, ${(fy - 1.75).toFixed(2)}px, 0)`;
    }
  };

  const frame = now => {
    s.raf = 0;
    const dt = s.last ? clamp((now - s.last) / 1000, 0, 1 / 30) : 1 / 60;
    s.last = now;
    if (dt > 0) {
      if (s.phase !== 'rest') {
        const steps = 6;
        for (let i = 0; i < steps; i += 1) physics(dt / steps);
      }
      const kf = 1 - Math.exp(-dt / 0.12);
      s.fvx += (s.vx - s.fvx) * kf;
      s.fvy += (s.vy - s.fvy) * kf;
      updatePointer(dt);
      place();
      draw(dt);
      const thrust = totalThrust();
      s.quiet = thrust > 0.01 || s.phase !== 'rest' ? 0 : s.quiet + dt;
      const firing = thrust > 0.05 ? 1 : 0;
      s.activity += (firing - s.activity) * (1 - Math.exp(-dt / (firing ? 0.25 : 1.6)));
    }
    if (s.phase !== 'rest' || s.quiet < 7 || s.carry) s.raf = requestAnimationFrame(frame);
    else {
      s.running = false;
      s.last = 0;
      if (sim) sim.clear();
      draw(0);
    }
  };

  const wake = () => {
    if (s.raf) return;
    s.running = true;
    s.raf = requestAnimationFrame(frame);
  };

  const local = e => {
    const r = root.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const pointerAt = () => {
    const p = s.pointer;
    const mouse = p.type === 'mouse';
    return { x: p.x + (mouse ? s.off.x : 0), y: p.y + (mouse ? s.off.y : 0) };
  };

  const aim = () => {
    if (!s.drag) return;
    const f = pointerAt();
    const [lo, hi] = xLimits();
    const low = podH() + s.bh / 2;
    s.target.x = clamp(f.x - s.drag.gx, lo, hi);
    s.target.y = clamp(s.H - (f.y - s.drag.gy), low, Math.max(low, s.H - s.bh / 2 - 6));
  };

  const startDrag = e => {
    const f = pointerAt();
    const c = cssCenter();
    s.drag = { gx: f.x - c.x, gy: f.y - c.y };
    s.phase = 'drag';
    s.pt = 0;
    s.attached = false;
    s.pressed = false;
    s.suppress = true;
    s.boost = false;
    delete button.dataset.pressed;
    root.dataset.dragging = '';
    try {
      root.setPointerCapture(e.pointerId);
    } catch {}
    aim();
  };

  const endDrag = e => {
    s.drag = null;
    s.press = null;
    delete root.dataset.dragging;
    try {
      root.releasePointerCapture(e.pointerId);
    } catch {}
    s.phase = 'hover';
    s.pt = 0;
    s.alt = s.y;
    const [lo, hi] = xLimits();
    s.xRef = clamp(s.x + s.vx * 0.3, lo, hi);
    s.hold = Math.min(Math.max(0, num(props.current.hoverTime, 2.4)), 0.9);
  };

  const onMove = e => {
    const q = local(e);
    const p = s.pointer;
    if (p.in && !s.attached && !s.drag && (s.off.x || s.off.y)) {
      const k = Math.exp(-Math.hypot(q.x - p.x, q.y - p.y) / 110);
      s.off.x *= k;
      s.off.y *= k;
    }
    p.x = q.x;
    p.y = q.y;
    p.in = true;
    p.type = e.pointerType || 'mouse';
    if (s.press && !s.drag && flying() && Math.hypot(q.x - s.press.x, q.y - s.press.y) > 4) startDrag(e);
    if (s.drag) aim();
    updatePointer(0);
    if (s.carry || s.phase !== 'rest') wake();
  };

  const onLeave = () => {
    if (s.drag) return;
    s.pointer.in = false;
    s.attached = false;
    s.off.x = 0;
    s.off.y = 0;
    updatePointer(0);
  };

  const onDown = e => {
    const q = local(e);
    const p = s.pointer;
    p.x = q.x;
    p.y = q.y;
    p.in = true;
    p.type = e.pointerType || 'mouse';
    s.suppress = false;
    const f = pointerAt();
    if (!overCraft(f.x, f.y, s.attached ? 10 : 0)) return;
    if (p.type !== 'mouse' && s.phase === 'rest' && props.current.trigger !== 'click' && !rampOn()) launch();
    s.press = { x: q.x, y: q.y };
    if (s.carry && p.type === 'mouse') {
      s.pressed = true;
      button.dataset.pressed = '';
    }
  };

  const onUp = e => {
    if (s.drag) {
      endDrag(e);
      return;
    }
    s.press = null;
    if (!s.pressed) return;
    s.pressed = false;
    delete button.dataset.pressed;
    if (s.carry && s.hover) {
      if (s.phase === 'rest' && rampOn()) ride();
      else if (props.current.trigger === 'click' && launch()) s.attached = Boolean(props.current.carryCursor);
      if (props.current.onClick) props.current.onClick(e);
    }
  };

  const onClick = e => {
    if (s.suppress) {
      s.suppress = false;
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    if (s.phase !== 'rest') return;
    if (rampOn()) {
      ride();
      return;
    }
    if (launch() && s.pointer.type === 'mouse' && s.pointer.in && s.hover) {
      s.attached = Boolean(props.current.carryCursor);
    }
  };

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerenter', onMove);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointerup', onUp);
  root.addEventListener('pointercancel', onUp);
  button.addEventListener('click', onClick);

  const ro = new ResizeObserver(measure);
  ro.observe(root);
  ro.observe(button);
  measure();

  return {
    refresh: measure,
    rehome() {
      measure();
      if (s.phase !== 'rest') return;
      s.x = home();
      place();
      if (!s.running) draw(0);
    },
    destroy() {
      ro.disconnect();
      dropStrip();
      if (s.raf) cancelAnimationFrame(s.raf);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerenter', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      button.removeEventListener('click', onClick);
      if (sim) sim.dispose();
    }
  };
}

function createSim(gl) {
  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error(log);
    }
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const programs = [];
  const make = src => {
    const fs = compile(gl.FRAGMENT_SHADER, src);
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.deleteShader(fs);
    const u = {};
    const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i += 1) {
      const info = gl.getActiveUniform(p, i);
      u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, info.name);
    }
    const prog = { p, u };
    programs.push(prog);
    return prog;
  };

  const P = {
    advect: make(ADVECT),
    force: make(FORCE),
    curl: make(CURL),
    vorticity: make(VORTICITY),
    divergence: make(DIVERGENCE),
    pressure: make(PRESSURE),
    gradient: make(GRADIENT),
    scale: make(SCALE),
    blur: make(BLUR),
    dye: make(DYE),
    render: make(RENDER)
  };

  const vao = gl.createVertexArray();
  const targets = [];

  const target = (w, h, internal, mips) => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    const levels = mips ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1;
    gl.texStorage2D(gl.TEXTURE_2D, levels, internal, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const t = { tex, fbo, w, h, mips };
    targets.push(t);
    return t;
  };
  const pair = (w, h, internal, mips) => {
    const p = { read: target(w, h, internal, mips), write: target(w, h, internal, mips) };
    p.swap = () => {
      const t = p.read;
      p.read = p.write;
      p.write = t;
    };
    return p;
  };

  let f = null;
  let world = [1, 1];

  const free = () => {
    targets.forEach(t => {
      gl.deleteTexture(t.tex);
      gl.deleteFramebuffer(t.fbo);
    });
    targets.length = 0;
  };

  const resize = (W, H) => {
    const cell = Math.max(2, W / 520, H / 300);
    const vw = Math.max(16, Math.round(W / cell));
    const vh = Math.max(16, Math.round(H / cell));
    const dw = Math.max(16, Math.round(W / (cell / 2)));
    const dh = Math.max(16, Math.round(H / (cell / 2)));
    world = [W, H];
    if (f && f.vw === vw && f.vh === vh && f.dw === dw && f.dh === dh) return;
    free();
    f = {
      vw,
      vh,
      dw,
      dh,
      velocity: pair(vw, vh, gl.RG16F, false),
      pressure: pair(vw, vh, gl.R16F, false),
      divergence: target(vw, vh, gl.R16F, false),
      curl: target(vw, vh, gl.R16F, false),
      dye: pair(dw, dh, gl.RG16F, false),
      soft: target(dw, dh, gl.RG16F, true),
      temp: target(dw, dh, gl.RG16F, false)
    };
  };

  let unit = 0;
  const bind = (prog, values) => {
    gl.useProgram(prog.p);
    unit = 0;
    Object.entries(values).forEach(([name, v]) => {
      const loc = prog.u[name];
      if (loc === undefined || loc === null) return;
      if (typeof v === 'number') gl.uniform1f(loc, v);
      else if (v.f1) gl.uniform1fv(loc, v.f1);
      else if (v.tex) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, v.tex);
        gl.uniform1i(loc, unit);
        unit += 1;
      } else if (v.length === 2) gl.uniform2fv(loc, v);
      else if (v.length === 3) gl.uniform3fv(loc, v);
      else gl.uniform4fv(loc, v);
    });
  };
  const run = (prog, values, out) => {
    bind(prog, values);
    if (out) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, out.fbo);
      gl.viewport(0, 0, out.w, out.h);
    }
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const step = (dt, o) => {
    if (!f) return;
    const K = SMOKE;
    gl.disable(gl.BLEND);
    const vt = [1 / f.vw, 1 / f.vh];
    run(
      P.advect,
      { uVelocity: f.velocity.read, uSource: f.velocity.read, uWorld: world, uDt: dt, uKeep: 1 },
      f.velocity.write
    );
    f.velocity.swap();
    run(
      P.force,
      {
        uVelocity: f.velocity.read,
        uDye: f.soft,
        uWorld: world,
        uDt: dt,
        uBuoyancy: K.buoy,
        uLift: K.lift,
        uDamping: K.damp,
        uSpread: K.spread,
        uSplash: K.splash,
        uFriction: K.friction,
        uWind: o.wind,
        uTurb: [K.turb * (0.35 + 0.65 * o.activity), K.turbScale],
        uTime: o.time,
        uObstacle: o.calm,
        uKick: [K.kickNear * o.scale, K.kickW * o.scale, K.kickH * o.scale],
        uCraft: o.craft,
        uCraftMotion: o.motion,
        uJetA: o.jets.a,
        uJetB: o.jets.b,
        uJetBend: { f1: o.jets.bend }
      },
      f.velocity.write
    );
    f.velocity.swap();
    run(P.curl, { uVelocity: f.velocity.read, uTexel: vt }, f.curl);
    run(
      P.vorticity,
      {
        uVelocity: f.velocity.read,
        uCurl: f.curl,
        uTexel: vt,
        uStrength: K.vort * o.turbulence * (0.4 + 0.6 * o.activity),
        uDt: dt
      },
      f.velocity.write
    );
    f.velocity.swap();
    run(P.divergence, { uVelocity: f.velocity.read, uTexel: vt }, f.divergence);
    run(P.scale, { uSource: f.pressure.read, uScale: 0.8 }, f.pressure.write);
    f.pressure.swap();
    for (let i = 0; i < K.iters; i += 1) {
      run(P.pressure, { uPressure: f.pressure.read, uDivergence: f.divergence, uTexel: vt }, f.pressure.write);
      f.pressure.swap();
    }
    run(P.gradient, { uPressure: f.pressure.read, uVelocity: f.velocity.read, uTexel: vt }, f.velocity.write);
    f.velocity.swap();

    run(
      P.dye,
      {
        uVelocity: f.velocity.read,
        uSource: f.dye.read,
        uWorld: world,
        uDt: dt,
        uKeep: [Math.exp(-(K.keepD + K.keepIdle * (1 - o.activity)) * dt), Math.exp(-K.keepH * dt)],
        uRate: [K.rateN * o.smoke, K.rateH, K.rateK * o.smoke, K.rateC * o.smoke],
        uSpread: K.spread,
        uCol: [K.colSpread, K.colR * o.scale, K.colD, K.colU],
        uKick: [K.kickNear * o.scale, K.kickW * o.scale, K.kickH * o.scale],
        uDisperse: K.disperse,
        uDispV: K.dispV,
        uCraft: o.craft,
        uCraftMotion: o.motion,
        uGap: [o.spacing, K.gap * o.calm],
        uJetX: { f1: o.jetX },
        uJetN: o.jetN,
        uFloor: K.floor,
        uTime: o.time,
        uJetA: o.jets.a,
        uJetB: o.jets.b,
        uJetBend: { f1: o.jets.bend }
      },
      f.dye.write
    );
    f.dye.swap();
    const spread = K.blur / 2;
    run(P.blur, { uSource: f.dye.read, uStep: [spread / f.dw, 0] }, f.temp);
    run(P.blur, { uSource: f.temp, uStep: [0, spread / f.dh] }, f.soft);
    gl.bindTexture(gl.TEXTURE_2D, f.soft.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
  };

  const render = (cw, ch, o) => {
    if (!f) return;
    const K = SMOKE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cw, ch);
    gl.disable(gl.BLEND);
    run(P.render, {
      uDye: f.soft,
      uWorld: world,
      uDyeSize: [f.dw, f.dh],
      uTime: o.time,
      uLightTheme: o.light ? 1 : 0,
      uSmoke: o.smokeColor,
      uShade: o.shadeColor,
      uThrust: o.thrustColor,
      uLook: [K.alphaK * (0.6 + 0.4 * o.activity), K.relief, K.shadow, K.alphaLod],
      uLook2: [K.ambient, K.key, K.wrap, K.ao],
      uLook3: [K.normalE, K.normalLod, K.fine, K.broad],
      uCol: [K.colSpread, K.colR * o.scale, K.colD, K.colU],
      uScale: o.scale,
      uGamma: K.gamma,
      uTone: K.tone,
      uLight2: [K.jetLight, K.emit, K.exposure],
      uThreshold: K.threshold * (0.3 + 0.7 * o.activity),
      uCraft: o.craft,
      uCraftMotion: o.motion,
      uJetA: o.jets.a,
      uJetB: o.jets.b,
      uJetBend: { f1: o.jets.bend }
    });
  };

  const clear = () => {
    if (!f) return;
    [
      f.velocity.read,
      f.velocity.write,
      f.pressure.read,
      f.pressure.write,
      f.dye.read,
      f.dye.write,
      f.soft,
      f.temp
    ].forEach(t => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    });
    gl.bindTexture(gl.TEXTURE_2D, f.soft.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
  };

  const dispose = () => {
    free();
    programs.forEach(p => gl.deleteProgram(p.p));
    gl.deleteShader(vs);
    gl.deleteVertexArray(vao);
  };

  return { step, render, resize, clear, dispose };
}

export default function FlyingButton({
  children = 'Take off',
  onClick,
  theme = 'dark',
  size = 'medium',
  radius,
  altitude = 170,
  hoverTime = 2.4,
  jets = 2,
  thrusters = true,
  trigger = 'hover',
  carryCursor = true,
  ramp = false,
  rampColor,
  smoke = 1,
  turbulence = 1,
  wobble = 1,
  thrustColor,
  smokeColor,
  buttonColor,
  textColor,
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);
  const cursorRef = useRef(null);
  const rampRef = useRef(null);
  const engineRef = useRef(null);
  const propsRef = useRef({});
  const light = theme === 'light';
  const dims = SIZES[size] || SIZES.medium;
  const thrust = thrustColor || (light ? '#4f8cff' : '#8ec5ff');
  const smokeTone = smokeColor || (light ? '#e9ebf0' : '#eef1f6');
  const body = buttonColor || (light ? '#18181b' : '#27272a');
  const ink = textColor || (light ? '#fafafa' : '#f5f5f5');
  const deck = rampColor || (light ? '#ececf0' : '#25222b');
  const jetCount = clamp(Math.round(num(jets, 2)), 1, MAX_JETS);
  const spread = jetCount === 1 ? 0 : jetCount === 2 ? 0.3 : 0.34;
  const pods = thrusters
    ? Array.from({ length: jetCount }, (_, k) =>
        jetCount === 1 ? 50 : 50 + spread * 100 * ((2 * k) / (jetCount - 1) - 1)
      )
    : [];
  propsRef.current = {
    size,
    altitude,
    hoverTime,
    jets: jetCount,
    thrusters: Boolean(thrusters),
    trigger,
    carryCursor,
    ramp: Boolean(ramp),
    smoke,
    turbulence,
    wobble,
    thrustColor: thrust,
    smokeColor: smokeTone,
    theme,
    onClick
  };

  useEffect(() => {
    const engine = createEngine({
      root: rootRef.current,
      canvas: canvasRef.current,
      button: buttonRef.current,
      cursor: cursorRef.current,
      ramp: rampRef.current,
      props: propsRef
    });
    engineRef.current = engine;
    return () => {
      engineRef.current = null;
      engine.destroy();
    };
  }, []);

  useEffect(() => {
    if (engineRef.current) engineRef.current.refresh();
  }, [size, jetCount, thrusters, radius]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.rehome();
  }, [ramp]);

  return (
    <div
      ref={rootRef}
      className={`flying-button ${className}`.trim()}
      data-theme={theme}
      data-trigger={ramp ? 'click' : trigger}
      style={{
        '--fly-bg': body,
        '--fly-ink': ink,
        '--fly-glow': thrust,
        '--fly-ramp': deck,
        '--fly-h': `${dims.h}px`,
        '--fly-px': `${dims.px}px`,
        '--fly-fs': `${dims.fs}px`,
        '--fly-scale': dims.k,
        ...(radius !== undefined && radius !== null ? { '--fly-radius': `${num(radius, 0)}px` } : {}),
        ...style
      }}
    >
      <svg
        ref={rampRef}
        className="flying-button__ramp"
        style={ramp ? undefined : { display: 'none' }}
        aria-hidden="true"
      >
        <path className="flying-button__ramp-body" />
        <path className="flying-button__ramp-edge" />
      </svg>
      <canvas ref={canvasRef} className="flying-button__smoke" aria-hidden="true" />
      <button
        ref={buttonRef}
        type="button"
        className="flying-button__craft"
        onClick={e => propsRef.current.onClick && propsRef.current.onClick(e)}
      >
        <span className="flying-button__face" aria-hidden="true" />
        <span className="flying-button__label">{children}</span>
        {pods.map(left => (
          <span key={left} className="flying-button__pod" style={{ left: `${left}%` }} aria-hidden="true" />
        ))}
      </button>
      <svg ref={cursorRef} className="flying-button__cursor" viewBox="0 0 24 34" aria-hidden="true">
        <path
          d="M2.2 2.1v24.6l6.1-5.9 4.1 9.6 4.4-1.9-4.1-9.4h8.6z"
          fill="#0a0a0c"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

```

### Component CSS
```css
.flying-button {
  --fly-bg: #27272a;
  --fly-ink: #f5f5f5;
  --fly-pod: #18181b;
  --fly-glow: #8ec5ff;
  --fly-thrust: 0;
  --fly-h: 44px;
  --fly-px: 22px;
  --fly-fs: 14px;
  --fly-scale: 1;
  --fly-ramp: #25222b;

  position: relative;
  width: 100%;
  height: 100%;
  min-height: 240px;
  overflow: hidden;
  isolation: isolate;
  touch-action: manipulation;
}

.flying-button[data-carry] {
  cursor: none;
}

.flying-button__ramp {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  fill: none;
  pointer-events: none;
}

.flying-button__ramp-body {
  stroke: var(--fly-ramp);
  stroke-linejoin: round;
}

.flying-button__ramp-edge {
  stroke: color-mix(in srgb, var(--fly-ramp) 72%, #fff);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.flying-button[data-theme='light'] .flying-button__ramp-edge {
  stroke: color-mix(in srgb, var(--fly-ramp) 82%, #000);
}

.flying-button[data-dragging]:not([data-carry]) {
  cursor: grabbing;
}

.flying-button__smoke {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

.flying-button__craft {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--fly-h);
  margin: 0;
  padding: 0 var(--fly-px);
  border: 0;
  border-radius: var(--fly-radius, calc(var(--fly-h) / 2));
  background: var(--fly-bg);
  color: var(--fly-ink);
  font-family: inherit;
  font-size: var(--fly-fs);
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.01em;
  white-space: nowrap;
  cursor: pointer;
  outline: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  transform-origin: 50% 50%;
  will-change: transform;
  visibility: hidden;
}

.flying-button[data-ready] .flying-button__craft {
  visibility: visible;
}

.flying-button[data-trigger='hover'] .flying-button__craft {
  cursor: default;
}

.flying-button[data-carry] .flying-button__craft {
  pointer-events: none;
  cursor: none;
}

.flying-button__craft:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--fly-ink) 60%, transparent);
  outline-offset: 3px;
}

.flying-button__face {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0) 46%),
    linear-gradient(
      0deg,
      color-mix(in srgb, var(--fly-glow) calc(var(--fly-thrust) * 34%), transparent),
      transparent 62%
    );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    inset 0 -1px 0 rgba(0, 0, 0, 0.25);
  pointer-events: none;
}

.flying-button[data-theme='light'] .flying-button__face {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0) 50%),
    linear-gradient(
      0deg,
      color-mix(in srgb, var(--fly-glow) calc(var(--fly-thrust) * 30%), transparent),
      transparent 62%
    );
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.06),
    inset 0 -1px 0 rgba(0, 0, 0, 0.08);
}

.flying-button__label {
  position: relative;
}

.flying-button__craft[data-hover] {
  filter: brightness(1.12);
}

.flying-button[data-theme='light'] .flying-button__craft[data-hover] {
  filter: brightness(0.97);
}

.flying-button__craft[data-pressed] .flying-button__label {
  transform: scale(0.96);
}

.flying-button__pod {
  position: absolute;
  top: calc(100% - 3px * var(--fly-scale));
  width: calc(14px * var(--fly-scale));
  height: calc(8px * var(--fly-scale));
  border-radius: 2px 2px 5px 5px;
  background: linear-gradient(180deg, var(--fly-pod), color-mix(in srgb, var(--fly-pod) 80%, #000));
  transform: translateX(-50%);
  z-index: -1;
  pointer-events: none;
}

.flying-button__pod::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: calc(7px * var(--fly-scale));
  height: calc(2px * var(--fly-scale));
  border-radius: 2px 2px 1px 1px;
  transform: translateX(-50%);
  background: color-mix(in srgb, var(--fly-glow) calc(var(--fly-thrust) * 100%), #3f3f46);
  box-shadow: 0 1px 4px color-mix(in srgb, var(--fly-glow) calc(var(--fly-thrust) * 90%), transparent);
}

.flying-button[data-theme='light'] .flying-button__pod::after {
  background: color-mix(in srgb, var(--fly-glow) calc(var(--fly-thrust) * 100%), #52525b);
}

.flying-button__cursor {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  width: 20px;
  height: 28px;
  pointer-events: none;
  display: none;
  will-change: transform;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.28));
}

.flying-button[data-carry] .flying-button__cursor {
  display: block;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.
## Integrate the <GradientASCII /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: GradientASCII
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import GradientASCII from './GradientASCII';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GradientASCII
    colors={["#9f1239","#f43f5e","#fda4af","#fff1f2"]}
    shape="rise"
    characters=" =+xX0S8#@"
    cellSize={22}
    density={0.8}
  />
</div>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| colors | string[] | ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8'] | Two to eight colors for the light, from the edge of the shadow to the brightest or farthest point. Dark areas stay transparent. |
| shape | 'horizon' | 'pinch' | 'rise' | 'eclipse' | 'horizon' | Horizon glows over a dark curve, pinch is a band of light squeezed in the middle, rise glows up from the bottom and eclipse rings a dark disc. |
| characters | string | ' =+xX0S8#@' | Characters from dimmest to brightest. Brighter parts of the gradient use characters further along. |
| cellSize | number | 18 | Height of each character cell in px. |
| density | number | 0.8 | Share of cells that show a character, from 0 to 1. Brighter areas fill in first. |
| glyphOpacity | number | 0.85 | How strongly the characters stand out from the gradient. |
| gradientOpacity | number | 0.9 | Opacity of the gradient behind the characters. At 0 only the characters are left. |
| glow | number | 0.2 | Soft glow around the characters, from 0 to 1.5. |
| depthOfField | number | 0 | Share of characters drawn out of focus, from 0 to 1. |
| flicker | number | 0.2 | How often characters swap with their neighbors in brightness, from 0 to 1. |
| softness | number | 0.5 | How soft the edges of the shape are, from 0 to 1. |
| scale | number | 1 | Size of the shape, from 0.4 to 2.5. |
| flow | number | 0.5 | How much the light wavers as it drifts, from 0 to 2. |
| speed | number | 1 | Speed of the drift. 0 holds the shape still. |
| grain | number | 0.08 | Strength of the film grain, from 0 to 0.4. |
| variation | number | 0 | Picks a different drift and a different pattern of characters. |
| mouseInteraction | boolean | true | Scrambles the characters under the cursor as it moves. They settle back a moment later. |
| scrambleRadius | number | 0.1 | Size of the scrambled area around the cursor, relative to the container height. |
| clickEffect | 'wave' | 'burst' | 'none' | 'wave' | Wave sends a ring of scrambled characters out from the click, burst scrambles a patch under it. |
| intro | boolean | true | Fades the light in from its source while the characters decode. |
| lightMode | boolean | false | Draws the gradient as a wash on light backgrounds, with characters a shade darker. |
| fontFamily | string | '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' | Font used for the characters. Monospaced fonts keep the grid even. |
| dpr | number | auto | Maximum device pixel ratio, capped at 2. |
| className | string | '' | Extra class names for the container. |
| style | CSSProperties | - | Inline styles for the container. |

### Full Component Source
```jsx
'use client';

import { useEffect, useRef } from 'react';
import './GradientASCII.css';

const MAX_COLORS = 8;
const MAX_CLICKS = 4;
const MAX_TRAIL = 24;
const CLICK_LIFE = 1.2;
const TRAIL_LIFE = 0.7;
const TRAIL_STEP = 0.015;
const INTRO_SECONDS = 2.4;
const ATLAS_CELL_W = 60;
const ATLAS_CELL_H = 100;
const ATLAS_COLUMNS = 16;
const FONT_SCALE = 0.78;
const DEFAULT_COLORS = ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8'];
const DEFAULT_CHARACTERS = ' =+xX0S8#@';
const DEFAULT_FONT = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const SHAPES = { horizon: 0, pinch: 1, rise: 2, eclipse: 3 };
const CLICK_EFFECTS = { none: 0, wave: 1, burst: 2 };

const VERTEX = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const COMMON = `
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`;

const FIELD = `#version 300 es
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uRamp[8];
uniform int uCount;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec2 uSeed;
uniform vec4 uTrail[24];
uniform float uRadius;
uniform vec4 uClicks[4];
uniform int uClickEffect;
uniform float uIntro;
uniform float uFrame;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${COMMON}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec4 tone(float t) {
  float x = smoothstep(0.3, 1.0, t) * float(uCount - 1);
  int index = int(floor(x));
  return vec4(mix(uRamp[index], uRamp[min(index + 1, uCount - 1)], fract(x)), smoothstep(0.0, 0.38, t));
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + uSeed + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + uSeed.yx + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < 24; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    if (uClickEffect == 1) {
      scramble = max(scramble, exp(-pow((d - c.z * 0.75) / 0.06, 2.0)) * c.w);
    } else if (uClickEffect == 2) {
      float size = 0.08 + 0.22 * (1.0 - exp(-c.z * 5.0));
      scramble = max(scramble, (1.0 - smoothstep(size * 0.6, size, d)) * c.w);
    }
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  vec4 mixed = mix(tone(t.x), tone(t.y), shape.z);
  vec3 color = encode(labToRgb(mixed.rgb));
  float alpha = mixed.a * reveal;
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(color * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`;

const GLYPHS = `
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uDepth;
uniform float uGlyphTime;
uniform float uSeedValue;
uniform float uLight;
${COMMON}
float sampleGlyph(float index, vec2 local, vec2 coord, float soft) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  float scale = exp2(soft);
  return textureGrad(uAtlas, atlasUv, dFdx(continuous) * scale, dFdy(continuous) * scale).a;
}

vec4 glyphAt(vec2 px) {
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  vec3 visible = uLight > 0.5 ? field.rgb + (1.0 - field.a) : field.rgb;
  float luma = dot(visible, vec3(0.2126, 0.7152, 0.0722));
  float value = uLight > 0.5 ? clamp((1.0 - luma) * 1.5, 0.0, 1.0) : luma;
  float pick = hash12(cell + uSeedValue * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeedValue);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeedValue), uDepth);
  float coverage = sampleGlyph(index, local, coord, focus * 1.2);
  float alpha = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.5);
  if (uLight < 0.5) {
    vec3 light = field.rgb * 0.55 + vec3(0.03) * field.a;
    return vec4(light * alpha, 0.6 * field.a * alpha);
  }
  vec3 ink = visible * 0.8;
  return vec4(ink * alpha, alpha);
}
`;

const HALO = `#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${GLYPHS}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`;

const BLUR = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 sum = texture(uSource, vUv) * 0.2270270270;
  sum += texture(uSource, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, vUv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`;

const COMPOSITE = `#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${GLYPHS}
void main() {
  vec4 base = texture(uField, vUv) * uGradient;
  vec4 glyph = glyphAt(gl_FragCoord.xy);
  vec4 halo = texture(uHalo, vUv) * uGlow;
  vec4 color;
  if (uLight < 0.5) {
    color = base + glyph + halo;
  } else {
    color = glyph + base * (1.0 - glyph.a);
    color += halo * 0.6 * (1.0 - color.a);
  }
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  float body = clamp(color.a, 0.0, 1.0);
  color.rgb += grain * (0.25 + body) * 0.5;
  color.a = clamp(color.a, 0.0, 1.0);
  color.rgb = clamp(color.rgb, 0.0, color.a);
  outColor = color;
}`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const toLinear = value => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);

const toLab = ([r, g, b]) => {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
};

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
};

const link = (gl, fragmentSource) => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (!info) continue;
    const name = info.name.replace(/\[0\]$/, '');
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
};

const createTarget = (gl, count) => {
  const textures = Array.from({ length: count }, () => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  });
  return { textures, framebuffer: gl.createFramebuffer(), width: 0, height: 0 };
};

const sizeTarget = (gl, target, width, height) => {
  if (target.width === width && target.height === height) return;
  target.width = width;
  target.height = height;
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  target.textures.forEach((texture, i) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, texture, 0);
  });
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
};

const buildAtlas = (gl, characters, fontFamily) => {
  const list = [...new Set([...characters].filter(char => char !== '\n' && char !== '\r'))];
  if (!list.length) list.push(' ');
  const font = `300 ${Math.round(ATLAS_CELL_H * FONT_SCALE)}px ${fontFamily}`;
  const columns = Math.min(ATLAS_COLUMNS, list.length);
  const rows = Math.ceil(list.length / columns);
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_CELL_W * columns;
  canvas.height = ATLAS_CELL_H * rows;
  const context = canvas.getContext('2d');
  if (context) {
    context.font = font;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = '#fff';
    list.forEach((char, index) => {
      const column = index % columns;
      const row = Math.floor(index / columns);
      context.fillText(char, column * ATLAS_CELL_W + ATLAS_CELL_W / 2, row * ATLAS_CELL_H + ATLAS_CELL_H / 2 + 3);
    });
  }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return { texture, count: list.length, grid: [columns, rows] };
};

const GradientASCII = ({
  colors = DEFAULT_COLORS,
  shape = 'horizon',
  characters = DEFAULT_CHARACTERS,
  cellSize = 18,
  density = 0.8,
  glyphOpacity = 0.85,
  glow = 0.2,
  depthOfField = 0,
  flicker = 0.2,
  softness = 0.5,
  scale = 1,
  flow = 0.5,
  speed = 1,
  gradientOpacity = 0.9,
  grain = 0.08,
  variation = 0,
  mouseInteraction = true,
  scrambleRadius = 0.1,
  clickEffect = 'wave',
  intro = true,
  lightMode = false,
  fontFamily = DEFAULT_FONT,
  dpr,
  className = '',
  style,
  ...rest
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const palette = (Array.isArray(colors) && colors.length ? colors : DEFAULT_COLORS).slice(0, MAX_COLORS);
  const settings = {
    colors: palette.length > 1 ? palette : [palette[0], palette[0]],
    shape: SHAPES[shape] ?? 0,
    characters: characters || DEFAULT_CHARACTERS,
    cellSize: clamp(cellSize, 6, 64),
    density: clamp(density, 0, 1),
    glyphOpacity: clamp(glyphOpacity, 0, 1),
    glow: clamp(glow, 0, 2),
    depthOfField: clamp(depthOfField, 0, 1),
    flicker: clamp(flicker, 0, 1),
    softness: clamp(softness, 0, 1),
    scale: clamp(scale, 0.4, 2.5),
    flow: clamp(flow, 0, 2),
    speed: Math.max(0, speed),
    gradientOpacity: clamp(gradientOpacity, 0, 1),
    grain: clamp(grain, 0, 0.4),
    variation: Math.max(0, variation),
    mouseInteraction,
    scrambleRadius: clamp(scrambleRadius, 0.02, 0.4),
    clickEffect: CLICK_EFFECTS[clickEffect] ?? 1,
    intro,
    lightMode,
    fontFamily: fontFamily || DEFAULT_FONT,
    dpr
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false
    });
    if (!container || !canvas || !gl) return undefined;

    const field = link(gl, FIELD);
    const halo = link(gl, HALO);
    const blur = link(gl, BLUR);
    const composite = link(gl, COMPOSITE);
    if (!field || !halo || !blur || !composite) return undefined;
    const vao = gl.createVertexArray();
    const fieldTarget = createTarget(gl, 2);
    const haloA = createTarget(gl, 1);
    const haloB = createTarget(gl, 1);

    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const colorCache = new Map();
    const parse = value => {
      const key = String(value);
      const cached = colorCache.get(key);
      if (cached) return cached;
      let rgb = [0, 0, 0];
      if (probe) {
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = '#000000';
        probe.fillStyle = key;
        probe.fillRect(0, 0, 1, 1);
        const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
        rgb = [r / 255, g / 255, b / 255];
      }
      colorCache.set(key, rgb);
      return rgb;
    };

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const view = { width: 1, height: 1, ratio: 1 };
    const ramp = new Float32Array(MAX_COLORS * 3);
    const clickData = new Float32Array(MAX_CLICKS * 4);
    const clicks = [];
    const trailData = new Float32Array(MAX_TRAIL * 4);
    const trail = [];
    const pointer = { x: 0, y: 0, inside: false };
    let atlas = null;
    let atlasKey = '';
    let paletteKey = '';
    let time = 0;
    let glyphTime = 0;
    let introClock = settingsRef.current.intro && !reduce ? 0 : 1;
    let frameSeed = 0;
    let grainClock = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let disposed = false;

    const syncAtlas = () => {
      const s = settingsRef.current;
      const key = `${s.fontFamily}|${s.characters}`;
      if (key === atlasKey && atlas) return;
      atlasKey = key;
      if (atlas) gl.deleteTexture(atlas.texture);
      atlas = buildAtlas(gl, s.characters, s.fontFamily);
      document.fonts?.load?.(`300 64px ${s.fontFamily}`, s.characters).then(
        () => {
          if (disposed || atlasKey !== key) return;
          if (atlas) gl.deleteTexture(atlas.texture);
          atlas = buildAtlas(gl, s.characters, s.fontFamily);
          draw();
        },
        () => {}
      );
    };

    const syncPalette = () => {
      const s = settingsRef.current;
      const key = s.colors.join(',');
      if (key === paletteKey) return;
      paletteKey = key;
      s.colors.forEach((color, i) => ramp.set(toLab(parse(color)), i * 3));
    };

    const bindGlyphs = (program, width, height) => {
      if (!atlas) return;
      const s = settingsRef.current;
      const u = program.uniforms;
      const cellH = s.cellSize * view.ratio;
      const cellW = cellH * (ATLAS_CELL_W / ATLAS_CELL_H);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fieldTarget.textures[0]);
      gl.uniform1i(u.uField, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fieldTarget.textures[1]);
      gl.uniform1i(u.uAux, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, atlas.texture);
      gl.uniform1i(u.uAtlas, 2);
      gl.uniform2f(u.uResolution, width, height);
      gl.uniform2f(u.uCell, cellW, cellH);
      gl.uniform2f(
        u.uOffset,
        (width - Math.ceil(width / cellW) * cellW) / 2,
        (height - Math.ceil(height / cellH) * cellH) / 2
      );
      gl.uniform2f(u.uAtlasGrid, atlas.grid[0], atlas.grid[1]);
      gl.uniform1f(u.uCount, atlas.count);
      gl.uniform1f(u.uDensity, s.density);
      gl.uniform1f(u.uOpacity, s.glyphOpacity);
      gl.uniform1f(u.uFlicker, reduce ? 0 : s.flicker);
      gl.uniform1f(u.uDepth, s.depthOfField);
      gl.uniform1f(u.uGlyphTime, glyphTime);
      gl.uniform1f(u.uSeedValue, s.variation);
      gl.uniform1f(u.uLight, s.lightMode ? 1 : 0);
    };

    const draw = () => {
      const s = settingsRef.current;
      const aspect = view.width / view.height;
      syncAtlas();
      syncPalette();
      gl.bindVertexArray(vao);
      gl.disable(gl.BLEND);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fieldTarget.framebuffer);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
      gl.viewport(0, 0, fieldTarget.width, fieldTarget.height);
      gl.useProgram(field.program);
      const fu = field.uniforms;
      gl.uniform1f(fu.uAspect, aspect);
      gl.uniform1f(fu.uTime, time);
      gl.uniform1i(fu.uShape, s.shape);
      gl.uniform3fv(fu.uRamp, ramp);
      gl.uniform1i(fu.uCount, s.colors.length);
      gl.uniform1f(fu.uScale, s.scale);
      gl.uniform1f(fu.uSoftness, s.softness);
      gl.uniform1f(fu.uFlow, s.flow);
      gl.uniform2f(fu.uSeed, s.variation * 3.17, s.variation * 1.91);
      gl.uniform4fv(fu.uTrail, trailData);
      gl.uniform1f(fu.uRadius, s.scrambleRadius);
      gl.uniform4fv(fu.uClicks, clickData);
      gl.uniform1i(fu.uClickEffect, s.clickEffect);
      gl.uniform1f(fu.uIntro, introClock);
      gl.uniform1f(fu.uFrame, frameSeed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const glowing = s.glow > 0.001;
      if (glowing) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, haloA.framebuffer);
        gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
        gl.viewport(0, 0, haloA.width, haloA.height);
        gl.useProgram(halo.program);
        bindGlyphs(halo, canvas.width, canvas.height);
        gl.uniform1f(halo.uniforms.uDownscale, canvas.width / haloA.width);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.useProgram(blur.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform1i(blur.uniforms.uSource, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, haloB.framebuffer);
        gl.bindTexture(gl.TEXTURE_2D, haloA.textures[0]);
        gl.uniform2f(blur.uniforms.uStep, 1 / haloA.width, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, haloA.framebuffer);
        gl.bindTexture(gl.TEXTURE_2D, haloB.textures[0]);
        gl.uniform2f(blur.uniforms.uStep, 0, 1 / haloA.height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(composite.program);
      bindGlyphs(composite, canvas.width, canvas.height);
      const cu = composite.uniforms;
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, haloA.textures[0]);
      gl.uniform1i(cu.uHalo, 3);
      gl.uniform1f(cu.uGlow, glowing ? s.glow : 0);
      gl.uniform1f(cu.uGradient, s.gradientOpacity);
      gl.uniform1f(cu.uGrain, s.grain);
      gl.uniform1f(cu.uFrame, frameSeed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const s = settingsRef.current;
      view.width = Math.max(1, container.clientWidth);
      view.height = Math.max(1, container.clientHeight);
      view.ratio = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(view.width * view.ratio));
      canvas.height = Math.max(1, Math.round(view.height * view.ratio));
      sizeTarget(
        gl,
        fieldTarget,
        Math.max(1, Math.round(canvas.width / 2)),
        Math.max(1, Math.round(canvas.height / 2))
      );
      const haloWidth = Math.max(1, Math.round(canvas.width / 4));
      const haloHeight = Math.max(1, Math.round(canvas.height / 4));
      sizeTarget(gl, haloA, haloWidth, haloHeight);
      sizeTarget(gl, haloB, haloWidth, haloHeight);
      draw();
      wake();
    };

    const updateInput = dt => {
      trail.forEach(point => {
        point.age += dt;
      });
      while (trail.length && trail[trail.length - 1].age > TRAIL_LIFE) trail.pop();
      for (let i = 0; i < MAX_TRAIL; i++) {
        const point = trail[i];
        if (!point) {
          trailData[i * 4 + 2] = 0;
          continue;
        }
        const k = 1 - point.age / TRAIL_LIFE;
        trailData.set([point.x, point.y, k * k, 0], i * 4);
      }
      clicks.forEach(click => {
        click.age += dt;
      });
      while (clicks.length && clicks[clicks.length - 1].age > CLICK_LIFE) clicks.pop();
      for (let i = 0; i < MAX_CLICKS; i++) {
        const click = clicks[i];
        if (!click) {
          clickData[i * 4 + 3] = 0;
          continue;
        }
        const k = click.age / CLICK_LIFE;
        const envelope = Math.min(1, click.age / 0.08) * (1 - k) * (1 - k);
        clickData.set([click.x, click.y, click.age, envelope], i * 4);
      }
    };

    const frame = now => {
      raf = 0;
      if (disposed || !visible || document.hidden) return;
      const s = settingsRef.current;
      const dt = last ? clamp((now - last) / 1000, 0.001, 0.05) : 1 / 60;
      last = now;
      if (!reduce) {
        time += dt * s.speed * 0.5;
        glyphTime += dt * Math.max(s.speed, 0.15);
      }
      if (introClock < 1) introClock = Math.min(1, introClock + dt / INTRO_SECONDS);
      grainClock += dt;
      if (!reduce && grainClock > 1 / 24) {
        grainClock = 0;
        frameSeed = (frameSeed + 1) % 97;
      }
      updateInput(dt);
      draw();
      const busy = !reduce || introClock < 1 || clicks.length > 0 || trail.length > 0;
      if (busy) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    function wake() {
      if (!raf && !disposed && visible && !document.hidden) raf = requestAnimationFrame(frame);
    }

    const locate = event => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / Math.max(1, rect.width);
      const y = 1 - (event.clientY - rect.top) / Math.max(1, rect.height);
      const aspect = rect.width / Math.max(1, rect.height);
      pointer.inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      pointer.x = (x - 0.5) * aspect;
      pointer.y = y - 0.5;
    };

    const onPointerMove = event => {
      locate(event);
      const s = settingsRef.current;
      if (!pointer.inside || !s.mouseInteraction || reduce) return;
      const head = trail[0];
      const gap = head ? Math.hypot(pointer.x - head.x, pointer.y - head.y) : Infinity;
      if (gap < TRAIL_STEP) return;
      if (head && head.age < 0.1) {
        const steps = Math.min(6, Math.floor(gap / (TRAIL_STEP * 2)));
        for (let i = 1; i <= steps; i++) {
          const k = i / (steps + 1);
          trail.unshift({ x: head.x + (pointer.x - head.x) * k, y: head.y + (pointer.y - head.y) * k, age: 0 });
        }
      }
      trail.unshift({ x: pointer.x, y: pointer.y, age: 0 });
      trail.length = Math.min(trail.length, MAX_TRAIL);
      wake();
    };

    const onPointerDown = event => {
      locate(event);
      const s = settingsRef.current;
      if (!pointer.inside || !s.clickEffect || reduce) return;
      clicks.unshift({ x: pointer.x, y: pointer.y, age: 0 });
      if (clicks.length > MAX_CLICKS) clicks.pop();
      wake();
    };

    const onVisibility = () => {
      last = 0;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    intersection.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    resize();
    wakeRef.current = wake;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibility);
      [fieldTarget, haloA, haloB].forEach(target => {
        target.textures.forEach(texture => gl.deleteTexture(texture));
        gl.deleteFramebuffer(target.framebuffer);
      });
      if (atlas) gl.deleteTexture(atlas.texture);
      gl.deleteVertexArray(vao);
      [field, halo, blur, composite].forEach(item => gl.deleteProgram(item.program));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  useEffect(() => {
    wakeRef.current?.();
  });

  return (
    <div
      ref={containerRef}
      className={`gradient-ascii-container${className ? ` ${className}` : ''}`}
      style={style}
      {...rest}
    >
      <canvas ref={canvasRef} className="gradient-ascii-canvas" aria-hidden="true" />
    </div>
  );
};

export default GradientASCII;

```

### Component CSS
```css
.gradient-ascii-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.gradient-ascii-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.

 ## Integrate the <CrystalizedBall /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: CrystalizedBall
### Variant: JavaScript + CSS
### Dependencies: ogl

---

### Usage Example
```jsx
import CrystalizedBall from './CrystalizedBall';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <CrystalizedBall
    preset="plasma"
    color="#f25b5b"
    size={0.7}
    crackle={0.85}
    fill={0.5}
    interactive
    hoverStrength={0.7}
  />
</div>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| preset | 'plasma' | 'aurora' | 'nebula' | 'ember' | 'frost' | 'solar' | 'eclipse' | 'abyss' | 'plasma' | A complete starting look, color included. Any prop marked from preset overrides the preset value when you pass it. |
| color | string | from preset | The one color of the ball. The white-hot rim, its glow and flares, the dust tones, sparks and haze are all derived from it. |
| theme | 'dark' | 'light' | 'dark' | The background the ball sits on. Dark renders it as emitted light. Light draws it in crisp ink with a white-hot rim core. |
| size | number | 0.7 | Diameter of the ball as a fraction of the smaller side of the container. |
| strands | number | from preset | Number of electric strands braided around the rim, from 1 to 8. |
| crackle | number | from preset | How far the strands bend and jitter. Low values hum quietly, high values crackle. |
| flares | number | from preset | How far the glow licks outward from the rim in slow, travelling flares. |
| glow | number | from preset | Strength of the halo around the rim. |
| sparks | number | from preset | How often small arcs discharge along the inside of the rim. 0 turns them off. |
| particleCount | number | from preset | Number of dust particles in the ball, up to 40000. |
| fill | number | from preset | How full the ball is. Low values pool the dust at the bottom, high values float it up to the top. |
| motion | 'rise' | 'fall' | 'drift' | 'orbit' | from preset | How the dust moves. Rise floats like embers, fall drifts down like snow, drift wanders and orbit loops in small circles. |
| particleShape | 'square' | 'round' | from preset | Crisp square pixels or soft round dots. |
| depth | number | from preset | Strength of the depth cues. Dust at the back of the ball gets smaller and dimmer. |
| sway | number | from preset | How much the dust turns back and forth inside the glass, showing its depth. |
| twinkle | number | from preset | How much the dust sparkles on and off. |
| haze | number | from preset | Strength of the glow that pools under the dust and along the inside of the glass. |
| speed | number | 1 | Animation speed of the rim, flares and sparks. |
| dustSpeed | number | from preset | Animation speed of the dust. |
| interactive | boolean | true | Lets the cursor touch the ball. The rim heats up and flares toward it, the dust swirls in its wake and turns toward it, and a click shakes the ball. |
| hoverStrength | number | 0.7 | How strongly the ball reacts to the cursor, from 0 to 1. |
| intro | boolean | true | On mount the rim powers up and the dust lights up from the bottom of the ball. |
| paused | boolean | false | Freezes the animation. The dust can still be stirred. |
| className | string | '' | Extra class names for the root element. |
| style | CSSProperties | - | Inline styles for the root element. |

### Full Component Source
```jsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Geometry, RenderTarget, Texture } from 'ogl';

import './CrystalizedBall.css';

const BALL_PRESETS = {
  plasma: {
    color: '#F25BD0',
    strands: 6,
    crackle: 0.85,
    flares: 0.65,
    glow: 0.9,
    sparks: 0.6,
    particleCount: 15000,
    fill: 0.5,
    motion: 'rise',
    particleShape: 'square',
    depth: 0.6,
    sway: 0.5,
    twinkle: 0.5,
    haze: 0.7,
    dustSpeed: 1
  },
  aurora: {
    color: '#5CFFC8',
    strands: 5,
    crackle: 0.6,
    flares: 0.5,
    glow: 0.8,
    sparks: 0.45,
    particleCount: 15000,
    fill: 0.5,
    motion: 'rise',
    particleShape: 'square',
    depth: 0.6,
    sway: 0.5,
    twinkle: 0.5,
    haze: 0.7,
    dustSpeed: 1
  },
  nebula: {
    color: '#9478FF',
    strands: 6,
    crackle: 1,
    flares: 0.5,
    glow: 0.9,
    sparks: 0.6,
    particleCount: 18000,
    fill: 0.45,
    motion: 'rise',
    particleShape: 'square',
    depth: 0.5,
    sway: 0.4,
    twinkle: 0.6,
    haze: 0.8,
    dustSpeed: 1.2
  },
  ember: {
    color: '#FF8A2A',
    strands: 5,
    crackle: 0.9,
    flares: 0.8,
    glow: 1,
    sparks: 0.8,
    particleCount: 12000,
    fill: 0.35,
    motion: 'rise',
    particleShape: 'round',
    depth: 0.7,
    sway: 0.3,
    twinkle: 0.7,
    haze: 0.9,
    dustSpeed: 1.6
  },
  frost: {
    color: '#BFE6FF',
    strands: 3,
    crackle: 0.3,
    flares: 0.3,
    glow: 0.6,
    sparks: 0.2,
    particleCount: 16000,
    fill: 0.6,
    motion: 'fall',
    particleShape: 'round',
    depth: 0.8,
    sway: 0.4,
    twinkle: 0.4,
    haze: 0.5,
    dustSpeed: 0.7
  },
  solar: {
    color: '#FFD36E',
    strands: 6,
    crackle: 0.7,
    flares: 1,
    glow: 1.1,
    sparks: 0.5,
    particleCount: 15000,
    fill: 0.55,
    motion: 'orbit',
    particleShape: 'square',
    depth: 0.6,
    sway: 0.7,
    twinkle: 0.5,
    haze: 0.8,
    dustSpeed: 1
  },
  eclipse: {
    color: '#FFFFFF',
    strands: 4,
    crackle: 0.5,
    flares: 0.4,
    glow: 0.7,
    sparks: 0.35,
    particleCount: 14000,
    fill: 0.5,
    motion: 'drift',
    particleShape: 'square',
    depth: 0.7,
    sway: 0.5,
    twinkle: 0.5,
    haze: 0.5,
    dustSpeed: 0.8
  },
  abyss: {
    color: '#3F7BFF',
    strands: 5,
    crackle: 0.55,
    flares: 0.6,
    glow: 0.9,
    sparks: 0.4,
    particleCount: 20000,
    fill: 0.8,
    motion: 'orbit',
    particleShape: 'round',
    depth: 0.8,
    sway: 0.8,
    twinkle: 0.5,
    haze: 0.6,
    dustSpeed: 0.9
  }
};

const MOTIONS = { rise: 0, fall: 1, drift: 2, orbit: 3 };
const SHAPES = { square: 0, round: 1 };
const MAX_STRANDS = 8;
const MAX_ARCS = 4;
const MAX_PARTICLES = 40000;
const STATE_WIDTH = 256;
const PIXEL_BUDGET = 4.5e6;
const INTRO_SECONDS = 2.2;
const SETTLE_SECONDS = 7;
const WHITE = [1, 1, 1];
const BLACK = [0, 0, 0];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const smooth = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOut = t => 1 - Math.pow(1 - t, 3);
const mixColor = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const wrapAngle = a => a - Math.PI * 2 * Math.floor((a + Math.PI) / (Math.PI * 2));

const parseColor = (value, fallback) => {
  try {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return fallback;
    ctx.fillStyle = '#000000';
    ctx.fillStyle = value;
    const resolved = ctx.fillStyle;
    if (resolved.startsWith('#')) {
      const n = parseInt(resolved.slice(1), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }
    const parts = resolved.match(/[\d.]+/g);
    if (!parts || parts.length < 3) return fallback;
    return [Number(parts[0]) / 255, Number(parts[1]) / 255, Number(parts[2]) / 255];
  } catch {
    return fallback;
  }
};

const toLinear = c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const toGamma = c => (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

const toOklab = rgb => {
  const [r, g, b] = rgb.map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
};

const fromOklab = ([L, a, b]) => {
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
  ].map(v => clamp(toGamma(clamp(v, 0, 1)), 0, 1));
};

const blend = (a, b, t) => fromOklab(mixColor(toOklab(a), toOklab(b), t));

const shift = (rgb, hue, lightness, chroma) => {
  const [L, a, b] = toOklab(rgb);
  const c = Math.hypot(a, b) * chroma;
  const h = Math.atan2(b, a) + (hue * Math.PI) / 180;
  return fromOklab([clamp(L + lightness, 0, 1), c * Math.cos(h), c * Math.sin(h)]);
};

const withLightness = (rgb, hue, lightness, chroma) => {
  const [, a, b] = toOklab(rgb);
  const c = Math.max(Math.hypot(a, b) * chroma, 0.02);
  const h = Math.atan2(b, a) + (hue * Math.PI) / 180;
  return fromOklab([clamp(lightness, 0, 1), c * Math.cos(h), c * Math.sin(h)]);
};

const buildPalette = (color, light) => {
  if (light) {
    const ink = withLightness(color, 0, Math.min(toOklab(color)[0], 0.62), 1.15);
    return {
      rim: ink,
      rimHot: ink,
      rimMid: ink,
      rimDeep: withLightness(color, 0, 0.72, 0.8),
      spark: withLightness(color, 0, 0.6, 1.2),
      sparkGlow: withLightness(color, 0, 0.78, 0.8),
      haze: withLightness(color, 0, 0.8, 0.6),
      edge: withLightness(color, 0, 0.72, 0.8),
      tones: [
        withLightness(color, 0, 0.56, 1.1),
        withLightness(color, 16, 0.6, 1.05),
        withLightness(color, -16, 0.5, 1.1),
        withLightness(color, 0, 0.66, 0.9),
        withLightness(color, 0, 0.74, 0.7)
      ]
    };
  }
  return {
    rim: color,
    rimHot: mixColor(color, WHITE, 0.72),
    rimMid: mixColor(color, BLACK, 0.15),
    rimDeep: mixColor(color, BLACK, 0.45),
    spark: mixColor(color, WHITE, 0.45),
    sparkGlow: shift(color, 0, -0.15, 1),
    haze: mixColor(color, BLACK, 0.6),
    edge: shift(color, 0, -0.3, 0.9),
    tones: [
      shift(color, 0, -0.06, 1),
      shift(color, 16, -0.02, 1),
      shift(color, -16, -0.12, 1.05),
      shift(blend(color, WHITE, 0.25), 0, 0.04, 1),
      blend(color, WHITE, 0.7)
    ]
  };
};

const seeded = start => {
  let state = start >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const buildStrands = () => {
  const random = seeded(99);
  const bands = [
    [6, 12, 0.6, 1.6],
    [18, 34, 1.5, 3.5],
    [40, 70, 3, 7],
    [80, 130, 6, 12]
  ];
  const data = { harmonics: [], rates: [], phases: [], flareHarmonics: [], flareRates: [], flarePhases: [] };
  for (let s = 0; s < MAX_STRANDS; s++) {
    bands.forEach(([low, high, slow, fast]) => {
      data.harmonics.push(Math.round(low + random() * (high - low)));
      data.rates.push((slow + random() * (fast - slow)) * (random() < 0.5 ? -1 : 1));
      data.phases.push(random() * Math.PI * 2);
    });
    for (let j = 0; j < 3; j++) {
      data.flareHarmonics.push(4 + Math.floor(random() * 6));
      data.flareRates.push((0.4 + random() * 0.8) * (random() < 0.5 ? -1 : 1));
      data.flarePhases.push(random() * Math.PI * 2);
    }
    const lead = s === 0;
    data.flareHarmonics.push(lead ? 0.75 : 0.95 + random() * 0.3);
    data.flareRates.push(lead ? 1.15 : 0.8 + random() * 0.2);
    data.flarePhases.push(lead ? 1 : 0.7 + random() * 0.25);
  }
  return data;
};

const buildDust = count => {
  const random = seeded(1337);
  const rows = Math.max(1, Math.ceil(count / STATE_WIDTH));
  const home = new Float32Array(STATE_WIDTH * rows * 4);
  const seed = new Float32Array(STATE_WIDTH * rows * 4);
  let k = 0;
  let guard = 0;
  while (k < count && guard < count * 80) {
    guard++;
    let x;
    let y;
    let tone;
    if (random() < 0.28) {
      const angle = random() * Math.PI * 2;
      const radius = 0.87 + Math.sqrt(random()) * 0.105;
      x = Math.cos(angle) * radius;
      y = Math.sin(angle) * radius;
      if (random() > smooth(-0.6, 0.3, -y)) continue;
      const q = random();
      tone = q < 0.5 ? 3 : q < 0.8 ? 2 : 1;
    } else {
      x = random() * 2 - 1;
      y = random() * 2 - 1;
      const radius = Math.hypot(x, y);
      if (radius > 0.975) continue;
      const bowl = Math.pow(smooth(-0.25, 0.85, -y), 1.3);
      const band = smooth(0.66, 0.96, radius) * smooth(-0.7, 0.3, -y);
      const weight = Math.max(bowl, band * 0.9);
      if (random() > 0.012 + 0.988 * weight) continue;
      if (weight < 0.12) tone = 4;
      else {
        const q = random();
        tone = q < 0.32 ? 0 : q < 0.52 ? 1 : q < 0.8 ? 2 : 3;
      }
    }
    const chord = Math.sqrt(Math.max(0, 0.95 - x * x - y * y));
    home[k * 4] = x;
    home[k * 4 + 1] = y;
    home[k * 4 + 2] = (random() * 2 - 1) * chord;
    home[k * 4 + 3] = tone;
    seed[k * 4] = tone === 4 ? 1.8 : random() < 0.22 ? 2.1 : 1.3;
    seed[k * 4 + 1] = random();
    seed[k * 4 + 2] = 2.5 + random() * 3.5;
    seed[k * 4 + 3] = 0.16 + random() * 0.26;
    k++;
  }
  return { home, seed, count: k, rows };
};

const passVertex = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const hashChunk = `
uint scramble(uint v) {
  v = v * 747796405u + 2891336453u;
  uint w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (w >> 22u) ^ w;
}

float random(uint v) {
  return float(scramble(v)) * (1.0 / 4294967295.0);
}
`;

const dustChunk = `
uniform float uDustTime;
uniform vec2 uTurn;
uniform float uMotion;
uniform float uFill;

vec3 settle(vec3 p, out float spread) {
  float bend = exp2((0.5 - uFill) * 1.8);
  float h = clamp((p.y + 1.0) * 0.5, 0.0, 1.0);
  float y = 2.0 * pow(h, bend) - 1.0;
  float from = sqrt(max(1.0 - p.y * p.y, 1e-4));
  float to = sqrt(max(1.0 - y * y, 0.0));
  spread = clamp(bend * pow(max(h, 1e-3), bend - 1.0) * to / from, 0.25, 1.0);
  return vec3(p.xz * (to / from), y).xzy;
}

vec3 drift(vec4 home, vec4 seed, uint id, out float life, out float spread) {
  vec3 p = settle(home.xyz, spread);
  float t = uDustTime;
  float u = fract(t / seed.z + seed.y);
  life = sin(3.14159265 * u);
  float travel = seed.w;
  if (uMotion < 0.5) {
    p.y += travel * (u - 0.5);
  } else if (uMotion < 1.5) {
    p.y -= travel * (u - 0.5);
  } else if (uMotion < 2.5) {
    p += 0.045 * vec3(
      sin(t * 0.37 + seed.y * 17.0) + 0.5 * sin(t * 0.83 + seed.z * 5.0),
      sin(t * 0.29 + seed.z * 11.0) + 0.5 * sin(t * 0.61 + seed.w * 7.0),
      sin(t * 0.33 + seed.w * 23.0)
    );
  } else {
    float loop = t * (0.6 + 0.9 * random(id * 7u + 3u)) * (random(id * 7u + 10u) < 0.5 ? -1.0 : 1.0) + seed.y * 6.2831853;
    p.xy += (0.025 + 0.05 * random(id * 7u + 16u)) * vec2(cos(loop), sin(loop));
  }
  float wobble = 0.002 + 0.006 * random(id * 7u + 1u);
  float w1 = 0.8 + 2.4 * random(id * 7u + 2u);
  float w2 = 0.8 + 2.4 * random(id * 7u + 4u);
  p += wobble * vec3(sin(t * w1 + seed.y * 40.0), cos(t * w2 + seed.z * 30.0), sin(t * (w1 + w2) * 0.5 + seed.w * 20.0));
  float cy = cos(uTurn.x);
  float sy = sin(uTurn.x);
  p.xz = mat2(cy, -sy, sy, cy) * p.xz;
  float cx = cos(uTurn.y);
  float sx = sin(uTurn.y);
  p.yz = mat2(cx, -sx, sx, cx) * p.yz;
  return p;
}
`;

const fieldFragment = `#version 300 es
precision highp float;

uniform vec2 uCenter;
uniform float uRadius;
uniform float uDpr;
uniform float uLine;
uniform float uTime;
uniform float uFrame;
uniform float uBins;
uniform float uStrands;
uniform float uCrackle;
uniform float uFlares;
uniform float uGlow;
uniform float uHaze;
uniform float uFill;
uniform float uPresence;
uniform float uUnfold;
uniform float uBloom;
uniform float uInside;
uniform float uEncode;
uniform vec3 uRim;
uniform vec3 uRimHot;
uniform vec3 uRimMid;
uniform vec3 uRimDeep;
uniform vec3 uSpark;
uniform vec3 uSparkGlow;
uniform vec3 uHazeColor;
uniform vec3 uEdgeColor;
uniform vec4 uHeat;
uniform vec4 uHarmonics[8];
uniform vec4 uRates[8];
uniform vec4 uPhases[8];
uniform vec4 uFlareHarmonics[8];
uniform vec4 uFlareRates[8];
uniform vec4 uFlarePhases[8];
uniform vec4 uArcs[4];

out vec4 fragColor;
${hashChunk}
const float PI = 3.14159265;
const float TAU = 6.28318531;
const vec4 AMPS = vec4(0.35, 0.3, 0.22, 0.13);

float bell(float d, float w) {
  float x = d / w;
  return exp(-x * x);
}

float segment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

float pool(vec2 q) {
  float t = length(q - vec2(0.0, mix(-1.0, -0.66, uFill))) / mix(0.8, 1.35, uFill);
  return t < 0.6 ? mix(0.5, 0.22, t / 0.6) : mix(0.22, 0.0, clamp((t - 0.6) / 0.4, 0.0, 1.0));
}

void main() {
  vec2 p = gl_FragCoord.xy / uDpr - uCenter;
  float r = length(p);
  float R = uRadius;
  float theta = atan(p.y, p.x);
  float lift = p.y / max(r, 1e-3);
  float topDim = 1.0 - 0.35 * pow(max(lift, 0.0), 1.5);
  vec3 col = vec3(0.0);
  float hot = 0.0;
  uint frame = uint(uFrame);

  if (r < R) {
    vec2 q = p / R;
    float chord = sqrt(max(1.0 - dot(q, q), 0.0));
    float haze = pool(q) * (0.55 + 0.45 * chord);
    col += uHazeColor * haze * uHaze * uInside;
    float e = length(q - vec2(0.0, 0.2)) / 1.2;
    float edge = 0.5 * pow(smoothstep(0.62, 1.0, e), 1.4);
    col += uEdgeColor * edge * uInside * (0.5 + 0.5 * uHaze);
  }

  float dr = r - R;
  float halo = 1.0 - smoothstep(R * 0.05, R * 0.105, abs(dr - R * 0.0213));
  col += uRimDeep * 0.18 * halo * topDim * uGlow * uBloom;
  col += uRim * 0.12 * bell(dr + R * 0.0383, R * 0.032) * uGlow * uBloom;
  col += uRim * 0.32 * bell(dr, max(R * 0.0117, uLine)) * uPresence * uUnfold;

  float delta = mod(theta - uHeat.x + PI, TAU) - PI;
  float heat = uHeat.z * uHeat.y * exp(-delta * delta / 0.3);
  float crackle = uCrackle + heat * 0.9;
  float amp = R * 0.016 * (0.3 + 1.4 * crackle) * uUnfold;
  float jitterAmp = R * 0.0048 * (0.3 + 1.4 * uCrackle) * uUnfold * (1.0 + heat * 0.3);
  float flareAmp = R * 0.064 * (0.4 + 1.2 * crackle) * uFlares * 1.6 * uUnfold;

  if (abs(dr) < amp * 2.0 + flareAmp + R * 0.3) {
    float step = TAU / uBins;
    float binPos = (theta + PI) / step;
    float bin0 = floor(binPos);
    float binF = binPos - bin0;
    float th0 = bin0 * step - PI;
    float th1 = th0 + step;
    uint b0 = uint(mod(bin0, uBins));
    uint b1 = uint(mod(bin0 + 1.0, uBins));
    float gain = min(1.0, 2.4 / max(uStrands, 1.0));
    for (int k = 0; k < 8; k++) {
      if (float(k) >= uStrands) break;
      vec4 m = uHarmonics[k];
      vec4 lead = uRates[k] * uTime + uPhases[k];
      float wave0 = dot(AMPS, sin(m * th0 + lead));
      float wave1 = dot(AMPS, sin(m * th1 + lead));
      uint salt = uint(k) * 1013u + frame * 7919u;
      vec4 shape = uFlareHarmonics[k];
      vec4 look = uFlareRates[k];
      vec4 tone = uFlarePhases[k];
      float a = amp * shape.w;
      float off0 = a * wave0 + jitterAmp * (random(b0 + salt) - 0.5);
      float off1 = a * wave1 + jitterAmp * (random(b1 + salt) - 0.5);
      float rc = R + mix(off0, off1, binF);
      float grade = (off1 - off0) / (step * max(r, 1.0));
      float d = abs(r - rc) * inversesqrt(1.0 + grade * grade);
      float swell = 0.8 + 0.4 * (0.5 + 0.5 * sin(3.0 * theta + uTime * 0.7 + tone.x * 1.7));
      float width = uLine * look.w * swell * (1.0 + heat * 0.25);
      float core = exp(-d * d / (width * width));
      float sheath = exp(-d * d / (width * width * 3.0));
      float bright = tone.w * (1.0 + heat * 0.45) * uPresence;
      col += (uRimHot * core * 0.8 + uRim * sheath * 0.32) * bright;
      hot += core * bright;
      vec3 fargs = shape.xyz * theta + look.xyz * uTime + tone.xyz;
      float flare = max(0.0, (sin(fargs.x) + sin(fargs.y) + sin(fargs.z)) / 3.0);
      flare = (flare * flare + heat * 0.35) * flareAmp;
      float dw = abs(r - rc - flare);
      float dm = abs(r - rc - flare * 0.6);
      float dn = abs(r - rc - flare * 0.25);
      vec3 glow = uRimDeep * (0.07 * bell(dw, R * 0.09) + 0.16 * bell(dw, R * 0.05));
      glow += uRimMid * 0.28 * bell(dm, R * 0.027) + uRim * 0.38 * bell(dn, R * 0.013);
      col += glow * gain * topDim * uGlow * uBloom * (1.0 + heat * 1.4);
    }
  }

  for (int i = 0; i < 4; i++) {
    vec4 arc = uArcs[i];
    if (arc.w <= 0.002) continue;
    float mid = arc.x + arc.y * 0.5;
    vec2 center = R * 0.93 * vec2(cos(mid), sin(mid));
    if (distance(p, center) > R * (abs(arc.y) * 0.6 + 0.1) + 12.0) continue;
    float ar = R * 0.955;
    vec2 a0 = ar * vec2(cos(arc.x), sin(arc.x));
    vec2 a2 = ar * vec2(cos(arc.x + arc.y), sin(arc.x + arc.y));
    vec2 a1 = R * (0.955 - arc.z) * vec2(cos(mid), sin(mid));
    float dmin = 1e5;
    float along = 0.0;
    vec2 prev = a0;
    for (int s = 1; s <= 10; s++) {
      float u = float(s) / 10.0;
      vec2 b = mix(mix(a0, a1, u), mix(a1, a2, u), u);
      vec2 pa = p - prev;
      vec2 ba = b - prev;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
      float dist = length(pa - ba * h);
      if (dist < dmin) {
        dmin = dist;
        along = (float(s) - 1.0 + h) / 10.0;
      }
      prev = b;
    }
    float taper = sqrt(max(sin(PI * along), 0.0));
    float arcWidth = uLine * (0.55 + 0.6 * taper);
    float arcCore = exp(-dmin * dmin / (arcWidth * arcWidth));
    float arcGlow = exp(-dmin * dmin / (arcWidth * arcWidth * 12.0));
    col += (uSpark * 0.95 * arcCore + uSparkGlow * 0.4 * arcGlow) * arc.w * taper;
    hot += arcCore * arc.w * taper * 0.6;
  }

  fragColor = vec4(col, hot) * uEncode;
}
`;

const dustVertex = `#version 300 es
precision highp float;

in float aIndex;

uniform sampler2D tHome;
uniform sampler2D tSeed;
uniform sampler2D tOffset;
uniform float uStirred;
uniform vec2 uCenter;
uniform vec2 uViewport;
uniform float uRadius;
uniform float uDpr;
uniform float uDepth;
uniform float uTwinkle;
uniform float uPointScale;
uniform float uReveal;
uniform float uEncode;
uniform vec3 uTones[5];
uniform vec3 uRimTone;

out vec3 vColor;
out float vSize;
${hashChunk}
${dustChunk}
void main() {
  ivec2 cell = ivec2(int(mod(aIndex, ${STATE_WIDTH}.0)), int(floor(aIndex / ${STATE_WIDTH}.0)));
  uint id = uint(aIndex);
  vec4 home = texelFetch(tHome, cell, 0);
  vec4 seed = texelFetch(tSeed, cell, 0);
  float life;
  float spread;
  vec3 p = drift(home, seed, id, life, spread);
  if (uStirred > 0.5) p += texelFetch(tOffset, cell, 0).xyz;
  float len = length(p);
  float inside = 1.0 - smoothstep(0.955, 0.985, length(p.xy));
  if (len > 0.975) p *= 0.975 / len;

  float front = p.z * 0.5 + 0.5;
  float depthSize = mix(1.0, 0.7 + 0.6 * front, uDepth);
  float depthLight = mix(1.0, 0.35 + 0.8 * front, uDepth);
  float blink = sin(uDustTime * (2.0 + 6.0 * random(id * 7u + 5u)) + random(id * 7u + 6u) * 6.2831853);
  float twinkle = mix(1.0, smoothstep(-0.9, -0.6, blink), uTwinkle);
  float fade = smoothstep(0.04, 0.12, life);
  float order = (home.y + 1.0) * 0.5 * 0.55 + random(id * 7u + 8u) * 0.25;
  float reveal = smoothstep(order, order + 0.2, uReveal * 1.0);
  float alpha = random(id * 7u + 9u) < 0.5 || home.w > 3.5 ? 1.0 : 0.6;

  float size = seed.x * uPointScale * (0.35 + 0.95 * life) * depthSize * mix(0.5, 1.0, reveal);
  vec2 screen = uCenter + p.xy * uRadius;
  gl_Position = vec4(screen / uViewport * 2.0 - 1.0, 0.0, 1.0);
  float px = size * uDpr;
  gl_PointSize = px + 2.0;
  vSize = px;

  int tone = int(home.w + 0.5);
  float rimLit = smoothstep(0.8, 0.97, length(p.xy));
  vec3 color = uTones[tone] + uRimTone * rimLit * rimLit * 0.12;
  vColor = color * alpha * fade * twinkle * depthLight * reveal * inside * sqrt(spread) * uEncode;
}
`;

const dustFragment = `#version 300 es
precision highp float;

uniform float uShape;

in vec3 vColor;
in float vSize;

out vec4 fragColor;

void main() {
  vec2 q = (gl_PointCoord - 0.5) * (vSize + 2.0);
  float half_ = max(vSize * 0.5, 0.5);
  float cover;
  if (uShape < 0.5) {
    vec2 c = clamp(half_ - abs(q) + 0.5, 0.0, 1.0);
    cover = c.x * c.y;
  } else {
    cover = clamp(half_ - length(q) + 0.5, 0.0, 1.0);
  }
  if (cover <= 0.0) discard;
  fragColor = vec4(vColor * cover, 0.0);
}
`;

const stirFragment = `#version 300 es
precision highp float;

uniform sampler2D tHome;
uniform sampler2D tSeed;
uniform sampler2D tOffset;
uniform sampler2D tVelocity;
uniform float uDt;
uniform float uReset;
uniform vec4 uBrush;
uniform float uBrushPower;
uniform vec4 uKick;

layout(location = 0) out vec4 outOffset;
layout(location = 1) out vec4 outVelocity;
${hashChunk}
${dustChunk}
vec3 swirl(vec3 p) {
  float t = uDustTime * 0.15;
  vec3 a = vec3(1.7, 1.9, 1.5) * p.yzx + vec3(t, 1.2, 2.1);
  vec3 b = vec3(2.3, 2.1, 2.7) * p.zxy + vec3(0.4, t * 1.3, 0.9);
  vec3 ca = cos(a) * vec3(1.7, 1.9, 1.5);
  vec3 cb = cos(b) * vec3(2.3, 2.1, 2.7);
  return vec3(ca.z - cb.x, cb.y - ca.x, ca.y - cb.z);
}

void main() {
  ivec2 cell = ivec2(gl_FragCoord.xy);
  if (uReset > 0.5) {
    outOffset = vec4(0.0);
    outVelocity = vec4(0.0);
    return;
  }
  uint id = uint(cell.y * ${STATE_WIDTH} + cell.x);
  vec4 home = texelFetch(tHome, cell, 0);
  vec4 seed = texelFetch(tSeed, cell, 0);
  vec3 o = texelFetch(tOffset, cell, 0).xyz;
  vec3 v = texelFetch(tVelocity, cell, 0).xyz;
  float life;
  float spread;
  vec3 base = drift(home, seed, id, life, spread);
  vec3 p = base + o;

  float k = mix(0.8, 2.2, random(id * 7u + 11u));
  vec3 acc = -k * o - 1.5 * sqrt(k) * v;

  vec2 gap = p.xy - uBrush.xy;
  float touch = exp(-dot(gap, gap) / 0.07) * uBrushPower;
  acc += (vec3(uBrush.zw, 0.0) - v) * touch * 14.0;
  float pace = length(v);
  if (pace > 1e-4) {
    vec3 heading = v / pace;
    vec3 curl = swirl(p * 1.6);
    acc += (curl - heading * dot(curl, heading)) * min(pace, 2.0) * 1.8;
  }

  if (uKick.z > 0.0) {
    vec3 jolt = vec3(random(id * 7u + 12u), random(id * 7u + 13u), random(id * 7u + 14u)) - 0.5;
    float near = exp(-dot(p.xy - uKick.xy, p.xy - uKick.xy) / 0.4);
    vec3 spinKick = vec3(-p.z, 0.0, p.x) * 0.9;
    vec3 lift = vec3(0.0, 0.5 + 0.8 * random(id * 7u + 15u), 0.0) * (0.3 + 0.7 * smoothstep(0.2, -0.8, p.y));
    v += (jolt * 0.8 + spinKick + lift) * uKick.z * (0.4 + 0.45 * near);
  }

  v += acc * uDt;
  o += v * uDt;
  vec3 q = base + o;
  float len = length(q);
  if (len > 0.97) {
    vec3 n = q / len;
    o -= n * (len - 0.97);
    v -= n * max(dot(v, n), 0.0) * 1.5;
  }
  outOffset = vec4(o, 1.0);
  outVelocity = vec4(v, 1.0);
}
`;

const compositeFragment = `#version 300 es
precision highp float;

uniform sampler2D tScene;
uniform float uLight;
uniform float uDecode;

in vec2 vUv;
out vec4 fragColor;

vec3 soften(vec3 x) {
  vec3 over = max(x - 0.6, 0.0);
  return min(x, 0.6) + 0.4 * (1.0 - exp(-over / 0.4));
}

void main() {
  vec4 scene = texture(tScene, vUv) * uDecode;
  vec3 light = max(scene.rgb, 0.0);
  float peak = max(light.r, max(light.g, light.b));
  if (uLight > 0.5) {
    vec3 hue = light / max(peak, 1e-4);
    float cover = 1.0 - exp(-peak * 2.4);
    vec3 ink = hue * mix(0.92, 0.72, cover);
    float core = clamp(scene.a * 0.7, 0.0, 1.0) * cover;
    vec3 tint = mix(vec3(1.0), hue, 0.22);
    fragColor = vec4(tint * core + ink * cover * (1.0 - core), core + cover * (1.0 - core));
    return;
  }
  light += vec3(max(peak - 1.8, 0.0) * 0.25);
  vec3 shown = soften(light);
  fragColor = vec4(shown, max(shown.r, max(shown.g, shown.b)));
}
`;

const CrystalizedBall = ({
  preset = 'plasma',
  color,
  theme = 'dark',
  size = 0.7,
  strands,
  crackle,
  flares,
  glow,
  sparks,
  particleCount,
  fill,
  motion,
  particleShape,
  depth,
  sway,
  twinkle,
  haze,
  speed = 1,
  dustSpeed,
  interactive = true,
  hoverStrength = 0.7,
  intro = true,
  paused = false,
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const settingsRef = useRef(null);
  const wakeRef = useRef(null);

  const base = BALL_PRESETS[preset] || BALL_PRESETS.plasma;
  const pick = (value, key) => (value === undefined || value === null ? base[key] : value);
  const tint = pick(color, 'color');

  const colors = useMemo(() => {
    const light = theme === 'light';
    return { light, palette: buildPalette(parseColor(tint, [0.95, 0.36, 0.82]), light) };
  }, [tint, theme]);

  useEffect(() => {
    settingsRef.current = {
      ...colors,
      size,
      strands: pick(strands, 'strands'),
      crackle: pick(crackle, 'crackle'),
      flares: pick(flares, 'flares'),
      glow: pick(glow, 'glow'),
      sparks: pick(sparks, 'sparks'),
      particleCount: pick(particleCount, 'particleCount'),
      fill: pick(fill, 'fill'),
      motion: pick(motion, 'motion'),
      particleShape: pick(particleShape, 'particleShape'),
      depth: pick(depth, 'depth'),
      sway: pick(sway, 'sway'),
      twinkle: pick(twinkle, 'twinkle'),
      haze: pick(haze, 'haze'),
      dustSpeed: pick(dustSpeed, 'dustSpeed'),
      speed,
      interactive,
      hoverStrength,
      intro,
      paused
    };
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
    const gl = renderer.gl;
    if (!renderer.isWebgl2) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return undefined;
    }
    const canvas = gl.canvas;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const fullFloat = !!gl.getExtension('EXT_color_buffer_float');
    const halfFloat = fullFloat || !!gl.getExtension('EXT_color_buffer_half_float');
    const encode = halfFloat ? 1 : 0.25;
    const geometry = new Triangle(gl);
    const blank = new Texture(gl);
    const strandData = buildStrands();

    const sceneTarget = new RenderTarget(gl, {
      width: 1,
      height: 1,
      depth: false,
      type: halfFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
      format: gl.RGBA,
      internalFormat: halfFloat ? gl.RGBA16F : gl.RGBA,
      minFilter: gl.NEAREST,
      magFilter: gl.NEAREST
    });

    const arcData = new Array(MAX_ARCS * 4).fill(0);
    const fieldUniforms = {
      uCenter: { value: [0, 0] },
      uRadius: { value: 1 },
      uDpr: { value: 1 },
      uLine: { value: 0.6 },
      uTime: { value: 0 },
      uFrame: { value: 0 },
      uBins: { value: 420 },
      uStrands: { value: 5 },
      uCrackle: { value: 0.6 },
      uFlares: { value: 0.5 },
      uGlow: { value: 0.8 },
      uHaze: { value: 0.7 },
      uFill: { value: 0.5 },
      uPresence: { value: 0 },
      uUnfold: { value: 0 },
      uBloom: { value: 0 },
      uInside: { value: 0 },
      uEncode: { value: encode },
      uRim: { value: [1, 1, 1] },
      uRimHot: { value: [1, 1, 1] },
      uRimMid: { value: [1, 1, 1] },
      uRimDeep: { value: [1, 1, 1] },
      uSpark: { value: [1, 1, 1] },
      uSparkGlow: { value: [1, 1, 1] },
      uHazeColor: { value: [0, 0, 0] },
      uEdgeColor: { value: [0, 0, 0] },
      uHeat: { value: [0, 0, 0, 0] },
      uHarmonics: { value: strandData.harmonics },
      uRates: { value: strandData.rates },
      uPhases: { value: strandData.phases },
      uFlareHarmonics: { value: strandData.flareHarmonics },
      uFlareRates: { value: strandData.flareRates },
      uFlarePhases: { value: strandData.flarePhases },
      uArcs: { value: arcData }
    };

    const dustShared = {
      uDustTime: { value: 0 },
      uTurn: { value: [0, 0] },
      uMotion: { value: 0 },
      uFill: fieldUniforms.uFill,
      tHome: { value: blank },
      tSeed: { value: blank }
    };

    const dustUniforms = {
      ...dustShared,
      tOffset: { value: blank },
      uStirred: { value: 0 },
      uCenter: fieldUniforms.uCenter,
      uViewport: { value: [1, 1] },
      uRadius: fieldUniforms.uRadius,
      uDpr: fieldUniforms.uDpr,
      uDepth: { value: 0.6 },
      uTwinkle: { value: 0.5 },
      uPointScale: { value: 1 },
      uReveal: { value: 0 },
      uEncode: { value: encode },
      uTones: { value: new Array(15).fill(1) },
      uRimTone: { value: [1, 1, 1] },
      uShape: { value: 0 }
    };

    const stirUniforms = {
      ...dustShared,
      tOffset: { value: blank },
      tVelocity: { value: blank },
      uDt: { value: 0.016 },
      uReset: { value: 1 },
      uBrush: { value: [0, 0, 0, 0] },
      uBrushPower: { value: 0 },
      uKick: { value: [0, 0, 0, 0] }
    };

    const compositeUniforms = {
      tScene: { value: sceneTarget.texture },
      uLight: { value: 0 },
      uDecode: { value: 1 / encode }
    };

    const additive = program => {
      program.setBlendFunc(gl.ONE, gl.ONE);
      return program;
    };

    const fieldMesh = new Mesh(gl, {
      geometry,
      program: additive(
        new Program(gl, {
          vertex: passVertex,
          fragment: fieldFragment,
          uniforms: fieldUniforms,
          transparent: true,
          depthTest: false,
          depthWrite: false
        })
      )
    });
    const dustProgram = additive(
      new Program(gl, {
        vertex: dustVertex,
        fragment: dustFragment,
        uniforms: dustUniforms,
        transparent: true,
        depthTest: false,
        depthWrite: false
      })
    );
    const stirMesh = halfFloat
      ? new Mesh(gl, {
          geometry,
          program: new Program(gl, {
            vertex: passVertex,
            fragment: stirFragment,
            uniforms: stirUniforms,
            depthTest: false,
            depthWrite: false
          })
        })
      : null;
    const compositeMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, {
        vertex: passVertex,
        fragment: compositeFragment,
        uniforms: compositeUniforms,
        depthTest: false,
        depthWrite: false
      })
    });

    const disposeTarget = target => {
      if (!target) return;
      gl.deleteFramebuffer(target.buffer);
      target.textures.forEach(texture => gl.deleteTexture(texture.texture));
    };

    const stateTarget = rows =>
      new RenderTarget(gl, {
        width: STATE_WIDTH,
        height: rows,
        color: 2,
        depth: false,
        type: fullFloat ? gl.FLOAT : gl.HALF_FLOAT,
        format: gl.RGBA,
        internalFormat: fullFloat ? gl.RGBA32F : gl.RGBA16F,
        minFilter: gl.NEAREST,
        magFilter: gl.NEAREST
      });

    const dataTexture = (data, rows) =>
      new Texture(gl, {
        image: data,
        width: STATE_WIDTH,
        height: rows,
        type: gl.FLOAT,
        format: gl.RGBA,
        internalFormat: gl.RGBA32F,
        minFilter: gl.NEAREST,
        magFilter: gl.NEAREST,
        generateMipmaps: false,
        flipY: false
      });

    let dust = null;

    const disposeDust = () => {
      if (!dust) return;
      dust.mesh.geometry.remove();
      gl.deleteTexture(dust.home.texture);
      gl.deleteTexture(dust.seed.texture);
      disposeTarget(dust.read);
      disposeTarget(dust.write);
      dust = null;
    };

    const resetStir = () => {
      if (!stirMesh || !dust || !dust.read || !dust.write) return;
      stirUniforms.tOffset.value = blank;
      stirUniforms.tVelocity.value = blank;
      stirUniforms.uReset.value = 1;
      renderer.render({ scene: stirMesh, target: dust.read, clear: false });
      renderer.render({ scene: stirMesh, target: dust.write, clear: false });
      stirUniforms.uReset.value = 0;
    };

    const rebuildDust = requested => {
      const total = clamp(Math.round(requested / 100) * 100, 0, MAX_PARTICLES);
      if (dust && dust.requested === total) return;
      disposeDust();
      if (!total) {
        dust = null;
        return;
      }
      const data = buildDust(total);
      const indices = new Float32Array(data.count);
      for (let i = 0; i < data.count; i++) indices[i] = i;
      const points = new Geometry(gl, { aIndex: { size: 1, data: indices } });
      dust = {
        requested: total,
        rows: data.rows,
        home: dataTexture(data.home, data.rows),
        seed: dataTexture(data.seed, data.rows),
        mesh: new Mesh(gl, { mode: gl.POINTS, geometry: points, program: dustProgram }),
        read: stirMesh ? stateTarget(data.rows) : null,
        write: stirMesh ? stateTarget(data.rows) : null
      };
      dustShared.tHome.value = dust.home;
      dustShared.tSeed.value = dust.seed;
      resetStir();
      stirring = 0;
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const random = seeded(913);

    let width = 1;
    let height = 1;
    let raf = 0;
    let last = performance.now();
    let rimTime = 0;
    let dustTime = 0;
    let swayClock = 0;
    let introClock = 0;
    let visible = true;
    let alive = true;
    let surge = 0;
    let stirring = 0;
    let stirEnergy = 0;
    let kick = null;
    let nextArc = 0.3;
    const arcs = [];
    const pointer = { x: 0, y: 0, inside: false, fresh: true };
    const heat = { angle: 0, velocity: 0, power: 0, near: 0 };
    const brush = { x: 0, y: 0, vx: 0, vy: 0 };
    const look = { x: 0, y: 0, vx: 0, vy: 0 };

    const resize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      renderer.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (width * height)));
      renderer.setSize(width, height);
      sceneTarget.setSize(gl.canvas.width, gl.canvas.height);
      start();
    };

    const spawnArc = (angle, strength) => {
      if (arcs.length >= MAX_ARCS) return;
      arcs.push({
        start: angle,
        span: (0.05 + random() * 0.07) * (random() < 0.5 ? -1 : 1),
        curl: 0.02 + random() * 0.04,
        life: 0,
        duration: 0.2 + random() * 0.2,
        drift: (random() - 0.5) * 0.3,
        strength
      });
    };

    const frame = now => {
      raf = 0;
      if (!alive) return;
      const s = settingsRef.current;
      const dt = Math.min(0.05, Math.max(1 / 240, (now - last) / 1000));
      last = now;
      if (!s) return;

      const moving = !s.paused && !reducedMotion;
      introClock = s.intro && !reducedMotion ? Math.min(1, introClock + dt / INTRO_SECONDS) : 1;
      const presence = easeOut(smooth(0, 0.42, introClock));
      const unfold = easeOut(smooth(0, 0.32, introClock));
      const charge = Math.sin(Math.PI * smooth(0.22, 0.78, introClock)) * 0.35;
      const radius = Math.max(8, (clamp(s.size, 0.1, 1.5) * Math.min(width, height)) / 2);

      const strength = s.interactive && !reducedMotion ? clamp(s.hoverStrength, 0, 1) : 0;
      const px = pointer.x - width / 2;
      const py = height / 2 - pointer.y;
      const reach = Math.hypot(px, py);
      const target = pointer.inside ? strength : 0;
      if (heat.power < 0.02) {
        heat.angle = Math.atan2(py, px);
        heat.velocity = 0;
      }
      const turn = wrapAngle(Math.atan2(py, px) - heat.angle);
      heat.velocity += (120 * turn - 19 * heat.velocity) * dt;
      heat.angle = wrapAngle(heat.angle + heat.velocity * dt);
      heat.power += (target - heat.power) * (1 - Math.exp(-dt / (target > heat.power ? 0.3 : 0.55)));
      const nearTarget = Math.exp(-Math.pow((reach - radius) / (radius * 0.45), 2));
      heat.near += (nearTarget - heat.near) * (1 - Math.exp(-dt / 0.15));
      surge *= Math.exp(-dt / 0.7);

      const bx = px / radius;
      const by = py / radius;
      if (Math.hypot(bx - brush.x, by - brush.y) > 0.6) pointer.fresh = true;
      if (pointer.fresh) {
        brush.x = bx;
        brush.y = by;
        brush.vx = 0;
        brush.vy = 0;
        pointer.fresh = false;
      }
      const follow = 1 - Math.exp(-dt / 0.05);
      brush.vx += ((bx - brush.x) / dt - brush.vx) * follow;
      brush.vy += ((by - brush.y) / dt - brush.vy) * follow;
      brush.x = bx;
      brush.y = by;
      const brushSpeed = Math.hypot(brush.vx, brush.vy);
      const cap = brushSpeed > 4 ? 4 / brushSpeed : 1;
      const inBall = Math.exp(-Math.max(0, Math.hypot(bx, by) - 1) * 6);
      const brushPower = pointer.inside ? strength * inBall * presence : 0;
      stirEnergy = stirEnergy * Math.exp(-dt / 1.2) + brushPower * Math.min(brushSpeed, 4) * dt;

      if (moving) {
        const pace = 1 + surge * 0.6 + heat.power * heat.near * 0.3;
        const step = dt * Math.max(0, s.speed) * 2 * pace;
        rimTime += step;
        dustTime += dt * Math.max(0, s.dustSpeed) * (1 + surge * 0.4);
        swayClock += dt * Math.max(0, s.dustSpeed);
        const crackleNow = clamp(s.crackle + surge * 0.5, 0, 1.5);
        if (s.sparks > 0.01 && introClock > 0.55) {
          nextArc -= step * s.sparks * 2 * (0.6 + crackleNow * 0.6);
          if (nextArc <= 0) {
            const local = heat.power * heat.near;
            const angle =
              random() < local * 0.7
                ? heat.angle + (random() - 0.5) * 0.8
                : random() < 0.7
                  ? Math.PI / 2 + (random() - 0.5) * 1.5
                  : random() * Math.PI * 2;
            spawnArc(angle, 0.8 + local * 0.6 + surge * 0.4);
            nextArc = 0.15 + random() * 0.6;
          }
        }
        for (let i = arcs.length - 1; i >= 0; i--) {
          const arc = arcs[i];
          arc.life += step;
          arc.start += arc.drift * step;
          if (arc.life >= arc.duration) arcs.splice(i, 1);
        }
      } else {
        arcs.length = 0;
      }
      for (let i = 0; i < MAX_ARCS; i++) {
        const arc = arcs[i];
        arcData[i * 4] = arc ? arc.start : 0;
        arcData[i * 4 + 1] = arc ? arc.span : 0;
        arcData[i * 4 + 2] = arc ? arc.curl : 0;
        arcData[i * 4 + 3] = arc ? Math.sin((Math.PI * arc.life) / arc.duration) * arc.strength : 0;
      }

      rebuildDust(s.particleCount);
      const palette = s.palette;

      fieldUniforms.uCenter.value = [width / 2, height / 2];
      fieldUniforms.uRadius.value = radius;
      fieldUniforms.uDpr.value = renderer.dpr;
      fieldUniforms.uLine.value = Math.max(0.6, radius * 0.0035);
      fieldUniforms.uTime.value = rimTime;
      fieldUniforms.uFrame.value = Math.floor(rimTime * 24) % 100000;
      fieldUniforms.uBins.value = clamp(Math.round((Math.PI * 2 * radius) / 2.6), 240, 900);
      fieldUniforms.uStrands.value = Math.round(clamp(s.strands, 1, MAX_STRANDS));
      fieldUniforms.uCrackle.value = clamp(s.crackle, 0, 1) + surge * 0.5 + charge;
      fieldUniforms.uFlares.value = clamp(s.flares, 0, 1);
      fieldUniforms.uGlow.value = clamp(s.glow, 0, 2) * (1 + surge * 0.5 + charge) * (s.light ? 0.35 : 1);
      fieldUniforms.uHaze.value = clamp(s.haze, 0, 2) * (s.light ? 0.6 : 1);
      fieldUniforms.uFill.value = clamp(s.fill, 0, 1);
      fieldUniforms.uPresence.value = presence;
      fieldUniforms.uUnfold.value = unfold;
      fieldUniforms.uBloom.value = presence * presence;
      fieldUniforms.uInside.value = smooth(0.2, 0.95, introClock);
      fieldUniforms.uRim.value = palette.rim;
      fieldUniforms.uRimHot.value = palette.rimHot;
      fieldUniforms.uRimMid.value = palette.rimMid;
      fieldUniforms.uRimDeep.value = palette.rimDeep;
      fieldUniforms.uSpark.value = palette.spark;
      fieldUniforms.uSparkGlow.value = palette.sparkGlow;
      fieldUniforms.uHazeColor.value = palette.haze;
      fieldUniforms.uEdgeColor.value = palette.edge;
      fieldUniforms.uHeat.value = [heat.angle, heat.near, heat.power * presence, 0];

      dustShared.uDustTime.value = dustTime;
      const gaze = pointer.inside ? strength * presence : 0;
      const lookX = clamp(bx, -1.6, 1.6) * gaze;
      const lookY = clamp(by, -1.6, 1.6) * gaze;
      look.vx += (40 * (lookX - look.x) - 11 * look.vx) * dt;
      look.vy += (40 * (lookY - look.y) - 11 * look.vy) * dt;
      look.x += look.vx * dt;
      look.y += look.vy * dt;
      const swing = clamp(s.sway, 0, 1);
      dustShared.uTurn.value = [
        swing * 0.42 * Math.sin(swayClock * 0.23) + look.x * 0.3,
        swing * 0.12 * Math.sin(swayClock * 0.17 + 1.3) - look.y * 0.16
      ];
      dustShared.uMotion.value = MOTIONS[s.motion] ?? 0;
      dustUniforms.uViewport.value = [width, height];
      dustUniforms.uDepth.value = clamp(s.depth, 0, 1);
      dustUniforms.uTwinkle.value = clamp(s.twinkle, 0, 1);
      dustUniforms.uPointScale.value = Math.max(1, radius / 491);
      dustUniforms.uReveal.value = smooth(0.18, 1, introClock);
      dustUniforms.uTones.value = palette.tones.flat();
      dustUniforms.uRimTone.value = palette.rim;
      dustUniforms.uShape.value = SHAPES[s.particleShape] ?? 0;

      const layer = dust;
      if (layer && stirMesh && (stirEnergy > 0.002 || kick)) stirring = SETTLE_SECONDS;
      let stirred = false;
      if (layer && layer.read && layer.write && stirMesh && stirring > 0) {
        stirUniforms.uDt.value = Math.min(dt, 1 / 30);
        stirUniforms.uBrush.value = [brush.x, brush.y, brush.vx * cap, brush.vy * cap];
        stirUniforms.uBrushPower.value = brushPower;
        stirUniforms.uKick.value = kick ? [kick.x, kick.y, kick.strength, 0] : [0, 0, 0, 0];
        stirUniforms.tOffset.value = layer.read.textures[0];
        stirUniforms.tVelocity.value = layer.read.textures[1];
        renderer.render({ scene: stirMesh, target: layer.write, clear: false });
        const swap = layer.read;
        layer.read = layer.write;
        layer.write = swap;
        stirring -= dt;
        stirred = stirring > 0;
        if (!stirred) {
          stirring = 0;
          resetStir();
        }
      }
      kick = null;
      dustUniforms.uStirred.value = stirred ? 1 : 0;
      dustUniforms.tOffset.value = layer && layer.read ? layer.read.textures[0] : blank;

      gl.clearColor(0, 0, 0, 0);
      renderer.render({ scene: fieldMesh, target: sceneTarget, clear: true });
      if (dust) renderer.render({ scene: dust.mesh, target: sceneTarget, clear: false });

      compositeUniforms.uLight.value = s.light ? 1 : 0;
      renderer.render({ scene: compositeMesh, clear: false });

      const settling =
        Math.abs(target - heat.power) > 0.002 ||
        surge > 0.002 ||
        stirring > 0 ||
        Math.abs(heat.velocity) > 0.01 ||
        Math.hypot(look.vx, look.vy, look.x - lookX, look.y - lookY) > 0.001;
      if (visible && (moving || introClock < 1 || settling)) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !visible || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const locate = e => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
    };

    const onPointerMove = e => {
      const spot = locate(e);
      if (spot.inside && !pointer.inside) pointer.fresh = true;
      pointer.x = spot.x;
      pointer.y = spot.y;
      pointer.inside = spot.inside;
      if (spot.inside) start();
    };

    const onPointerDown = e => {
      const s = settingsRef.current;
      const spot = locate(e);
      if (!s || !s.interactive || reducedMotion || !spot.inside) return;
      if (!pointer.inside) pointer.fresh = true;
      pointer.x = spot.x;
      pointer.y = spot.y;
      pointer.inside = true;
      const radius = Math.max(8, (clamp(s.size, 0.1, 1.5) * Math.min(width, height)) / 2);
      const kx = (spot.x - width / 2) / radius;
      const ky = (height / 2 - spot.y) / radius;
      const distance = Math.hypot(kx, ky);
      if (distance > 1.3) return;
      const strength = clamp(s.hoverStrength, 0, 1);
      kick = { x: kx, y: ky, strength: strength * 1.2 };
      surge = Math.max(surge, strength);
      const angle = Math.atan2(ky, kx);
      spawnArc(angle + (random() - 0.5) * 0.5, 1.3);
      spawnArc(angle + Math.PI + (random() - 0.5) * 1.2, 1.1);
      start();
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      start();
    };

    const onPointerOut = e => {
      if (!e.relatedTarget) onPointerLeave();
    };

    const onPointerUp = e => {
      if (e.pointerType === 'touch') onPointerLeave();
    };

    const onVisibility = () => {
      if (!document.hidden) start();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(container);

    wakeRef.current = start;
    resize();

    return () => {
      alive = false;
      visible = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      wakeRef.current = null;
      disposeDust();
      disposeTarget(sceneTarget);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className={`crystalized-ball ${className}`.trim()} style={style} />;
};

export default CrystalizedBall;

```

### Component CSS
```css
.crystalized-ball {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.
## Integrate the <AcidSquares /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: AcidSquares
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import AcidSquares from './AcidSquares';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <AcidSquares
    color="#120f17"
    accentColor="#ff4fb8"
    secondaryColor="#ff3b3b"
    tileSize={1}
    gap={0.12}
    roundness={0.25}
    rotation={35}
    waves={1}
    pulse={1}
    lighting="split"
    tilt={0.7}
    grain={0.12}
    intro={true}
    mouseInteraction={true}
  />
</div>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| color | string | '#120f17' | Base color of the squares. Set it to your page background, the gaps show the page through. |
| accentColor | string | '#ff4fb8' | Color of the first light that drifts across the squares. |
| secondaryColor | string | '#3b6bff' | Color of the second light. |
| tileSize | number | 1 | Size of the squares. |
| gap | number | 0.12 | Width of the gaps between the squares. |
| roundness | number | 0.25 | Corner radius, from sharp squares at 0 to circles at 1. |
| softness | number | 0.5 | How softly the edges of each square round off into the gaps. |
| bulge | number | 0.3 | How much each square domes up like a cushion. 0 keeps the tops flat. |
| rotation | number | 35 | Rotation of the grid, in degrees. |
| gloss | number | 0.6 | From soft satin at 0 to glossy at 1, with tighter highlights along the edges. |
| waves | number | 1 | Height of the slow swells. 0 lays the surface flat. |
| waveScale | number | 1 | Size of the swells. Higher makes them broader. |
| speed | number | 0.6 | Speed of the swells and the drifting lights. |
| shape | 'square' | 'round' | 'square' | Shape of the ripples that travel across the surface. |
| pulse | number | 1 | Height of the ripples. 0 turns them off. |
| pulseSpeed | number | 0.45 | How fast the ripples travel. |
| pulseSpacing | number | 1 | Time between ripples. |
| pulseWidth | number | 1 | Width of each ripple. |
| pulseOrigin | 'center' | 'random' | 'center' | Start every ripple from the center, or from random spots on the surface. |
| lighting | 'split' | 'backlit' | 'overhead' | 'split' | Placement of the two lights: from either side, low behind the surface, or from above. |
| brightness | number | 1 | Overall brightness. |
| tilt | number | 0.7 | View angle, from straight down at 0 to low across the surface at 1. |
| zoom | number | 1 | Zoom. Higher brings the squares closer. |
| depth | number | 10 | How far the surface reaches before it fades into the page. |
| grain | number | 0.12 | Strength of the film grain. |
| fade | number | 0 | Fades the edges into the page, from 0 to 1. |
| opacity | number | 1 | Opacity of the whole effect. |
| intro | boolean | true | Switches the squares on from the center outward when the effect first appears. |
| mouseInteraction | boolean | true | Lets the cursor shape the surface and the view follow it slightly. |
| hoverEffect | 'press' | 'lift' | 'none' | 'press' | Whether the cursor presses the surface down or lifts it up. |
| mouseStrength | number | 1 | Depth of the cursor press or lift. |
| mouseRadius | number | 0.35 | Size of the area the cursor shapes. |
| pulseOnClick | boolean | true | Sends a ripple out from wherever you click. |
| detail | 'low' | 'medium' | 'high' | 'medium' | Smoothness of the surface. Lower it for weaker devices. |
| lightMode | boolean | false | Draws pale squares with soft tints for light backgrounds. |
| paused | boolean | false | Freezes the animation. |
| dpr | number | auto | Maximum device pixel ratio, capped at 2. |
| className | string | '' | Extra class names for the container. |

### Full Component Source
```jsx
'use client';

import { useEffect, useRef } from 'react';

import './AcidSquares.css';

const MAX_RIPPLES = 8;
const MESH = { low: 150, medium: 210, high: 280 };
const AREA = [-42, -76, 84, 94];
const MAX_RENDER_DIM = 2400;
const INTRO_SECONDS = 3;
const REVEAL_SECONDS = 2.6;
const REVEAL_REACH = 19;
const ORIGIN = [0, -3];
const HOVER_EFFECTS = { press: 1, lift: -1, none: 0 };
const LIGHTING = {
  split: [
    [7, 4.2, -4, 4, 4],
    [-8, 3.6, 3, 4, 4]
  ],
  backlit: [
    [6, 1.6, -15, 5, 3],
    [-7, 1.4, -13, 5, 3]
  ],
  overhead: [
    [3, 7.5, -4, 3, 3],
    [-3, 7, -1, 3, 3]
  ]
};
const DEG = Math.PI / 180;

const FIELD = `
uniform vec4 uRipples[${MAX_RIPPLES}];
uniform vec4 uWave;
uniform float uSquare;
uniform float uClock;
uniform vec4 uSwell;
uniform vec4 uHover;
uniform vec4 uIntro;

float reachOf(vec2 delta, out vec2 grad) {
  vec2 a = abs(delta);
  vec2 dir = vec2(delta.x < 0.0 ? -1.0 : 1.0, delta.y < 0.0 ? -1.0 : 1.0);
  float round_ = length(delta);
  vec2 roundGrad = delta / max(round_, 1e-4);
  float m = max(max(a.x, a.y), 1e-4);
  vec2 k = a / m;
  vec2 k3 = k * k * k;
  float sum = dot(k3, k);
  float root = sqrt(sqrt(sum));
  float square = m * root;
  vec2 squareGrad = dir * k3 / (root * root * root);
  float d = mix(round_, square, uSquare);
  vec2 g = mix(roundGrad, squareGrad, uSquare);
  float soft = sqrt(d * d + 0.36);
  grad = g * d / soft;
  return soft - 0.6;
}

vec3 field(vec2 p) {
  float t = uSwell.w;
  float f = uSwell.y;
  vec2 k1 = vec2(0.19, 0.11) * f;
  vec2 k2 = vec2(-0.09, 0.23) * f;
  vec2 k3 = vec2(0.29, -0.17) * f;
  float a1 = dot(p, k1) + t * 0.55;
  float a2 = dot(p, k2) - t * 0.42 + 1.3;
  float a3 = dot(p, k3) + t * 0.74 + 2.1;
  float h = 0.55 * sin(a1) + 0.4 * sin(a2) + 0.22 * sin(a3);
  vec2 g = 0.55 * cos(a1) * k1 + 0.4 * cos(a2) * k2 + 0.22 * cos(a3) * k3;
  h *= uSwell.x;
  g *= uSwell.x;
  vec2 dg;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 r = uRipples[i];
    if (r.w <= 0.0) continue;
    float age = uClock - r.z;
    if (age <= 0.0) continue;
    float d = reachOf(p - r.xy, dg);
    float radius = age * uWave.y;
    float x = (d - radius) / uWave.z;
    float life = clamp(1.0 - radius / uWave.w, 0.0, 1.0);
    float strength = r.w * uWave.x * life * life * smoothstep(0.0, 1.5, radius);
    float bump = exp(-x * x);
    h += bump * strength;
    g += -2.0 * x * bump * strength / uWave.z * dg;
  }
  if (uIntro.w > 0.0) {
    float d = reachOf(p - uIntro.xy, dg);
    float x = (d - uIntro.z) / 2.2;
    float bump = exp(-x * x) * uIntro.w;
    h += bump;
    g += -2.0 * x * bump / 2.2 * dg;
  }
  vec2 hd = p - uHover.xy;
  float hr = max(uHover.z, 1e-3);
  float hover = exp(-dot(hd, hd) / (hr * hr)) * uHover.w;
  h -= hover;
  g += 2.0 * hd / (hr * hr) * hover;
  return vec3(h, g);
}
`;

const VERTEX = `#version 300 es
precision highp float;
${FIELD}
layout(location = 0) in vec2 aGrid;
uniform mat4 uViewProj;
uniform vec4 uArea;
out vec2 vGround;
out vec3 vWorld;
void main() {
  vec2 ground = uArea.xy + aGrid * uArea.zw;
  vec3 f = field(ground);
  vWorld = vec3(ground.x, f.x, ground.y);
  vGround = ground;
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
${FIELD}
uniform vec3 uEye;
uniform vec3 uColor;
uniform vec3 uAccent;
uniform vec3 uSecond;
uniform vec3 uLightA;
uniform vec3 uLightB;
uniform float uTile;
uniform float uAngle;
uniform float uGap;
uniform float uRound;
uniform float uSoftness;
uniform float uBulge;
uniform float uGloss;
uniform vec2 uRange;
uniform float uBrightness;
uniform float uGrain;
uniform float uGrainScale;
uniform float uLightMode;
uniform float uOpacity;
uniform vec4 uReveal;
uniform vec2 uView;
uniform float uFade;
uniform float uFrame;
in vec2 vGround;
in vec3 vWorld;
out vec4 outColor;

float smoother(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

float hash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

void main() {
  vec3 f = field(vGround);
  vec3 n0 = normalize(vec3(-f.y, 1.0, -f.z));
  vec3 tx = normalize(vec3(1.0, f.y, 0.0));
  vec3 tz = normalize(cross(tx, n0));
  tx = normalize(cross(n0, tz));

  float c = cos(uAngle);
  float s = sin(uAngle);
  mat2 toTile = mat2(c, -s, s, c);
  vec2 q = toTile * vGround / uTile;
  vec2 cell = floor(q);
  vec2 local = q - cell - 0.5;
  float footprint = max(length(fwidth(q)), 1e-5);

  float on = 1.0;
  if (uReveal.w < 1.0) {
    vec2 centre = transpose(toTile) * (cell + 0.5) * uTile;
    vec2 dg;
    float d = reachOf(centre - uReveal.xy, dg);
    float delay = hash(vec3(cell, 7.0)) * 1.1;
    on = max(smoother((uReveal.z - d - delay) / 1.6), uReveal.w);
  }

  float half_ = (0.5 - uGap * 0.5) * mix(0.62, 1.0, on);
  float radius = min(uRound * half_, half_);
  vec2 dd = abs(local) - (half_ - radius);
  float d = length(max(dd, 0.0)) + min(max(dd.x, dd.y), 0.0) - radius;
  vec2 outward = dd.x > 0.0 || dd.y > 0.0 ? normalize(max(dd, 0.0) * sign(local)) : (dd.x > dd.y ? vec2(sign(local.x), 0.0) : vec2(0.0, sign(local.y)));

  float bevelWidth = max(mix(0.04, 0.42, uSoftness) * half_, footprint * 1.5);
  float edge = clamp((d + bevelWidth) / bevelWidth, 0.0, 1.0);
  float dome = uBulge * 0.5 * length(local) / max(half_, 1e-3);
  float theta = edge * edge * mix(0.7, 1.35, uSoftness) + dome;
  vec2 outwardGround = transpose(toTile) * outward;
  vec2 domeGround = transpose(toTile) * (local / max(length(local), 1e-4));
  vec3 bend = normalize(tx * mix(domeGround.x, outwardGround.x, edge) + tz * mix(domeGround.y, outwardGround.y, edge));
  float crowd = smoothstep(0.08, 0.3, footprint);
  theta *= 1.0 - crowd;
  vec3 n = normalize(n0 * cos(theta) + bend * sin(theta));

  float inside = 1.0 - smoothstep(-footprint * 0.75, footprint * 0.75, d);
  float area = (2.0 * half_) * (2.0 * half_) - (4.0 - 3.14159) * radius * radius;
  inside = mix(inside, area, crowd) * on;

  vec3 toEye = uEye - vWorld;
  float dist = length(toEye);
  vec3 v = toEye / dist;
  vec3 la = uLightA - vWorld;
  vec3 lb = uLightB - vWorld;
  float da = length(la);
  float db = length(lb);
  la /= da;
  lb /= db;
  float fa = 1.0 / (1.0 + da * da * 0.02);
  float fb = 1.0 / (1.0 + db * db * 0.02);

  float ndv = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  vec3 ha = normalize(la + v);
  vec3 hb = normalize(lb + v);
  float shine = mix(10.0, 90.0, uGloss);
  float norm = (shine + 8.0) / 60.0;
  float specA = pow(max(dot(n, ha), 0.0), shine) * norm;
  float specB = pow(max(dot(n, hb), 0.0), shine) * norm;
  float sheenA = pow(max(dot(n, ha), 0.0), 8.0);
  float sheenB = pow(max(dot(n, hb), 0.0), 8.0);
  float diffA = max(dot(n, la), 0.0);
  float diffB = max(dot(n, lb), 0.0);
  vec3 r = reflect(-v, n);
  float rim = exp((dot(r, normalize(vec3(0.15, 0.55, -1.0))) - 1.0) * 6.0);
  float occlusion = mix(1.0, 0.35, edge * edge);
  float edgeLight = edge * edge;

  vec3 color;
  float alpha;
  if (uLightMode > 0.5) {
    float luma = dot(uColor, vec3(0.299, 0.587, 0.114));
    vec3 body = mix(vec3(luma), uColor, 0.5) * 0.96;
    vec3 keyDir = normalize(vec3(-0.35, 0.85, 0.45));
    float shade = clamp(dot(n, keyDir) * 0.6 + 0.5, 0.0, 1.0);
    float wa = clamp(diffA * fa * 9.0, 0.0, 1.0);
    float wb = clamp(diffB * fb * 9.0, 0.0, 1.0);
    vec3 hue = (uAccent * wa + uSecond * wb) / max(wa + wb, 1e-3);
    vec3 lit = body * mix(vec3(1.0), hue, clamp(wa + wb, 0.0, 1.0) * 0.42) * mix(0.7, 1.05, shade);
    lit += vec3(1.0) * (specA * fa + specB * fb) * 2.4 * uGloss;
    lit *= mix(1.0, 0.8, edgeLight * (1.0 - crowd));
    color = lit;
    alpha = inside;
  } else {
    float luma = dot(uColor, vec3(0.299, 0.587, 0.114));
    vec3 body = mix(vec3(luma), uColor, 0.35) + vec3(0.02);
    vec3 lit = body * 0.25;
    lit += body * (uAccent * diffA * fa + uSecond * diffB * fb) * 14.0;
    lit += uAccent * (specA * (0.55 + 1.6 * edgeLight) + sheenA * 0.3) * fa * 9.0 * uGloss;
    lit += uSecond * (specB * (0.55 + 1.6 * edgeLight) + sheenB * 0.3) * fb * 9.0 * uGloss;
    lit += mix(uSecond, vec3(1.0), 0.4) * rim * fresnel * 0.35 * uGloss;
    lit *= occlusion;
    color = lit * inside;
    alpha = inside;
  }

  float fade = 1.0 - smoother((dist - uRange.x) / max(uRange.y - uRange.x, 1e-3));
  alpha *= fade * uOpacity;
  color *= uBrightness;
  if (uLightMode < 0.5) color = 1.0 - exp(-color * 1.1);

  vec2 grainCell = floor(gl_FragCoord.xy / uGrainScale);
  float grain = hash(vec3(grainCell, uFrame)) + hash(vec3(grainCell + 17.0, uFrame + 3.0)) - 1.0;
  float lum = dot(color, vec3(0.299, 0.587, 0.114));
  color += grain * uGrain * (uLightMode > 0.5 ? 0.6 : 0.25 + 0.75 * sqrt(clamp(lum, 0.0, 1.0)));
  color = clamp(color, 0.0, 1.0);

  vec2 uv = gl_FragCoord.xy / uView;
  float edgeFade = max(uFade * 0.5, 1e-4);
  float mask = uFade > 0.0 ? smoother(uv.x / edgeFade) * smoother((1.0 - uv.x) / edgeFade) * smoother(uv.y / edgeFade) * smoother((1.0 - uv.y) / edgeFade) : 1.0;
  alpha *= mask;
  outColor = vec4(color * alpha, alpha);
}`;

const UNIFORMS = [
  'uRipples',
  'uWave',
  'uSquare',
  'uClock',
  'uSwell',
  'uHover',
  'uIntro',
  'uViewProj',
  'uArea',
  'uEye',
  'uColor',
  'uAccent',
  'uSecond',
  'uLightA',
  'uLightB',
  'uTile',
  'uAngle',
  'uGap',
  'uRound',
  'uSoftness',
  'uBulge',
  'uGloss',
  'uRange',
  'uBrightness',
  'uGrain',
  'uGrainScale',
  'uLightMode',
  'uOpacity',
  'uReveal',
  'uView',
  'uFade',
  'uFrame'
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const ease = x => {
  const t = clamp(x, 0, 1);
  return 1 - (1 - t) * (1 - t) * (1 - t);
};

const glide = x => {
  const t = clamp(x, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
};

const link = (gl, vertexSource, fragmentSource) => {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  for (const name of UNIFORMS) uniforms[name] = gl.getUniformLocation(program, name);
  return { program, uniforms };
};

const perspective = (fov, aspect, near, far) => {
  const f = 1 / Math.tan(fov / 2);
  const nf = 1 / (near - far);
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
};

const lookAt = (eye, target) => {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len;
  zy /= len;
  zz /= len;
  let xx = zz;
  let xz = -zx;
  len = Math.hypot(xx, xz) || 1;
  xx /= len;
  xz /= len;
  const yx = zy * xz;
  const yy = zz * xx - zx * xz;
  const yz = -zy * xx;
  return [
    xx,
    yx,
    zx,
    0,
    0,
    yy,
    zy,
    0,
    xz,
    yz,
    zz,
    0,
    -(xx * eye[0] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1
  ];
};

const multiply = (a, b) => {
  const out = new Array(16);
  for (let col = 0; col < 4; col += 1) {
    for (let row = 0; row < 4; row += 1) {
      out[col * 4 + row] =
        a[row] * b[col * 4] + a[4 + row] * b[col * 4 + 1] + a[8 + row] * b[col * 4 + 2] + a[12 + row] * b[col * 4 + 3];
    }
  }
  return out;
};

const invert = a => {
  const b00 = a[0] * a[5] - a[1] * a[4];
  const b01 = a[0] * a[6] - a[2] * a[4];
  const b02 = a[0] * a[7] - a[3] * a[4];
  const b03 = a[1] * a[6] - a[2] * a[5];
  const b04 = a[1] * a[7] - a[3] * a[5];
  const b05 = a[2] * a[7] - a[3] * a[6];
  const b06 = a[8] * a[13] - a[9] * a[12];
  const b07 = a[8] * a[14] - a[10] * a[12];
  const b08 = a[8] * a[15] - a[11] * a[12];
  const b09 = a[9] * a[14] - a[10] * a[13];
  const b10 = a[9] * a[15] - a[11] * a[13];
  const b11 = a[10] * a[15] - a[11] * a[14];
  const det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  const k = det ? 1 / det : 0;
  return [
    (a[5] * b11 - a[6] * b10 + a[7] * b09) * k,
    (a[2] * b10 - a[1] * b11 - a[3] * b09) * k,
    (a[13] * b05 - a[14] * b04 + a[15] * b03) * k,
    (a[10] * b04 - a[9] * b05 - a[11] * b03) * k,
    (a[6] * b08 - a[4] * b11 - a[7] * b07) * k,
    (a[0] * b11 - a[2] * b08 + a[3] * b07) * k,
    (a[14] * b02 - a[12] * b05 - a[15] * b01) * k,
    (a[8] * b05 - a[10] * b02 + a[11] * b01) * k,
    (a[4] * b10 - a[5] * b08 + a[7] * b06) * k,
    (a[1] * b08 - a[0] * b10 - a[3] * b06) * k,
    (a[12] * b04 - a[13] * b02 + a[15] * b00) * k,
    (a[9] * b02 - a[8] * b04 - a[11] * b00) * k,
    (a[5] * b07 - a[4] * b09 - a[6] * b06) * k,
    (a[0] * b09 - a[1] * b07 + a[2] * b06) * k,
    (a[13] * b01 - a[12] * b03 - a[14] * b00) * k,
    (a[8] * b03 - a[9] * b01 + a[10] * b00) * k
  ];
};

const AcidSquares = ({
  color = '#120f17',
  accentColor = '#ff4fb8',
  secondaryColor = '#3b6bff',
  tileSize = 1,
  gap = 0.12,
  roundness = 0.25,
  softness = 0.5,
  bulge = 0.3,
  rotation = 35,
  gloss = 0.6,
  waves = 1,
  waveScale = 1,
  speed = 0.6,
  shape = 'square',
  pulse = 1,
  pulseSpeed = 0.45,
  pulseSpacing = 1,
  pulseWidth = 1,
  pulseOrigin = 'center',
  brightness = 1,
  lighting = 'split',
  tilt = 0.7,
  zoom = 1,
  depth = 10,
  grain = 0.12,
  fade = 0,
  opacity = 1,
  intro = true,
  mouseInteraction = true,
  hoverEffect = 'press',
  mouseStrength = 1,
  mouseRadius = 0.35,
  pulseOnClick = true,
  detail = 'medium',
  lightMode = false,
  paused = false,
  dpr,
  ...rest
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const settings = {
    color: String(color),
    accentColor: String(accentColor),
    secondaryColor: String(secondaryColor),
    tileSize: clamp(tileSize, 0.2, 5),
    gap: clamp(gap, 0, 0.6),
    roundness: clamp(roundness, 0, 1),
    softness: clamp(softness, 0, 1),
    bulge: clamp(bulge, 0, 1.5),
    rotation: rotation * DEG,
    gloss: clamp(gloss, 0, 1),
    waves: Math.max(0, waves),
    waveScale: clamp(waveScale, 0.1, 5),
    speed: Math.max(0, speed),
    square: shape === 'round' ? 0 : 1,
    pulse: Math.max(0, pulse),
    pulseSpeed: Math.max(0, pulseSpeed),
    pulseSpacing: clamp(pulseSpacing, 0.2, 6),
    pulseWidth: clamp(pulseWidth, 0.1, 5),
    randomOrigin: pulseOrigin === 'random',
    brightness: Math.max(0, brightness),
    lights: LIGHTING[lighting] || LIGHTING.split,
    tilt: clamp(tilt, 0, 1),
    zoom: clamp(zoom, 0.3, 4),
    depth: clamp(depth, 2, 40),
    grain: Math.max(0, grain),
    fade: clamp(fade, 0, 1),
    opacity: clamp(opacity, 0, 1),
    intro,
    mouseInteraction,
    hover: HOVER_EFFECTS[hoverEffect] ?? 1,
    mouseStrength: Math.max(0, mouseStrength),
    mouseRadius: clamp(mouseRadius, 0.02, 2),
    pulseOnClick,
    mesh: MESH[detail] || MESH.medium,
    lightMode,
    paused,
    dpr
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      depth: true,
      stencil: false
    });
    if (!container || !canvas || !gl) return undefined;

    const surface = link(gl, VERTEX, FRAGMENT);
    if (!surface) return undefined;

    const vao = gl.createVertexArray();
    const gridBuffer = gl.createBuffer();
    const indexBuffer = gl.createBuffer();
    let meshSize = 0;
    let indexCount = 0;
    const buildMesh = size => {
      if (size === meshSize) return;
      meshSize = size;
      const points = new Float32Array((size + 1) * (size + 1) * 2);
      let o = 0;
      for (let j = 0; j <= size; j += 1) {
        for (let i = 0; i <= size; i += 1) {
          points[o] = i / size;
          points[o + 1] = j / size;
          o += 2;
        }
      }
      const indices = new Uint32Array(size * size * 6);
      o = 0;
      for (let j = 0; j < size; j += 1) {
        for (let i = 0; i < size; i += 1) {
          const a = j * (size + 1) + i;
          const b = a + 1;
          const c = a + size + 1;
          const d = c + 1;
          indices[o] = a;
          indices[o + 1] = c;
          indices[o + 2] = b;
          indices[o + 3] = b;
          indices[o + 4] = c;
          indices[o + 5] = d;
          o += 6;
        }
      }
      indexCount = indices.length;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gridBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
    };

    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    const probeContext = probe.getContext('2d', { willReadFrequently: true });
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const state = {
      clock: 0,
      swell: 0,
      lights: 0,
      frame: 0,
      nextRipple: 1.2,
      ripples: [],
      intro: settingsRef.current.intro && !reduce ? 0 : INTRO_SECONDS,
      width: 1,
      height: 1,
      colorKey: '',
      color: [0.07, 0.06, 0.09],
      accent: [1, 0.31, 0.72],
      second: [0.23, 0.42, 1],
      pointer: { x: 0, y: 0, inside: false },
      hover: { x: 0, z: 0, vx: 0, vz: 0, presence: 0, placed: false },
      look: { x: 0, y: 0, vx: 0, vy: 0 },
      seed: 1,
      camera: null
    };
    let raf = 0;
    let last = 0;
    let visible = true;
    let alive = true;

    const toRgb = (value, fallback) => {
      if (!probeContext || !value) return fallback;
      const css = /^[0-9a-f]{3,8}$/i.test(value) ? `#${value}` : value;
      probeContext.clearRect(0, 0, 1, 1);
      probeContext.fillStyle = '#000000';
      probeContext.fillStyle = css;
      probeContext.fillRect(0, 0, 1, 1);
      const [r, g, b] = probeContext.getImageData(0, 0, 1, 1).data;
      return [r / 255, g / 255, b / 255];
    };

    const resolveColors = s => {
      const key = `${s.color}|${s.accentColor}|${s.secondaryColor}`;
      if (key === state.colorKey) return;
      state.colorKey = key;
      state.color = toRgb(s.color, [0.07, 0.06, 0.09]);
      state.accent = toRgb(s.accentColor, [1, 0.31, 0.72]);
      state.second = toRgb(s.secondaryColor, [0.23, 0.42, 1]);
    };

    const random = () => {
      state.seed = (state.seed * 16807) % 2147483647;
      return (state.seed - 1) / 2147483646;
    };

    const cameraFor = s => {
      const aspect = state.width / Math.max(state.height, 1);
      const distance = 8 / s.zoom;
      const yaw = state.look.x * 0.16;
      const pitch = 1.5 - s.tilt * 1.26 + state.look.y * 0.05;
      const target = [ORIGIN[0], 0, ORIGIN[1]];
      const eye = [
        target[0] + Math.sin(yaw) * Math.cos(pitch) * distance,
        target[1] + Math.sin(pitch) * distance,
        target[2] + Math.cos(yaw) * Math.cos(pitch) * distance
      ];
      const projection = perspective(0.8, aspect, 0.1, 400);
      const view = lookAt(eye, target);
      const viewProj = multiply(projection, view);
      return { eye, target, viewProj, inverse: invert(viewProj), distance };
    };

    const rippleData = new Float32Array(MAX_RIPPLES * 4);

    const render = () => {
      const s = settingsRef.current;
      buildMesh(s.mesh);
      resolveColors(s);
      const camera = cameraFor(s);
      state.camera = camera;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clearDepth(1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.useProgram(surface.program);
      const u = surface.uniforms;
      rippleData.fill(0);
      state.ripples.forEach((ripple, index) => {
        rippleData[index * 4] = ripple.x;
        rippleData[index * 4 + 1] = ripple.z;
        rippleData[index * 4 + 2] = ripple.start;
        rippleData[index * 4 + 3] = ripple.strength;
      });
      const introAge = state.intro;
      const revealing = introAge < INTRO_SECONDS;
      const revealRadius = glide(introAge / REVEAL_SECONDS) * REVEAL_REACH;
      const settle = ease(introAge / INTRO_SECONDS);
      gl.uniform4fv(u.uRipples, rippleData);
      gl.uniform4f(u.uWave, 0.55 * s.pulse, 3 * Math.max(s.pulseSpeed, 0.05) + 1.2, 1.6 * s.pulseWidth, 46);
      gl.uniform1f(u.uSquare, s.square);
      gl.uniform1f(u.uClock, state.clock);
      gl.uniform4f(u.uSwell, 1.3 * s.waves * (0.25 + 0.75 * settle), 1.9 / s.waveScale, 0, state.swell);
      gl.uniform4f(
        u.uHover,
        state.hover.x,
        state.hover.z,
        (3 * s.mouseRadius) / 0.35,
        0.7 * state.hover.presence * s.mouseStrength * s.hover
      );
      gl.uniform4f(
        u.uIntro,
        ORIGIN[0],
        ORIGIN[1],
        revealRadius,
        revealing ? 0.9 * (1 - smoothstep(0.55, 1, introAge / INTRO_SECONDS)) : 0
      );
      gl.uniformMatrix4fv(u.uViewProj, false, camera.viewProj);
      gl.uniform4f(u.uArea, AREA[0] + ORIGIN[0], AREA[1] + ORIGIN[1], AREA[2], AREA[3]);
      gl.uniform3f(u.uEye, camera.eye[0], camera.eye[1], camera.eye[2]);
      gl.uniform3f(u.uColor, state.color[0], state.color[1], state.color[2]);
      gl.uniform3f(u.uAccent, state.accent[0], state.accent[1], state.accent[2]);
      gl.uniform3f(u.uSecond, state.second[0], state.second[1], state.second[2]);
      const orbit = state.lights;
      const reach = camera.distance / 8;
      const lightLevel = 0.35 + 0.65 * settle;
      const [first, second] = s.lights;
      gl.uniform3f(
        u.uLightA,
        camera.target[0] + (first[0] + Math.sin(orbit * 0.7) * first[3]) * reach,
        first[1] * reach * lightLevel + 0.6,
        camera.target[2] + (first[2] + Math.cos(orbit * 0.5) * first[4]) * reach
      );
      gl.uniform3f(
        u.uLightB,
        camera.target[0] + (second[0] + Math.cos(orbit * 0.6) * second[3]) * reach,
        second[1] * reach * lightLevel + 0.6,
        camera.target[2] + (second[2] + Math.sin(orbit * 0.45) * second[4]) * reach
      );
      gl.uniform1f(u.uTile, 1.2 * s.tileSize);
      gl.uniform1f(u.uAngle, s.rotation);
      gl.uniform1f(u.uGap, s.gap);
      gl.uniform1f(u.uRound, s.roundness);
      gl.uniform1f(u.uSoftness, s.softness);
      gl.uniform1f(u.uBulge, s.bulge);
      gl.uniform1f(u.uGloss, s.gloss);
      const far = Math.min(s.depth * 3.2 * reach, AREA[3] * 0.62);
      gl.uniform2f(u.uRange, far * 0.5, far);
      gl.uniform1f(u.uBrightness, s.brightness);
      const pixelRatio = canvas.height / Math.max(state.height, 1);
      gl.uniform1f(u.uGrain, s.grain);
      gl.uniform1f(u.uGrainScale, Math.max(1, pixelRatio));
      gl.uniform1f(u.uLightMode, s.lightMode ? 1 : 0);
      gl.uniform1f(u.uOpacity, s.opacity);
      gl.uniform4f(u.uReveal, ORIGIN[0], ORIGIN[1], revealRadius, revealing ? 0 : 1);
      gl.uniform2f(u.uView, canvas.width, canvas.height);
      gl.uniform1f(u.uFade, s.fade);
      gl.uniform1f(u.uFrame, state.frame % 977);
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0);
      gl.bindVertexArray(null);
      gl.disable(gl.DEPTH_TEST);
    };

    const resize = () => {
      const s = settingsRef.current;
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      const baseDpr = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
      const longest = Math.max(width, height) * baseDpr;
      const ratio = longest > MAX_RENDER_DIM ? (baseDpr * MAX_RENDER_DIM) / longest : baseDpr;
      const pixelWidth = Math.max(1, Math.round(width * ratio));
      const pixelHeight = Math.max(1, Math.round(height * ratio));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      state.width = width;
      state.height = height;
      render();
    };

    const groundPoint = (px, py) => {
      const camera = state.camera;
      if (!camera) return null;
      const nx = (px / state.width) * 2 - 1;
      const ny = 1 - (py / state.height) * 2;
      const m = camera.inverse;
      const fx = m[0] * nx + m[4] * ny + m[8] + m[12];
      const fy = m[1] * nx + m[5] * ny + m[9] + m[13];
      const fz = m[2] * nx + m[6] * ny + m[10] + m[14];
      const fw = m[3] * nx + m[7] * ny + m[11] + m[15];
      const dx = fx / fw - camera.eye[0];
      const dy = fy / fw - camera.eye[1];
      const dz = fz / fw - camera.eye[2];
      if (dy >= -1e-4) return null;
      const t = -camera.eye[1] / dy;
      return { x: camera.eye[0] + dx * t, z: camera.eye[2] + dz * t };
    };

    const spawn = (x, z, strength) => {
      state.ripples.push({ x, z, start: state.clock, strength });
      while (state.ripples.length > MAX_RIPPLES) state.ripples.shift();
    };

    const frame = now => {
      raf = 0;
      if (!alive || !visible || document.hidden) return;
      const s = settingsRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const moving = !s.paused && !reduce;
      if (moving) {
        state.frame += 1;
        state.clock += dt;
        state.intro += dt;
        state.swell += dt * s.speed;
        state.lights += dt * s.speed * 0.6;
        const travel = 3 * Math.max(s.pulseSpeed, 0.05) + 1.2;
        const interval = (10 * s.pulseSpacing) / travel;
        if (s.pulse > 0 && state.clock >= state.nextRipple) {
          if (s.randomOrigin) {
            const spot = groundPoint((0.15 + random() * 0.7) * state.width, (0.25 + random() * 0.6) * state.height);
            if (spot) spawn(spot.x, spot.z, 1);
          } else {
            spawn(ORIGIN[0], ORIGIN[1], 1);
          }
          state.nextRipple = state.clock + interval * (s.randomOrigin ? 0.6 : 1);
        }
        const lifetime = 46 / travel + 1;
        state.ripples = state.ripples.filter(ripple => state.clock - ripple.start < lifetime);
      } else if (state.intro < INTRO_SECONDS) {
        state.intro = INTRO_SECONDS;
      }

      const { pointer, hover, look } = state;
      const active = s.mouseInteraction && pointer.inside && !reduce;
      const spot = active && s.hover !== 0 ? groundPoint(pointer.x, pointer.y) : null;
      if (spot) {
        if (!hover.placed) {
          hover.x = spot.x;
          hover.z = spot.z;
          hover.vx = 0;
          hover.vz = 0;
          hover.placed = true;
        }
        hover.vx += (90 * (spot.x - hover.x) - 19 * hover.vx) * dt;
        hover.vz += (90 * (spot.z - hover.z) - 19 * hover.vz) * dt;
        hover.x += hover.vx * dt;
        hover.z += hover.vz * dt;
      }
      const goal = spot ? 1 : 0;
      hover.presence += (goal - hover.presence) * (1 - Math.exp(-dt / (goal > hover.presence ? 0.35 : 0.6)));
      if (!spot && hover.presence < 0.001) hover.placed = false;
      const lookX = active ? (pointer.x / state.width - 0.5) * 0.5 : 0;
      const lookY = active ? (0.5 - pointer.y / state.height) * 0.5 : 0;
      look.vx += (30 * (lookX - look.x) - 11 * look.vx) * dt;
      look.vy += (30 * (lookY - look.y) - 11 * look.vy) * dt;
      look.x += look.vx * dt;
      look.y += look.vy * dt;

      render();
      const settling =
        Math.abs(goal - hover.presence) > 0.002 ||
        Math.hypot(hover.vx, hover.vz) > 0.01 ||
        Math.abs(lookX - look.x) > 0.0002 ||
        Math.abs(lookY - look.y) > 0.0002;
      if (moving || settling) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && alive && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onPointerMove = event => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      state.pointer.x = x;
      state.pointer.y = y;
      state.pointer.inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      wake();
    };

    const onPointerDown = event => {
      const s = settingsRef.current;
      if (!s.mouseInteraction || !s.pulseOnClick || event.button !== 0 || reduce) return;
      if (
        event.target instanceof Element &&
        event.target.closest('a, button, input, textarea, select, label, [role="button"]')
      )
        return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      const spot = groundPoint(x, y);
      if (spot) spawn(spot.x, spot.z, 1.15);
      wake();
    };

    const onPointerLeave = () => {
      state.pointer.inside = false;
      wake();
    };

    const onVisibility = () => {
      last = 0;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    intersection.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    resize();
    wake();

    wakeRef.current = () => {
      if (!raf) render();
      wake();
    };

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(gridBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(surface.program);
    };
  }, []);

  useEffect(() => {
    wakeRef.current?.();
  });

  const { className = '', ...attributes } = rest;

  return (
    <div ref={containerRef} className={`acid-squares-container${className ? ` ${className}` : ''}`} {...attributes}>
      <canvas ref={canvasRef} className="acid-squares-canvas" aria-hidden="true" />
    </div>
  );
};

export default AcidSquares;

```

### Component CSS
```css
.acid-squares-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.acid-squares-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.
## Integrate the <DriftWall /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: DriftWall
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import DriftWall from './DriftWall';

const items = [
  { image: 'https://picsum.photos/id/1015/600/400', title: 'Peaks', href: 'https://example.com/one' },
  { image: 'https://picsum.photos/id/1025/600/400', title: 'Pup', href: 'https://example.com/two' },
  { image: 'https://picsum.photos/id/1039/600/400', title: 'Falls', href: 'https://example.com/three' },
];

<div style={{ height: 600 }}>
  <DriftWall
    items={items}
    columns={5}
    tileWidth={200}
    tileHeight={132}
    gap={18}
    tilt={16}
    turn={-14}
    perspective={1200}
    depth={120}
    speed={42}
    direction="up"
    variance={0.45}
    parallax={0.6}
    lift={64}
    fade={0.6}
    dim={0.55}
    overlayColor="#060010"
  />
</div>

```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| items | array | 15 demo tiles | Tiles to display. Each item has { image, title?, href? }. |
| columns | number | 5 | Number of drifting columns. |
| tileWidth | number | 200 | Width of each tile in pixels. |
| tileHeight | number | 132 | Height of each tile in pixels. |
| gap | number | 18 | Spacing between tiles and columns in pixels. |
| radius | number | 14 | Corner radius of each tile in pixels. |
| tilt | number | 16 | Perspective pitch of the wall (rotateX, degrees). |
| turn | number | -14 | Perspective yaw of the wall (rotateY, degrees). |
| roll | number | 0 | In-plane rotation of the wall (rotateZ, degrees). |
| perspective | number | 1200 | Perspective distance in pixels — smaller is more dramatic. |
| depth | number | 120 | How far the wall sits back from the viewer in pixels. |
| speed | number | 42 | Base drift speed in pixels per second. |
| direction | "up" | "down" | "up" | Primary drift direction; columns alternate around it. |
| variance | number | 0.45 | How much column speeds differ from each other (0–1). |
| parallax | number | 0.6 | Pointer-follow tilt strength (0 disables it). |
| pauseOnHover | boolean | false | Pause the whole wall while the pointer is over it. |
| lift | number | 64 | How far a hovered tile lifts toward the viewer in pixels. |
| fade | number | 0.6 | Strength of the edge and depth dissolve (0–1). |
| dim | number | 0.55 | Resting opacity of unhovered tiles (0–1). |
| grayscale | boolean | false | Desaturate resting tiles; hover restores colour. |
| overlayColor | string | "#060010" | Tint laid over resting tiles, cleared on hover. |

### Full Component Source
```jsx
'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './DriftWall.css';

const DEFAULT_ITEMS = Array.from({ length: 15 }, (_, i) => {
  const ids = [1015, 1025, 1039, 1043, 1044, 1050, 1062, 1069, 1074, 1080, 1084, 106, 110, 133, 164];
  return {
    image: `https://picsum.photos/id/${ids[i % ids.length]}/600/400`,
    title: `Tile ${i + 1}`,
    href: undefined
  };
});

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const columnFactor = (index, variance) => {
  const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return 1 + variance * pseudo;
};

const DriftWall = ({
  items = DEFAULT_ITEMS,
  columns = 5,
  tileWidth = 200,
  tileHeight = 132,
  gap = 18,
  radius = 14,
  tilt = 16,
  turn = -14,
  roll = 0,
  perspective = 1200,
  depth = 120,
  speed = 42,
  direction = 'up',
  variance = 0.45,
  parallax = 0.6,
  pauseOnHover = false,
  lift = 64,
  fade = 0.6,
  dim = 0.55,
  grayscale = false,
  overlayColor = '#060010',
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const planeRef = useRef(null);
  const trackRefs = useRef([]);
  const rafRef = useRef(null);

  const offsetsRef = useRef([]);
  const velocitiesRef = useRef([]);
  const hoveredColRef = useRef(-1);
  const wallHoveredRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pointerDampedRef = useRef({ x: 0, y: 0 });
  const lastTsRef = useRef(null);

  const [containerHeight, setContainerHeight] = useState(600);
  const [activeId, setActiveId] = useState(null);
  const activeIdRef = useRef(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = e => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const columnItems = useMemo(() => {
    const cols = Array.from({ length: columns }, () => []);
    items.forEach((item, i) => cols[i % columns].push(item));
    return cols.map(col => (col.length ? col : items.slice(0, 1)));
  }, [items, columns]);

  const columnMeta = useMemo(() => {
    const unit = tileHeight + gap;
    return columnItems.map(col => {
      const copyHeight = Math.max(unit, col.length * unit);
      const copies = Math.max(2, Math.ceil((containerHeight * 1.6) / copyHeight) + 1);
      return { copyHeight, copies };
    });
  }, [columnItems, tileHeight, gap, containerHeight]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setContainerHeight(entry.contentRect.height || 600);
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const baseVelocities = useMemo(() => {
    const dirSign = direction === 'up' ? 1 : -1;
    return columnItems.map((_, c) => {
      const altSign = c % 2 === 0 ? 1 : -1;
      return speed * columnFactor(c, variance) * dirSign * altSign;
    });
  }, [columnItems, speed, direction, variance]);

  useEffect(() => {
    offsetsRef.current = columnMeta.map((meta, c) => meta.copyHeight * ((c * 0.37) % 1));
    velocitiesRef.current = columnItems.map(() => 0);
  }, [columnMeta, columnItems]);

  const applyPlaneTransform = useCallback(
    (px, py) => {
      const plane = planeRef.current;
      if (!plane) return;
      plane.style.transform =
        `translate(-50%, -50%) scale(1.18) ` +
        `rotateX(${tilt + py}deg) rotateY(${turn + px}deg) rotateZ(${roll}deg) ` +
        `translateZ(${-depth}px)`;
    },
    [tilt, turn, roll, depth]
  );

  useEffect(() => {
    const animate = ts => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(0.05, Math.max(0, ts - lastTsRef.current) / 1000);
      lastTsRef.current = ts;

      const maxTilt = parallax * 8;
      const targetX = pointerRef.current.x * maxTilt;
      const targetY = -pointerRef.current.y * maxTilt;
      const damp = 1 - Math.exp(-dt / 0.12);
      pointerDampedRef.current.x += (targetX - pointerDampedRef.current.x) * damp;
      pointerDampedRef.current.y += (targetY - pointerDampedRef.current.y) * damp;
      applyPlaneTransform(pointerDampedRef.current.x, pointerDampedRef.current.y);

      if (!reduced) {
        for (let c = 0; c < trackRefs.current.length; c++) {
          const meta = columnMeta[c];
          if (!meta) continue;
          const paused = wallHoveredRef.current && pauseOnHover;
          const factor = paused || hoveredColRef.current === c ? 0 : 1;
          const target = baseVelocities[c] * factor;

          const ease = 1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28));
          velocitiesRef.current[c] += (target - velocitiesRef.current[c]) * ease;
          let next = (offsetsRef.current[c] ?? 0) + velocitiesRef.current[c] * dt;
          next = ((next % meta.copyHeight) + meta.copyHeight) % meta.copyHeight;
          offsetsRef.current[c] = next;

          const el = trackRefs.current[c];
          if (el) el.style.transform = `translate3d(0, ${-next}px, 0)`;
        }
      } else {
        for (let c = 0; c < trackRefs.current.length; c++) {
          const el = trackRefs.current[c];
          const meta = columnMeta[c];
          if (el && meta) el.style.transform = `translate3d(0, ${-(offsetsRef.current[c] ?? 0)}px, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [baseVelocities, columnMeta, pauseOnHover, parallax, reduced, applyPlaneTransform]);

  const activate = useCallback((id, index) => {
    activeIdRef.current = id;
    hoveredColRef.current = index;
    setActiveId(id);
  }, []);
  const release = useCallback(() => {
    activeIdRef.current = null;
    hoveredColRef.current = -1;
    setActiveId(null);
  }, []);

  const handlePointerMove = useCallback(
    e => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      if (parallax > 0 && !reduced) {
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5
        };
      }
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const tile = hit && hit.closest ? hit.closest('[data-tile-id]') : null;
      if (!tile) return;
      const id = tile.dataset.tileId;
      if (id === activeIdRef.current) return;
      activeIdRef.current = id;
      hoveredColRef.current = Number(tile.dataset.col);
      setActiveId(id);
    },
    [parallax, reduced]
  );

  const handlePointerLeaveWall = useCallback(() => {
    wallHoveredRef.current = false;
    pointerRef.current = { x: 0, y: 0 };
    release();
  }, [release]);

  const cssVars = useMemo(
    () => ({
      '--dw-tile-w': `${tileWidth}px`,
      '--dw-tile-h': `${tileHeight}px`,
      '--dw-gap': `${gap}px`,
      '--dw-radius': `${radius}px`,
      '--dw-perspective': `${perspective}px`,
      '--dw-lift': `${lift}px`,
      '--dw-dim': dim,
      '--dw-gray': grayscale ? 1 : 0,
      '--dw-overlay': overlayColor,
      '--dw-edge': `${Math.max(0, (1 - fade) * 100)}%`,
      ...style
    }),
    [tileWidth, tileHeight, gap, radius, perspective, lift, dim, grayscale, overlayColor, fade, style]
  );

  const renderTile = (item, id, colIndex) => {
    const inner = (
      <span className="drift-wall__inner">
        <img src={item.image} alt={item.title ?? ''} loading="lazy" decoding="async" draggable={false} />
        <span className="drift-wall__overlay" aria-hidden="true" />
      </span>
    );
    const commonProps = {
      className: `drift-wall__tile${activeId === id ? ' is-active' : ''}`,
      'data-tile-id': id,
      'data-col': colIndex,
      onFocus: () => activate(id, colIndex),
      onBlur: release
    };
    if (item.href) {
      return (
        <a key={id} href={item.href} target="_blank" rel="noreferrer noopener" {...commonProps}>
          {inner}
        </a>
      );
    }
    return (
      <div key={id} tabIndex={0} role="button" aria-label={item.title ?? 'tile'} {...commonProps}>
        {inner}
      </div>
    );
  };

  const rootClass = ['drift-wall', reduced ? 'drift-wall--reduced' : '', className].filter(Boolean).join(' ');

  return (
    <div
      ref={containerRef}
      className={rootClass}
      style={cssVars}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => {
        wallHoveredRef.current = true;
      }}
      onPointerLeave={handlePointerLeaveWall}
      role="group"
      aria-label="Drifting wall of tiles"
    >
      <div ref={planeRef} className="drift-wall__plane">
        {columnItems.map((col, c) => {
          const meta = columnMeta[c];
          const copies = Array.from({ length: meta.copies });
          return (
            <div className="drift-wall__col" key={`col-${c}`}>
              <div className="drift-wall__track" ref={el => (trackRefs.current[c] = el)}>
                {copies.map((_, copyIndex) =>
                  col.map((item, itemIndex) => renderTile(item, `${c}-${copyIndex}-${itemIndex}`, c))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DriftWall;

```

### Component CSS
```css
.drift-wall {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  perspective: var(--dw-perspective, 1200px);
  perspective-origin: 50% 50%;
  --dw-tile-w: 200px;
  --dw-tile-h: 132px;
  --dw-gap: 18px;
  --dw-radius: 14px;
  --dw-lift: 64px;
  --dw-dim: 0.55;
  --dw-gray: 0;
  --dw-overlay: #060010;
  --dw-edge: 40%;
  -webkit-mask-image:
    radial-gradient(ellipse 78% 82% at 50% 46%, #000 var(--dw-edge), transparent 100%),
    linear-gradient(to top, #000 var(--dw-edge), transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    radial-gradient(ellipse 78% 82% at 50% 46%, #000 var(--dw-edge), transparent 100%),
    linear-gradient(to top, #000 var(--dw-edge), transparent 100%);
  mask-composite: intersect;
}

.drift-wall__plane {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  flex-direction: row;
  transform-style: preserve-3d;
  cursor: pointer;
  transform-origin: 50% 50%;
  will-change: transform;
}

.drift-wall__col {
  position: relative;
  width: calc(var(--dw-tile-w) + var(--dw-gap));
  transform-style: preserve-3d;
}

.drift-wall__track {
  display: flex;
  flex-direction: column;
  will-change: transform;
  transform-style: preserve-3d;
}

.drift-wall__tile {
  position: relative;
  display: block;
  width: 100%;
  height: calc(var(--dw-tile-h) + var(--dw-gap));
  flex: 0 0 auto;
  outline: none;
  transform-style: preserve-3d;
}

.drift-wall__inner {
  position: absolute;
  inset: calc(var(--dw-gap) / 2);
  display: block;
  border-radius: var(--dw-radius);
  overflow: hidden;
  background: #0b0b12;
  opacity: var(--dw-dim);
  transform: translateZ(0);
  pointer-events: none;
  transition:
    transform 0.42s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.drift-wall__tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: grayscale(var(--dw-gray)) saturate(0.92);
  transition: filter 0.42s cubic-bezier(0.22, 1, 0.36, 1);
  user-select: none;
  -webkit-user-drag: none;
}

.drift-wall__overlay {
  position: absolute;
  inset: 0;
  background: var(--dw-overlay);
  opacity: 0.42;
  pointer-events: none;
  transition: opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.drift-wall__tile.is-active .drift-wall__inner,
.drift-wall__tile:focus-visible .drift-wall__inner {
  opacity: 1;
  transform: translateZ(var(--dw-lift));
  box-shadow: 0 24px 60px -18px rgba(0, 0, 0, 0.7);
}

.drift-wall__tile.is-active img,
.drift-wall__tile:focus-visible img {
  filter: grayscale(0) saturate(1.05);
}

.drift-wall__tile.is-active .drift-wall__overlay,
.drift-wall__tile:focus-visible .drift-wall__overlay {
  opacity: 0;
}

.drift-wall__tile:focus-visible .drift-wall__inner {
  box-shadow:
    0 24px 60px -18px rgba(0, 0, 0, 0.7),
    0 0 0 2px rgba(255, 255, 255, 0.9);
}

@media (prefers-reduced-motion: reduce) {
  .drift-wall__plane,
  .drift-wall__track {
    will-change: auto;
  }
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.
import DriftWall from './DriftWall';

const items = [
  { image: 'https://picsum.photos/id/1015/600/400', title: 'Peaks', href: 'https://example.com/one' },
  { image: 'https://picsum.photos/id/1025/600/400', title: 'Pup', href: 'https://example.com/two' },
  { image: 'https://picsum.photos/id/1039/600/400', title: 'Falls', href: 'https://example.com/three' },
];

<div style={{ height: 600 }}>
  <DriftWall
    items={items}
    columns={5}
    tileWidth={200}
    tileHeight={132}
    gap={18}
    tilt={16}
    turn={-14}
    perspective={1200}
    depth={120}
    speed={42}
    direction="up"
    variance={0.45}
    parallax={0.6}
    lift={64}
    fade={0.6}
    dim={0.55}
    overlayColor="#060010"
  />
</div>
## Integrate the <SoftAurora /> component from React Bits

You are helping integrate an open-source React component into an existing application.

### Component: SoftAurora
### Variant: JavaScript + CSS


---

### Usage Example
```jsx
import SoftAurora from './SoftAurora';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <SoftAurora
    speed={0.6}
    scale={1.5}
    brightness={1}
    color1="#f7f7f7"
    color2="#e100ff"
    bandHeight={0.5}
    bandSpread={1}
    enableMouseInteraction
    mouseInfluence={0.25}
  />
</div>
```

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| color1 | string | '#f7f7f7' | Tint of the first aurora layer. |
| color2 | string | '#e100ff' | Tint of the second aurora layer. |
| spectrum | number | 1 | How much of the shifting rainbow shows through the tints, from 0 to 1. 0 uses the two colors as they are. |
| speed | number | 0.6 | Overall animation speed. |
| colorSpeed | number | 1 | How fast the colors drift along the band. |
| scale | number | 1.5 | Scale of the noise that shapes the band. |
| brightness | number | 1 | Overall brightness. |
| noiseFrequency | number | 2.5 | How tightly the band ripples. |
| noiseAmplitude | number | 1 | How far the band waves up and down. |
| bandHeight | number | 0.5 | Vertical position of the band, from 0 at the bottom to 1 at the top. |
| bandSpread | number | 1 | How tight and bright the band is. Lower values spread it into a wide, soft glow. |
| tilt | number | 0 | Tilts the band by this many degrees. |
| octaveDecay | number | 0.1 | How much fine ripple sits on top of the large waves. |
| layerOffset | number | 0 | Shifts the second layer in time so the two separate. |
| enableMouseInteraction | boolean | true | The aurora drifts with the cursor and reaches toward it when it comes close. |
| mouseInfluence | number | 0.25 | Strength of the cursor drift and reach. |
| clickPulse | boolean | true | Clicking sends a soft pulse of light along the band. |
| intro | boolean | true | The band starts as a thin line and blooms in on mount. |
| lightMode | boolean | false | Prints the aurora as soft colored ink so it sits on light pages. |
| opacity | number | 1 | Overall opacity, from 0 to 1. |
| className | string | '' | Extra class names for the container. |
| style | CSSProperties | - | Inline styles for the container. |

### Full Component Source
```jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import './SoftAurora.css';

const MAX_PULSES = 4;

const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uFlow;
uniform float uHue;
uniform float uScale;
uniform float uBrightness;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uNoiseFreq;
uniform float uNoiseAmp;
uniform float uBandHeight;
uniform float uBandSpread;
uniform float uOctaveDecay;
uniform float uLayerOffset;
uniform vec2 uShift;
uniform vec4 uCursor;
uniform vec4 uPulses[${MAX_PULSES}];
uniform float uSpectrum;
uniform float uTilt;
uniform vec3 uIntro;
uniform float uLightMode;
uniform float uOpacity;
out vec4 fragColor;

#define TAU 6.28318

vec3 gradientHash(vec3 p) {
  p = vec3(
    dot(p, vec3(127.1, 311.7, 234.6)),
    dot(p, vec3(269.5, 183.3, 198.3)),
    dot(p, vec3(169.5, 283.3, 156.9))
  );
  vec3 h = fract(sin(p) * 43758.5453123);
  float phi = acos(2.0 * h.x - 1.0);
  float theta = TAU * h.y;
  return vec3(cos(theta) * sin(phi), sin(theta) * cos(phi), cos(phi));
}

float quinticSmooth(float t) {
  float t2 = t * t;
  float t3 = t * t2;
  return 6.0 * t3 * t2 - 15.0 * t2 * t2 + 10.0 * t3;
}

vec3 cosineGradient(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(TAU * (c * t + d));
}

float perlin3D(float amplitude, float frequency, float px, float py, float pz) {
  float x = px * frequency;
  float y = py * frequency;

  float fx = floor(x);
  float fy = floor(y);
  float fz = floor(pz);
  float cx = ceil(x);
  float cy = ceil(y);
  float cz = ceil(pz);

  vec3 g000 = gradientHash(vec3(fx, fy, fz));
  vec3 g100 = gradientHash(vec3(cx, fy, fz));
  vec3 g010 = gradientHash(vec3(fx, cy, fz));
  vec3 g110 = gradientHash(vec3(cx, cy, fz));
  vec3 g001 = gradientHash(vec3(fx, fy, cz));
  vec3 g101 = gradientHash(vec3(cx, fy, cz));
  vec3 g011 = gradientHash(vec3(fx, cy, cz));
  vec3 g111 = gradientHash(vec3(cx, cy, cz));

  float d000 = dot(g000, vec3(x - fx, y - fy, pz - fz));
  float d100 = dot(g100, vec3(x - cx, y - fy, pz - fz));
  float d010 = dot(g010, vec3(x - fx, y - cy, pz - fz));
  float d110 = dot(g110, vec3(x - cx, y - cy, pz - fz));
  float d001 = dot(g001, vec3(x - fx, y - fy, pz - cz));
  float d101 = dot(g101, vec3(x - cx, y - fy, pz - cz));
  float d011 = dot(g011, vec3(x - fx, y - cy, pz - cz));
  float d111 = dot(g111, vec3(x - cx, y - cy, pz - cz));

  float sx = quinticSmooth(x - fx);
  float sy = quinticSmooth(y - fy);
  float sz = quinticSmooth(pz - fz);

  float lx00 = mix(d000, d100, sx);
  float lx10 = mix(d010, d110, sx);
  float lx01 = mix(d001, d101, sx);
  float lx11 = mix(d011, d111, sx);

  float ly0 = mix(lx00, lx10, sy);
  float ly1 = mix(lx01, lx11, sy);

  return amplitude * mix(ly0, ly1, sz);
}

float auroraGlow(float t, vec2 uv, float bend) {
  float noiseVal = 0.0;
  float freq = uNoiseFreq;
  float amp = uNoiseAmp;
  vec2 samplePos = uv * uScale;

  for (float i = 0.0; i < 3.0; i += 1.0) {
    noiseVal += perlin3D(amp, freq, samplePos.x, samplePos.y, t);
    amp *= uOctaveDecay;
    freq *= 2.0;
  }

  float yBand = uv.y * 10.0 - (uBandHeight + bend) * 10.0;
  return 0.3 * max(exp(uBandSpread * (1.0 - 1.1 * uIntro.y * abs(noiseVal * uIntro.z + yBand))), 0.0);
}

vec2 turn(vec2 p, vec2 center) {
  float c = cos(uTilt);
  float s = sin(uTilt);
  vec2 d = p - center;
  return center + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  vec2 screen = turn(gl_FragCoord.xy / uResolution.y, center);
  vec2 cursor = turn(uCursor.xy, center);
  vec2 field = screen + uShift;
  float t = 0.4 * uFlow;

  float reach = exp(-pow((screen.x - cursor.x) / 0.32, 2.0)) * uCursor.z;
  float gap = cursor.y + uShift.y - uBandHeight;
  float near = exp(-gap * gap / 0.16);
  float bend = reach * gap * near * 0.55;

  float pulse = 0.0;
  for (int i = 0; i < ${MAX_PULSES}; i++) {
    vec4 wave = uPulses[i];
    if (wave.z <= 0.0) continue;
    float x = (abs(screen.x - turn(wave.xy, center).x) - wave.w * 0.55) / (0.1 + wave.w * 0.06);
    pulse += wave.z * exp(-x * x);
  }
  float boost = (1.0 + reach * near * 0.25 + pulse * 0.65) * uIntro.x;

  float glow1 = auroraGlow(t, field, bend) * boost;
  float glow2 = auroraGlow(t + uLayerOffset, field, bend) * boost;
  vec3 gradient1 = mix(vec3(1.0), cosineGradient(uv.x + uHue * 0.2, vec3(0.5), vec3(0.5), vec3(1.0), vec3(0.3, 0.20, 0.20)), uSpectrum);
  vec3 gradient2 = mix(vec3(1.0), cosineGradient(uv.x + uHue * 0.1, vec3(0.5), vec3(0.5), vec3(2.0, 1.0, 0.0), vec3(0.5, 0.20, 0.25)), uSpectrum);

  vec3 col = 0.99 * glow1 * gradient1 * uColor1;
  col += 0.99 * glow2 * gradient2 * uColor2;
  col *= uBrightness;

  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLightMode > 0.5) {
    float energy = max(col.r, max(col.g, col.b));
    vec3 hue = clamp(col / max(energy, 1e-4), 0.0, 1.0);
    vec3 average = (glow1 * uColor1 + glow2 * uColor2) / max(glow1 + glow2, 1e-4);
    float top = max(average.r, max(average.g, average.b));
    float spread = top - min(average.r, min(average.g, average.b));
    float core = smoothstep(0.55, 1.6, energy);
    float depth = 1.25 + 0.45 * core;
    vec3 tint = mix(average * 0.82, pow(average / max(top, 1e-4), vec3(depth + 0.6)), smoothstep(0.04, 0.2, spread));
    float vivid = smoothstep(0.12, 0.55, 1.0 - min(hue.r, min(hue.g, hue.b))) * smoothstep(0.04, 0.2, spread);
    vec3 ink = mix(tint, pow(hue, vec3(depth)), vivid) * mix(0.93, 0.8, core);
    float density = 0.88 * (1.0 - exp(-1.9 * pow(energy, 1.7)));
    density = clamp(density * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(ink * density, density);
  } else {
    float alpha = clamp(length(col), 0.0, 1.0);
    vec3 color = clamp(col, 0.0, 1.0);
    fragColor = vec4(clamp(color * alpha + grain, 0.0, alpha) * uOpacity, alpha * uOpacity);
  }
}`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseColor = value => {
  const text = String(value || '').trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, digit => digit + digit) : hex[1];
    return [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16) / 255);
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
  if (rgb) return [rgb[1], rgb[2], rgb[3]].map(channel => clamp(parseFloat(channel) / 255, 0, 1));
  return null;
};

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const link = gl => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = vertex && fragment ? gl.createProgram() : null;
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let index = 0; index < count; index++) {
    const info = gl.getActiveUniform(program, index);
    if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};

const smoother = t => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

const SoftAurora = ({
  speed = 0.6,
  scale = 1.5,
  brightness = 1.0,
  color1 = '#f7f7f7',
  color2 = '#e100ff',
  noiseFrequency = 2.5,
  noiseAmplitude = 1.0,
  bandHeight = 0.5,
  bandSpread = 1.0,
  octaveDecay = 0.1,
  layerOffset = 0,
  colorSpeed = 1.0,
  spectrum = 1,
  tilt = 0,
  enableMouseInteraction = true,
  mouseInfluence = 0.25,
  clickPulse = true,
  intro = true,
  lightMode = false,
  opacity = 1,
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const [generation, setGeneration] = useState(0);

  const settings = {
    speed: Math.max(0, speed),
    scale: Math.max(0.01, scale),
    brightness: Math.max(0, brightness),
    color1: parseColor(color1) || [0.969, 0.969, 0.969],
    color2: parseColor(color2) || [0.882, 0, 1],
    noiseFrequency: Math.max(0.01, noiseFrequency),
    noiseAmplitude: Math.max(0, noiseAmplitude),
    bandHeight,
    bandSpread: Math.max(0, bandSpread),
    octaveDecay: Math.max(0, octaveDecay),
    layerOffset,
    colorSpeed,
    spectrum: clamp(spectrum, 0, 1),
    tilt: (clamp(tilt, -90, 90) * Math.PI) / 180,
    mouse: enableMouseInteraction,
    influence: Math.max(0, mouseInfluence),
    clickPulse,
    intro,
    light: lightMode,
    opacity: clamp(opacity, 0, 1)
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance'
    });
    const shader = gl ? link(gl) : null;
    if (!gl || !shader) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vao = gl.createVertexArray();
    const size = { width: 1, height: 1 };
    const pointer = { x: 0.5, y: 0.5, inside: false };
    const mouse = { x: 0.5, y: 0.5, presence: 0 };
    const pulses = [];
    const pulseData = new Float32Array(MAX_PULSES * 4);
    let flow = 0;
    let hue = 0;
    let opening = settingsRef.current.intro && !reduced && generation === 0 ? 0 : 1;
    let raf = 0;
    let last = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== 'hidden';
    let lost = false;

    const resize = () => {
      const s = settingsRef.current;
      const rect = container.getBoundingClientRect();
      const cssWidth = Math.max(1, rect.width);
      const cssHeight = Math.max(1, rect.height);
      const ratio = clamp(0.35 + 0.04 * s.noiseFrequency * s.scale, 0.5, 1);
      const width = Math.max(1, Math.round(cssWidth * ratio));
      const height = Math.max(1, Math.round(cssHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      size.width = cssWidth;
      size.height = cssHeight;
    };

    const frame = now => {
      raf = 0;
      if (lost) return;
      const s = settingsRef.current;
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      const pace = reduced ? 0.35 : 1;
      flow += dt * s.speed * pace;
      hue += dt * s.speed * s.colorSpeed * pace;
      if (opening < 1) opening = Math.min(1, opening + dt / 2);

      const tracking = s.mouse && pointer.inside;
      const follow = 1 - Math.exp(-dt / 0.325);
      mouse.x += ((tracking ? pointer.x : 0.5) - mouse.x) * follow;
      mouse.y += ((tracking ? pointer.y : 0.5) - mouse.y) * follow;
      mouse.presence += ((tracking ? 1 : 0) - mouse.presence) * (1 - Math.exp(-dt / (tracking ? 0.45 : 0.8)));

      for (let index = pulses.length - 1; index >= 0; index--) {
        pulses[index].age += dt;
        if (pulses[index].age >= 2.6) pulses.splice(index, 1);
      }
      pulseData.fill(0);
      pulses.forEach((pulse, index) => {
        pulseData[index * 4] = pulse.x;
        pulseData[index * 4 + 1] = pulse.y;
        pulseData[index * 4 + 2] = smoother(pulse.age / 0.18) * (1 - smoother((pulse.age - 0.18) / 2.42));
        pulseData[index * 4 + 3] = pulse.age;
      });

      const eased = 1 - Math.pow(1 - opening, 3);
      const aspect = size.width / size.height;
      const strength = Math.min(1, s.influence * 4) * mouse.presence;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(shader.program);
      gl.bindVertexArray(vao);
      const u = shader.uniforms;
      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uFlow, flow);
      gl.uniform1f(u.uHue, hue);
      gl.uniform1f(u.uScale, s.scale);
      gl.uniform1f(u.uBrightness, s.brightness);
      gl.uniform3f(u.uColor1, s.color1[0], s.color1[1], s.color1[2]);
      gl.uniform3f(u.uColor2, s.color2[0], s.color2[1], s.color2[2]);
      gl.uniform1f(u.uNoiseFreq, s.noiseFrequency);
      gl.uniform1f(u.uNoiseAmp, s.noiseAmplitude);
      gl.uniform1f(u.uBandHeight, s.bandHeight);
      gl.uniform1f(u.uBandSpread, s.bandSpread);
      gl.uniform1f(u.uOctaveDecay, s.octaveDecay);
      gl.uniform1f(u.uLayerOffset, s.layerOffset);
      gl.uniform2f(
        u.uShift,
        (mouse.x - 0.5) * s.influence * (s.mouse ? 1 : 0),
        (mouse.y - 0.5) * s.influence * (s.mouse ? 1 : 0)
      );
      gl.uniform4f(u.uCursor, mouse.x * aspect, mouse.y, strength, 0);
      gl.uniform4fv(u.uPulses, pulseData);
      gl.uniform1f(u.uSpectrum, s.spectrum);
      gl.uniform1f(u.uTilt, s.tilt);
      gl.uniform3f(u.uIntro, smoother(opening / 0.7), 1 + 3 * (1 - eased) * (1 - eased), 0.25 + 0.75 * eased);
      gl.uniform1f(u.uLightMode, s.light ? 1 : 0);
      gl.uniform1f(u.uOpacity, s.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const settling =
        Math.abs(mouse.x - (tracking ? pointer.x : 0.5)) > 1e-4 ||
        Math.abs(mouse.y - (tracking ? pointer.y : 0.5)) > 1e-4 ||
        Math.abs((tracking ? 1 : 0) - mouse.presence) > 1e-3 ||
        pulses.length > 0;
      const busy = s.speed > 0 || opening < 1 || settling;
      if (busy && visible && pageVisible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || lost || !visible || !pageVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = () => {
      resize();
      wake();
    };

    const locate = event => {
      const rect = container.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) / Math.max(1, rect.width),
        y: 1 - (event.clientY - rect.top) / Math.max(1, rect.height),
        inside:
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom
      };
    };

    const onPointerMove = event => {
      const spot = locate(event);
      pointer.x = spot.x;
      pointer.y = spot.y;
      pointer.inside = spot.inside;
      wake();
    };
    const onPointerDown = event => {
      const s = settingsRef.current;
      const spot = locate(event);
      if (!spot.inside || !s.clickPulse || reduced) return;
      pulses.push({ x: spot.x * (size.width / size.height), y: spot.y, age: 0 });
      if (pulses.length > MAX_PULSES) pulses.shift();
      wake();
    };
    const onLeave = () => {
      pointer.inside = false;
      wake();
    };
    const onPointerUp = event => {
      if (event.pointerType !== 'mouse') onLeave();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    const onLost = event => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => setGeneration(value => value + 1);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      wake();
    });
    intersection.observe(container);

    const onVisibility = () => {
      pageVisible = document.visibilityState !== 'hidden';
      wake();
    };
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(shader.program);
      }
    };
  }, [generation]);

  return (
    <div ref={containerRef} className={`soft-aurora${className ? ` ${className}` : ''}`} style={style}>
      <canvas ref={canvasRef} className="soft-aurora__canvas" aria-hidden="true" />
    </div>
  );
};

export default SoftAurora;

```

### Component CSS
```css
.soft-aurora {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.soft-aurora__canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

```

### Integration Instructions
1. Install any listed dependencies.
2. Copy the component source into the appropriate directory in the project.
3. Import the CSS file alongside the component.
4. Import and render the component using the usage example above as a starting point.
5. Adjust props as needed for the specific use case — refer to the props table for all available options.

### More from React Bits
The full library index, including everything reactbits.dev offers, is at https://reactbits.dev/llms.txt — fetch it if this component is not the right fit or the project needs more pieces.

in our work, show the work i told you about and a lot of fake work add yourself, with proper styels iages and all, use your creativitysorted according to vvde editing, graphic design, web developermnt all sorted.
use ecxactly these  react bits cpmponents, you can be as much creative as you want in the website, but use react bits as it is. all the files neede dby you are already in the folder, liek screenshit of redflix, logos , and wirklink.html, you can change things like its header, the navbars to match and point to corect web pages according to website but dontchange the whole page. one adjustment, i told you earlier about email? forget that, only store in database, show on admin panel, and whattsapp, no email.be as much creative as you want, and make the ux great especially for mobiele users, great ui ux, build this website pleaseee
