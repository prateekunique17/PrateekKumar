import { motion } from 'framer-motion';

/**
 * Hand-drawn ink underline that sketches itself into view.
 */
export function HandDrawnUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      aria-hidden="true"
      className={`w-full h-3 overflow-visible ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M2 9.5C52 3.5 138 2.5 218 8.5"
        stroke="var(--accent-highlight)"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 12.2C74 8.2 152 7.5 204 11.2"
        stroke="var(--accent-highlight)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.6"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.7 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Small hand-drawn curved arrow for handwritten margin annotations.
 */
export function HandDrawnArrow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 56 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M4 28C16 26 32 18 46 8"
        stroke="var(--accent-highlight)"
        strokeWidth="1.7"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7, delay: 0.2 }}
      />
      <motion.path
        d="M37 7.5L47.5 7L44.5 17"
        stroke="var(--accent-highlight)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.4, delay: 0.7 }}
      />
    </svg>
  );
}

/**
 * Subtle hand-drawn four-point ink star flourish next to section headings.
 */
export function SectionSparkle({ className = '' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M16 3C16.5 11.5 20.5 15.5 29 16C20.5 16.5 16.5 20.5 16 29C15.5 20.5 11.5 16.5 3 16C11.5 15.5 15.5 11.5 16 3Z"
        stroke="var(--accent-highlight)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="var(--accent-highlight)"
        fillOpacity="0.16"
        initial={{ scale: 0.7, opacity: 0, rotate: -15 }}
        whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Hero Illustration: Editorial "Builder's Drafting Folio & Astrolabe" —
 * an architectural sketchbook & wireframe board, drafting compass, stacked books,
 * botanical sprig, orbiting astrolabe ring, and gliding paper plane.
 */
export function HeroDeskIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="relative w-full select-none"
    >
      <svg
        viewBox="0 0 520 440"
        fill="none"
        role="img"
        aria-label="Editorial illustration of an architectural drafting board, product wireframe, drafting compass, stacked books, and orbiting astrolabe"
        className="w-full h-auto max-w-[540px] mx-auto overflow-visible"
      >
        {/* Outer Editorial Astrolabe Ring (slow, calm rotation) */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '264px', originY: '215px' }}
        >
          <circle
            cx="264"
            cy="215"
            r="176"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
            strokeDasharray="4 7"
          />
          <circle
            cx="264"
            cy="39"
            r="4.5"
            fill="var(--accent-highlight)"
            stroke="var(--text-primary)"
            strokeWidth="1.4"
          />
          <circle
            cx="440"
            cy="215"
            r="3.5"
            fill="var(--bg-card)"
            stroke="var(--accent-highlight)"
            strokeWidth="1.5"
          />
          <circle
            cx="88"
            cy="215"
            r="3.5"
            fill="var(--bg-card)"
            stroke="var(--accent-highlight)"
            strokeWidth="1.5"
          />
        </motion.g>

        {/* Soft Parchment Aura */}
        <circle
          cx="264"
          cy="215"
          r="150"
          fill="var(--bg-secondary)"
          fillOpacity="0.6"
        />

        {/* Tilted Backing Folio Sheet */}
        <g transform="rotate(-4 260 220)">
          <rect
            x="118"
            y="84"
            width="286"
            height="244"
            rx="4"
            fill="var(--bg-main)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
        </g>

        {/* Main Drafting Board / Product Canvas */}
        <g>
          <rect
            x="114"
            y="76"
            width="292"
            height="250"
            rx="4"
            fill="var(--bg-card)"
            stroke="var(--text-primary)"
            strokeWidth="1.9"
          />
          {/* Corner Brass Pins */}
          <circle cx="128" cy="90" r="3" fill="var(--accent-highlight)" stroke="var(--text-primary)" strokeWidth="1.2" />
          <circle cx="392" cy="90" r="3" fill="var(--accent-highlight)" stroke="var(--text-primary)" strokeWidth="1.2" />
          <circle cx="128" cy="312" r="3" fill="var(--accent-highlight)" stroke="var(--text-primary)" strokeWidth="1.2" />
          <circle cx="392" cy="312" r="3" fill="var(--accent-highlight)" stroke="var(--text-primary)" strokeWidth="1.2" />

          {/* Header Bar Inside Canvas */}
          <path
            d="M142 104H378"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
          />
          <rect
            x="144"
            y="88"
            width="54"
            height="8"
            rx="2"
            fill="var(--accent-highlight)"
            fillOpacity="0.45"
          />
          <circle cx="362" cy="92" r="3" fill="var(--accent-secondary)" />
          <circle cx="372" cy="92" r="3" fill="var(--accent-highlight)" />

          {/* Left Wireframe Panel inside Board */}
          <rect
            x="144"
            y="120"
            width="116"
            height="86"
            rx="3"
            fill="var(--bg-main)"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
          <path
            d="M156 136H226M156 148H206M156 160H242"
            stroke="var(--text-primary)"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <rect
            x="156"
            y="174"
            width="44"
            height="18"
            rx="2"
            fill="var(--accent-highlight)"
            fillOpacity="0.45"
            stroke="var(--text-primary)"
            strokeWidth="1.3"
          />
          <rect
            x="208"
            y="174"
            width="36"
            height="18"
            rx="2"
            fill="var(--bg-card)"
            stroke="var(--text-primary)"
            strokeWidth="1.3"
          />

          {/* Right Connected AI / System Nodes inside Board */}
          <g>
            <motion.path
              d="M294 148L342 134M294 148L344 176M342 134L344 176"
              stroke="var(--accent-highlight)"
              strokeWidth="1.6"
              strokeDasharray="3 3"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle
              cx="294"
              cy="148"
              r="14"
              fill="var(--bg-secondary)"
              stroke="var(--text-primary)"
              strokeWidth="1.6"
            />
            <circle cx="294" cy="148" r="5" fill="var(--accent-highlight)" />

            <circle
              cx="346"
              cy="134"
              r="11"
              fill="var(--bg-main)"
              stroke="var(--text-primary)"
              strokeWidth="1.5"
            />
            <circle
              cx="346"
              cy="178"
              r="11"
              fill="var(--accent-highlight)"
              fillOpacity="0.35"
              stroke="var(--text-primary)"
              strokeWidth="1.5"
            />
          </g>

          {/* Bottom Sketch Curve / Growth Graph inside Board */}
          <rect
            x="144"
            y="222"
            width="232"
            height="74"
            rx="3"
            fill="var(--bg-main)"
            fillOpacity="0.7"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
          />
          <path
            d="M162 276C194 274 214 252 246 254C278 256 296 234 354 234"
            stroke="var(--accent-highlight)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="246" cy="254" r="4" fill="var(--bg-card)" stroke="var(--text-primary)" strokeWidth="1.5" />
          <circle cx="354" cy="234" r="4.5" fill="var(--accent-highlight)" stroke="var(--text-primary)" strokeWidth="1.5" />
        </g>

        {/* Floating Paper Plane & Flight Trail at Top Right */}
        <motion.g
          animate={{ y: [0, -7, 0], x: [0, 3, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M366 96C386 84 404 74 420 66"
            stroke="var(--accent-highlight)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <path
            d="M412 56L458 46L432 82L424 67L412 56Z"
            fill="var(--bg-card)"
            stroke="var(--text-primary)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M458 46L424 67"
            stroke="var(--accent-highlight)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Drafting Compass Overlapping Bottom-Left */}
        <g transform="rotate(-14 114 316)">
          <circle
            cx="114"
            cy="264"
            r="8"
            fill="var(--accent-highlight)"
            fillOpacity="0.55"
            stroke="var(--text-primary)"
            strokeWidth="1.7"
          />
          <path
            d="M110 271L88 358M118 271L140 358"
            stroke="var(--text-primary)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M95 322C106 327 122 327 133 322"
            stroke="var(--accent-highlight)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Stacked Hardcover Books at Bottom-Right */}
        <g>
          <rect
            x="344"
            y="340"
            width="108"
            height="24"
            rx="2"
            fill="var(--bg-card)"
            stroke="var(--text-primary)"
            strokeWidth="1.8"
          />
          <path d="M358 352H438" stroke="var(--accent-highlight)" strokeWidth="1.7" strokeLinecap="round" />
          <rect
            x="356"
            y="318"
            width="92"
            height="22"
            rx="2"
            fill="var(--accent-secondary)"
            fillOpacity="0.4"
            stroke="var(--text-primary)"
            strokeWidth="1.8"
          />
          <rect
            x="368"
            y="298"
            width="74"
            height="20"
            rx="2"
            fill="var(--accent-highlight)"
            fillOpacity="0.45"
            stroke="var(--text-primary)"
            strokeWidth="1.8"
          />
        </g>

        {/* Botanical Laurel Sprig at Bottom Center-Left */}
        <motion.g
          animate={{ rotate: [-1.2, 1.4, -1.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '180px', originY: '364px' }}
        >
          <path
            d="M174 364C202 358 230 358 258 364"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M196 360C194 348 202 342 212 346C208 356 202 360 196 360Z"
            fill="var(--accent-secondary)"
            fillOpacity="0.42"
            stroke="var(--text-primary)"
            strokeWidth="1.4"
          />
          <path
            d="M222 359C224 347 234 344 242 350C235 358 228 360 222 359Z"
            fill="var(--accent-highlight)"
            fillOpacity="0.45"
            stroke="var(--text-primary)"
            strokeWidth="1.4"
          />
        </motion.g>

        {/* Subtle Architectural Baseline */}
        <path
          d="M66 365H466"
          stroke="var(--text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

/**
 * About Section Illustration: Open sketchbook, fountain pen, and compass doodle.
 */
export function AboutNotebookIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      whileHover={{ rotate: -1, scale: 1.02 }}
      className="select-none"
    >
      <svg
        viewBox="0 0 280 180"
        fill="none"
        role="img"
        aria-label="Illustration of an open notebook and fountain pen"
        className="w-full max-w-[260px] h-auto"
      >
        {/* Left & Right notebook pages */}
        <path
          d="M26 36C62 28 106 32 134 44V152C104 140 62 136 26 144V36Z"
          fill="var(--bg-card)"
          stroke="var(--text-primary)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M242 36C206 28 162 32 134 44V152C164 140 206 136 242 144V36Z"
          fill="var(--bg-card)"
          stroke="var(--text-primary)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Bookmark ribbon */}
        <path
          d="M122 146V170L128 164L134 170V149"
          fill="var(--accent-highlight)"
          fillOpacity="0.6"
          stroke="var(--text-primary)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Sketch lines on left page */}
        <path
          d="M44 58H110M44 72H96M44 86H104"
          stroke="var(--text-primary)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="44"
          y="98"
          width="58"
          height="28"
          rx="2"
          fill="var(--accent-highlight)"
          fillOpacity="0.22"
          stroke="var(--accent-highlight)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        {/* Diagram nodes on right page */}
        <circle
          cx="172"
          cy="74"
          r="11"
          fill="var(--accent-secondary)"
          fillOpacity="0.3"
          stroke="var(--text-primary)"
          strokeWidth="1.5"
        />
        <circle
          cx="212"
          cy="94"
          r="11"
          fill="var(--accent-highlight)"
          fillOpacity="0.35"
          stroke="var(--text-primary)"
          strokeWidth="1.5"
        />
        <path
          d="M182 79L202 89"
          stroke="var(--text-primary)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        <path
          d="M154 122H224"
          stroke="var(--text-primary)"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Fountain Pen resting diagonally */}
        <g transform="rotate(-18 228 106)">
          <rect
            x="222"
            y="48"
            width="10"
            height="72"
            rx="3"
            fill="var(--text-primary)"
            stroke="var(--text-primary)"
            strokeWidth="1.4"
          />
          <path
            d="M222 120L227 136L232 120Z"
            fill="var(--accent-highlight)"
            stroke="var(--text-primary)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </motion.div>
  );
}

/**
 * Custom editorial vignette illustration per project card.
 */
export function ProjectVignette({ projectId }) {
  if (projectId === 'gap2growth') {
    return (
      <svg
        viewBox="0 0 120 72"
        fill="none"
        aria-hidden="true"
        className="w-24 h-14 shrink-0"
      >
        {/* Winding career roadmap path & milestones */}
        <path
          d="M12 58C30 58 34 38 56 38C78 38 78 18 104 16"
          stroke="var(--accent-highlight)"
          strokeWidth="2"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <circle
          cx="12"
          cy="58"
          r="5"
          fill="var(--bg-card)"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
        />
        <circle
          cx="56"
          cy="38"
          r="5"
          fill="var(--accent-secondary)"
          fillOpacity="0.5"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
        />
        {/* Flag at goal */}
        <path
          d="M104 54V14L116 20L104 26"
          fill="var(--accent-highlight)"
          fillOpacity="0.45"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (projectId === 'mediqueue') {
    return (
      <svg
        viewBox="0 0 120 72"
        fill="none"
        aria-hidden="true"
        className="w-24 h-14 shrink-0"
      >
        {/* Clinic queue cards & heartbeat pulse */}
        <rect
          x="14"
          y="14"
          width="48"
          height="42"
          rx="3"
          fill="var(--bg-card)"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
        />
        <path
          d="M24 34H34L39 24L45 44L50 34H54"
          stroke="var(--accent-highlight)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hospital pin */}
        <path
          d="M88 18C79 18 73 24 73 32C73 43 88 56 88 56C88 56 103 43 103 32C103 24 97 18 88 18Z"
          fill="var(--accent-secondary)"
          fillOpacity="0.35"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
        />
        <path
          d="M88 26V36M83 31H93"
          stroke="var(--text-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      aria-hidden="true"
      className="w-24 h-14 shrink-0"
    >
      {/* Monager: Desk screen + Pocket phone + rising savings coin */}
      <rect
        x="14"
        y="16"
        width="56"
        height="38"
        rx="3"
        fill="var(--bg-card)"
        stroke="var(--text-primary)"
        strokeWidth="1.6"
      />
      <path
        d="M24 44L34 34L44 38L58 24"
        stroke="var(--accent-highlight)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="78"
        y="22"
        width="24"
        height="40"
        rx="3"
        fill="var(--accent-secondary)"
        fillOpacity="0.35"
        stroke="var(--text-primary)"
        strokeWidth="1.6"
      />
      <circle
        cx="90"
        cy="38"
        r="5.5"
        fill="var(--accent-highlight)"
        fillOpacity="0.55"
        stroke="var(--text-primary)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/**
 * Contact Section Illustration: Friendly paper plane with flight arc.
 */
export function ContactPaperPlaneIllustration() {
  return (
    <motion.div
      whileHover={{ x: 6, y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="inline-block select-none"
    >
      <svg
        viewBox="0 0 160 72"
        fill="none"
        aria-hidden="true"
        className="w-36 h-16"
      >
        <motion.path
          d="M8 54C36 58 66 44 92 26"
          stroke="var(--accent-highlight)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        />
        <path
          d="M96 24L148 12L118 50L110 34L96 24Z"
          fill="var(--bg-main)"
          stroke="var(--text-primary)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M148 12L110 34"
          stroke="var(--accent-highlight)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
