export const projects = [
  {
    id: 2,
    slug: "image-compression-svd",
    name: "Image Compression using SVD",
    description:
      "Applied Singular Value Decomposition for efficient grayscale image compression with minimal quality loss.",
    longDescription:
      "A machine learning and linear algebra project that compresses images using SVD while balancing reconstruction quality and size reduction.",
    highlights: [
      "Implemented SVD-based compression pipeline in Python",
      "Analyzed quality-size tradeoff across rank values",
      "Visualized output quality with reproducible experiments",
    ],
    techStack: ["Python", "NumPy", "OpenCV", "Matplotlib", "Scikit-learn"],
    github: "#",
    demo: null,
    image: "/images/svd_original_image.png",
    gallery: [
      { image: "/images/svd_compresed_50components.png", alt: "Image reconstructed with 50 SVD components" },
      { image: "/images/svd_compressed_10_rank.png", alt: "Image reconstructed with rank-10 SVD" },
    ],
    category: "ml",
    source: "Portfolio",
  },
  {
    id: 3,
    slug: "shoplinky-virtual-product-placement",
    name: "ShopLinky Virtual Product Placement",
    description:
      "A computer vision pipeline that places virtual products into real scenes for interactive retail previews.",
    longDescription:
      "Developed a virtual placement workflow for product visualization in real-world environments, focusing on alignment quality and visual realism for e-commerce use cases.",
    highlights: [
      "Designed object placement and alignment workflows",
      "Improved consistency of product placement across scenes",
      "Supported interactive ad and retail preview use cases",
    ],
    techStack: ["Python", "OpenCV", "Computer Vision", "Image Processing"],
    github: "#",
    demo: "https://ai.shoplinky.com/studio",
    image: "/images/shoplinky_virtual_product_placement.png",
    category: "cv",
    source: "Portfolio + Resume",
  },
  {
    id: 4,
    slug: "virtual-product-placement-scene-mapping",
    name: "Virtual Product Placement - Scene Mapping",
    description:
      "A scene-mapping experiment for perspective-aware virtual product placement.",
    longDescription:
      "Implemented scene-aware placement for tabletop contexts with geometric transforms and calibration to improve realism in generated previews.",
    highlights: [
      "Perspective-aware product placement",
      "Scene calibration and transform refinement",
      "Improved realism for generated visualization outputs",
    ],
    techStack: ["Python", "OpenCV", "Geometry", "Image Processing"],
    github: "#",
    demo: null,
    image: "/images/virtual_product_placement_can_on_table.png",
    category: "cv",
    source: "Portfolio",
  },
  {
    id: 5,
    slug: "barn-challenge-rl-ppo-training",
    name: "BARN Challenge RL PPO Training",
    description:
      "A reinforcement learning setup for robot navigation using PPO in cluttered environments.",
    longDescription:
      "Trained and evaluated a PPO-based navigation policy for obstacle-rich robotics benchmarks with focus on reward shaping and policy stability.",
    highlights: [
      "PPO training for cluttered navigation maps",
      "Reward shaping for stable policy updates",
      "Benchmark-style evaluation under varied map conditions",
    ],
    techStack: ["Python", "Reinforcement Learning", "PPO", "Simulation"],
    github: "#",
    demo: null,
    image: "/images/icra_BARN_challenge_RL_PPO_training.png",
    category: "robotics",
    source: "Portfolio",
  },
  {
    id: 7,
    slug: "quanser-qbot-remote-control",
    name: "Quanser QBot Platform – Remote Robot Control and Sensor Integration",
    description:
      "A Python client-server system for remotely driving the Quanser QBot and monitoring its onboard camera and LiDAR.",
    longDescription:
      "Built a TCP/IP client-server controller that lets an operator drive the Quanser QBot from a laptop with WASD keyboard input. NumPy-based forward and rotational velocity commands are sent through Quanser's QBotPlatformDriver API using read_write_std(), with a watchdog emergency stop. Integrated the onboard Intel RealSense D435 video stream and captured 360-degree LiDAR distance and angle measurements through QBotPlatformLidar for remote perception.",
    highlights: [
      "Controlled differential-drive motion with QBotPlatformDriver and NumPy velocity commands",
      "Implemented continuous WASD command transmission over TCP/IP",
      "Added watchdog-based emergency stop behavior",
      "Streamed Intel RealSense D435 video and acquired 360-degree LiDAR measurements",
    ],
    techStack: [
      "Python",
      "NumPy",
      "TCP/IP",
      "Quanser QBot Platform API",
      "Intel RealSense D435",
      "LiDAR",
      "Differential Drive",
    ],
    github: "#",
    demo: null,
    image: "/images/quanser_qbot.jpg",
    category: "robotics",
    source: "Portfolio",
  },
  {
    id: 8,
    slug: "drywall-qa-prompted-segmentation",
    name: "Prompted Segmentation for Drywall QA",
    description:
      "Fine-tuned YOLOE segmentation for drywall taping-area and crack detection with prompt-based outputs.",
    longDescription:
      "Built an end-to-end drywall quality assessment pipeline by combining datasets, generating segmentation masks, fine-tuning YOLOE-26s-seg, and evaluating per-prompt IoU and Dice metrics.",
    highlights: [
      "Merged two datasets into a clean segmentation training set",
      "Fine-tuned YOLOE-26s-seg with prompt classes: taping-area and crack",
      "Generated binary masks and evaluated mIoU and Dice per prompt",
    ],
    techStack: ["Python", "YOLOE", "Ultralytics", "OpenCV", "Roboflow", "GroundedSAM"],
    github: "#",
    demo: null,
    image: "/images/visual_results.png",
    category: "cv",
    source: "Notebook Project",
  },
  {
    id: 9,
    slug: "rtos-distributed-digital-twin",
    name: "RTOS-Based Distributed Digital Twin",
    description:
      "A cyber-physical digital twin for an industrial temperature chamber using RTOS and distributed telemetry.",
    longDescription:
      "Developed a distributed digital twin architecture using Raspberry Pi, ESP8266, and remote services with deterministic task scheduling and real-time telemetry over TCP/IP and MQTT.",
    highlights: [
      "Built cyber-physical twin of an industrial chamber",
      "Implemented FreeRTOS scheduling for acquisition and control",
      "Streamed telemetry over MQTT and TCP/IP with robust HAL support",
    ],
    techStack: ["FreeRTOS", "C", "Raspberry Pi", "ESP8266", "MQTT", "TCP/IP"],
    github: "#",
    demo: null,
    image: "/images/digital_twin.jpg",
    category: "embedded",
    source: "Resume",
  },
  {
    id: 10,
    slug: "multimodal-sensor-fusion-autonomous-navigation",
    name: "Multimodal Sensor Fusion Based Autonomous Navigation System",
    description:
      "ROS 2 navigation system combining LiDAR-IMU sensor fusion and SLAM for robust localization and mapping.",
    longDescription:
      "Consolidated sensor-fusion navigation work into one canonical project: LiDAR-IMU EKF state estimation, SLAM toolbox mapping, and embedded deployment tuning for real-time operation.",
    highlights: [
      "LiDAR-IMU EKF with low-latency state estimation",
      "SLAM toolbox and occupancy grid mapping integration",
      "Embedded deployment optimization under CPU and memory constraints",
    ],
    techStack: ["ROS 2", "C++", "Python", "SLAM", "EKF", "Raspberry Pi"],
    github: "#",
    demo: null,
    image: "/images/lidar_IMU_camera_latest.png",
    video: "/images/slam_video_optimized.mp4",
    gallery: [
      { image: "/images/sensor_fusion_hardware_setup.jpeg", alt: "LiDAR sensor fusion rover hardware setup" },
    ],
    category: "robotics",
    source: "Resume",
  },
  {
    id: 11,
    slug: "fir-filter-atmega32",
    name: "FIR Filter Implementation on ATmega32",
    description:
      "Designed and deployed an FIR low-pass filter on ATmega32 with real-time hardware validation.",
    longDescription:
      "Designed FIR filters in MATLAB and implemented them in embedded C on ATmega32, then analyzed runtime and signal behavior through oscilloscope-based hardware testing.",
    highlights: [
      "Designed FIR filter in MATLAB toolchain",
      "Deployed Embedded C implementation to ATmega32",
      "Validated signal response with oscilloscope measurements",
    ],
    techStack: ["Embedded C", "MATLAB", "ATmega32", "Microchip Studio"],
    github: "#",
    demo: null,
    image: "/images/hardware_setup.jpeg",
    category: "embedded",
    source: "Resume",
  },
  {
    id: 12,
    slug: "rag-system-llamaindex-ollama",
    name: "Retrieval-Augmented Generation (RAG) System",
    description:
      "A local RAG pipeline for querying PDF knowledge bases with semantic retrieval and context-aware responses.",
    longDescription:
      "Built a Python RAG application with LlamaIndex, Ollama, and ChromaDB to support natural-language Q&A over document corpora with optimized retrieval quality.",
    highlights: [
      "Document indexing and chunking pipeline for PDF knowledge bases",
      "Semantic search with vector embeddings in ChromaDB",
      "Context-aware local inference using Ollama-hosted LLM",
    ],
    techStack: ["Python", "LlamaIndex", "Ollama", "ChromaDB", "RAG"],
    github: "#",
    demo: null,
    image: "/images/rag_system.webp",
    category: "ai",
    source: "Resume",
  },
  {
    id: 13,
    slug: "q-learning-grid-world",
    name: "Q-Learning Agent on an NxN Grid World",
    description:
      "A reinforcement learning agent for stochastic pathfinding with configurable training hyperparameters.",
    longDescription:
      "Implemented Q-learning in a grid world environment and built CLI-based controls to study convergence and policy behavior across learning-rate and exploration settings.",
    highlights: [
      "Q-table updates with Bellman optimality equation",
      "Convergence validation in under controlled episodes",
      "CLI tooling for hyperparameter experiments",
    ],
    techStack: ["Python", "Gymnasium", "Reinforcement Learning", "Q-Learning"],
    github: "#",
    demo: null,
    image: "/images/icra_BARN_challenge_RL_PPO_training.png",
    category: "ml",
    source: "Resume",
  },
  {
    id: 14,
    slug: "embedded-ml-adaptive-cruise-control",
    name: "Embedded Machine Learning Model for Adaptive Cruise Control",
    description:
      "A quantized TensorFlow Lite model for low-latency adaptive cruise inference on edge hardware.",
    longDescription:
      "Trained a supervised model to approximate classical PID behavior for following-distance control, then quantized and deployed to Raspberry Pi for real-time edge inference.",
    highlights: [
      "Supervised learning from PID-generated control data",
      "Post-training quantization for edge deployment",
      "Latency and memory validation on Raspberry Pi",
    ],
    techStack: ["TensorFlow", "TensorFlow Lite", "Keras", "Python", "Raspberry Pi"],
    github: "#",
    demo: null,
    image: "/images/acc_vehicles.jpg",
    video: "/images/acc_video.mp4",
    category: "embedded",
    source: "Resume",
  },
  {
    id: 15,
    slug: "embedded-wake-word-detection-tinyml",
    name: "Embedded Wake Word Detection Using TinyML",
    description:
      "A lightweight, fully quantized CNN that recognizes wake words locally on an Arduino Nano.",
    longDescription:
      "Trained a TinyConv model on the Google Speech Commands dataset and deployed it to an Arduino Nano with TensorFlow Lite for Microcontrollers. Audio is represented with 40-bin filter-bank features from 16 kHz samples using 30 ms analysis windows; full INT8 quantization with representative-dataset calibration reduces the model's memory and compute requirements for offline inference.",
    highlights: [
      "Trained a TinyConv wake-word classifier using Google Speech Commands",
      "Built 40-bin filter-bank features from 16 kHz audio with 30 ms analysis windows",
      "Applied full INT8 quantization using representative-dataset calibration",
      "Converted the model to a C array and integrated it with TFLite Micro firmware",
      "Ran keyword inference on-device without cloud connectivity",
    ],
    techStack: [
      "Python",
      "TensorFlow",
      "TensorFlow Lite",
      "TFLite Micro",
      "CNN",
      "INT8 Quantization",
      "Arduino Nano",
      "Embedded ML",
    ],
    github: "#",
    demo: null,
    image: "/images/wake_word_prediction.mp4",
    category: "embedded",
    source: "Portfolio",
  },
  {
    id: 16,
    slug: "mindcare-online-mental-health-platform",
    name: "MindCare Online Mental Health Platform",
    description:
      "An online mental healthcare platform for finding clinicians, booking appointments, and attending private video consultations.",
    longDescription:
      "MindCare's public platform lets people browse psychologists and psychiatrists by specialty, language, fee, and availability, book an appointment in an IST time slot, and connect from home by video. The site describes individual therapy, couples counseling, psychiatry and medication management, and support for young adults and teens. It also presents per-session UPI and card payments, with no subscription requirement.",
    highlights: [
      "Browse clinician profiles by specialty, language, fee, and availability",
      "Book flexible evening and weekend appointments",
      "Attend live video consultations from home",
      "Explore individual, couples, psychiatry, and youth support services",
      "Pay per session using UPI or cards",
    ],
    techStack: [
      "Clinician Directory",
      "Appointment Booking",
      "Video Consultations",
      "UPI & Card Payments",
    ],
    github: "#",
    demo: "https://mindcare-five-theta.vercel.app/",
    image:
      "https://mindcare-five-theta.vercel.app/_next/image?url=%2Fimages%2Fvitaly-gariev-JyPAY9-WNE8-unsplash.jpg&w=3840&q=75",
    category: "fullstack",
    source: "Portfolio",
  },
];

export const projectBySlug = projects.reduce((acc, project) => {
  acc[project.slug] = project;
  return acc;
}, {});
