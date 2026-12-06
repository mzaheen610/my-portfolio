import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero content-width" id="hero">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Robotics · AI · Embedded Systems
      </motion.p>
      <div className="hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          <h1>Building intelligent systems that meet the real world.</h1>
          <p className="hero-copy">
            I&apos;m Mohammed Zaheen, a Cyber Physical Systems graduate student at IIT
            Kharagpur. I build dependable perception, autonomy, and edge-AI
            systems—from sensor fusion to real-time embedded software.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              Explore selected work <span>↓</span>
            </a>
            <a
              className="text-link"
              href="/resumes/zaheen_robotics_engineer_2026%20(1).pdf"
              target="_blank"
              rel="noreferrer"
            >
              View résumé ↗
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18 }}
        >
          <svg
            className="hero-illustration"
            viewBox="0 0 520 456"
            role="img"
            aria-labelledby="autonomy-title autonomy-description"
          >
            <title id="autonomy-title">Autonomous robotics system pipeline</title>
            <desc id="autonomy-description">
              LiDAR, camera, and IMU data flow into an edge computer running ROS 2,
              then produce a navigation and motion plan.
            </desc>
            <defs>
              <linearGradient id="hero-background" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#152b24" />
                <stop offset="100%" stopColor="#203a31" />
              </linearGradient>
              <linearGradient id="hero-output" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d8eddf" />
                <stop offset="100%" stopColor="#a9cdb7" />
              </linearGradient>
              <pattern id="hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0V32" fill="none" stroke="#d8eddf" strokeOpacity=".045" />
              </pattern>
              <marker
                id="hero-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3.5"
                orient="auto"
              >
                <path d="M0 0L7 3.5L0 7Z" fill="#e69a68" />
              </marker>
            </defs>
            <rect width="520" height="456" rx="28" fill="url(#hero-background)" />
            <rect width="520" height="456" rx="28" fill="url(#hero-grid)" />
            <circle cx="475" cy="72" r="95" fill="#7fae98" fillOpacity=".08" />

            <circle cx="34" cy="42" r="5" fill="#e69a68" />
            <text x="49" y="46" className="hero-svg-kicker">AUTONOMY PIPELINE</text>
            <text x="484" y="46" textAnchor="end" className="hero-svg-index">SYSTEM 01</text>

            <text x="28" y="91" className="hero-svg-label">SENSORS</text>
            <text x="194" y="111" className="hero-svg-label">EDGE COMPUTE</text>
            <text x="385" y="140" className="hero-svg-label">OUTPUT</text>

            <g fill="#203a31" stroke="#537064" strokeOpacity=".65">
              <rect x="28" y="111" width="132" height="54" rx="12" />
              <rect x="28" y="180" width="132" height="54" rx="12" />
              <rect x="28" y="249" width="132" height="54" rx="12" />
            </g>
            <g fill="none" stroke="#e69a68" strokeWidth="1.8">
              <path d="M42 138h20m-17-6h14m-11-6h8" />
              <circle cx="52" cy="207" r="10" />
              <circle cx="52" cy="207" r="4" />
              <path d="M47 274v20m-8-10h16m-13-7 10 14m0-14-10 14" />
            </g>
            <g className="hero-svg-sensor">
              <text x="73" y="135">LiDAR</text>
              <text x="73" y="151">POINT CLOUD</text>
              <text x="73" y="204">CAMERA</text>
              <text x="73" y="220">VISION</text>
              <text x="73" y="273">IMU</text>
              <text x="73" y="289">MOTION</text>
            </g>

            <g
              fill="none"
              stroke="#e69a68"
              strokeOpacity=".8"
              strokeWidth="1.7"
              markerEnd="url(#hero-arrow)"
            >
              <path d="M160 138h20q10 0 10 10v35h5" />
              <path d="M160 207h35" />
              <path d="M160 276h20q10 0 10-10v-35h5" />
            </g>
            <rect
              x="195"
              y="126"
              width="160"
              height="158"
              rx="20"
              fill="#f3f2e9"
            />
            <rect x="211" y="142" width="36" height="36" rx="10" fill="#dcebe0" />
            <g fill="none" stroke="#315e50" strokeWidth="1.6">
              <rect x="221" y="152" width="16" height="16" rx="3" />
              <path d="M225 148v4m8-4v4m-8 20v4m8-4v4m-20-16h4m-4 8h4m16-8h4m-4 8h4" />
            </g>
            <text x="211" y="202" className="hero-svg-compute-label">FUSION + SLAM</text>
            <text x="211" y="239" className="hero-svg-ros">ROS 2</text>
            <path d="M211 252h128" stroke="#c6d5ca" />
            <text x="211" y="270" className="hero-svg-compute-foot">LOCALIZE · PLAN</text>

            <path
              d="M355 205h30"
              fill="none"
              stroke="#e69a68"
              strokeWidth="2"
              markerEnd="url(#hero-arrow)"
            />
            <rect x="388" y="158" width="104" height="112" rx="18" fill="url(#hero-output)" />
            <g fill="none" stroke="#315e50" strokeWidth="2">
              <path d="M419 201h42l-5-17h-32z" />
              <circle cx="424" cy="207" r="4" fill="#315e50" />
              <circle cx="456" cy="207" r="4" fill="#315e50" />
              <path d="M440 184v-8m-7 0h14" />
            </g>
            <text x="440" y="232" textAnchor="middle" className="hero-svg-output">NAV2</text>
            <text x="440" y="249" textAnchor="middle" className="hero-svg-output-sub">MOTION PLAN</text>

            <path d="M30 331h460" stroke="#668477" strokeOpacity=".45" />
            <g className="hero-svg-step">
              <circle cx="52" cy="370" r="14" fill="#e69a68" />
              <text x="52" y="374" textAnchor="middle" className="hero-svg-step-number">01</text>
              <text x="76" y="374">PERCEIVE</text>
              <circle cx="211" cy="370" r="14" fill="#e69a68" />
              <text x="211" y="374" textAnchor="middle" className="hero-svg-step-number">02</text>
              <text x="235" y="374">LOCALIZE</text>
              <circle cx="370" cy="370" r="14" fill="#e69a68" />
              <text x="370" y="374" textAnchor="middle" className="hero-svg-step-number">03</text>
              <text x="394" y="374">ACT</text>
            </g>
            <text x="30" y="424" className="hero-svg-footer">SENSORS IN</text>
            <text x="490" y="424" textAnchor="end" className="hero-svg-footer">DECISIONS OUT</text>
          </svg>
        </motion.div>
      </div>
      <div className="capabilities">
        <span>ROS 2 &amp; SLAM</span>
        <span>Computer Vision</span>
        <span>Edge ML</span>
        <span>Real-time Systems</span>
      </div>
    </section>
  );
}
