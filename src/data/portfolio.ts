// =============================================================================
// PORTFOLIO DATA — src/data/portfolio.ts
// =============================================================================
//
// HOW TO EDIT THIS FILE:
//
// 1. PERSONAL INFO & LINKS  -> edit the `identity` object below
// 2. ADD / EDIT A PROJECT   -> add or modify an entry in the `projects` array.
//    Each project has:
//      - id, code (short slug used in breadcrumbs), title, period, stack
//      - summary & impact (Tab A — System Overview & Impact)
//      - mechanics & mechanicsPoints (Tab B — Core Mechanics & Architecture)
//      - techDetails (Tab C — Tech Stack & Verification)
// 3. SKILLS                 -> edit the `skills` array (groups + items)
// 4. EDUCATION              -> edit the `education` array
// 5. ACHIEVEMENTS           -> edit the `achievements` array
// 6. LANGUAGES SPOKEN       -> edit the `languagesSpoken` array
//
// No UI or 3D component files need to be touched to update portfolio content.
// =============================================================================

export interface Project {
  id: string;
  code: string;
  title: string;
  period: string;
  stack: string[];
  summary: string;
  impact: string[];
  mechanics: string;
  mechanicsPoints: string[];
  techDetails: { label: string; value: string }[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  grade: string;
  period: string;
  coursework?: string[];
}

export interface Achievement {
  title: string;
  event: string;
  projectTitle?: string;
  projectId?: string;
  summary?: string;
  highlights?: string[];
  stack?: string[];
}

// ---------------------------------------------------------------------------
// IDENTITY
// ---------------------------------------------------------------------------
export const identity = {
  name: 'K A Mohammed Ziyan',
  role: 'Computer Science & Engineering (AI & ML)',
  focus: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision'],
  location: 'Chennai, Tamil Nadu, India',
  email: 'ka.mohammed.ziyan@gmail.com',
  phone: '+91 7483967667',
  github: 'https://github.com/ziyan113',
  githubHandle: 'ziyan113',
};

// ---------------------------------------------------------------------------
// PROJECTS
// ---------------------------------------------------------------------------
export const projects: Project[] = [
  {
    id: 'gesturetype',
    code: 'GT-01',
    title: 'GestureType: Touchless Virtual Keyboard',
    period: 'Aug 2026',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Pytest'],
    summary:
      'Floating virtual touchless keyboard for Windows OS driven by real-time webcam hand tracking and pinch gestures, capable of typing into external applications such as browsers and code editors.',
    impact: [
      'Touchless typing directly into external Windows applications such as browsers and code editors',
      'Real-time webcam hand tracking and pinch gesture recognition',
      'Supports touchless window movement and dynamic keyboard resizing',
      'Backed by an automated 22-test Pytest suite',
    ],
    mechanics:
      'Built on a real-time OpenCV webcam capture pipeline paired with MediaPipe hand tracking and pinch gesture detection. To prevent accidental inputs during mid-air interaction, the system implements fingertip smoothing, pinch hysteresis, temporal validation, and key-locking mechanisms alongside touchless movement and dynamic resizing.',
    mechanicsPoints: [
      'Fingertip smoothing to stabilize cursor tracking across webcam frames',
      'Pinch hysteresis to prevent accidental repeat triggers near thresholds',
      'Temporal validation requiring deliberate gesture hold before key registration',
      'Key-locking mechanisms to eliminate unintended inputs',
      'Touchless keyboard repositioning and dynamic resizing',
      '22-test automated Pytest suite verifying gesture and input behavior',
    ],
    techDetails: [
      { label: 'Language', value: 'Python' },
      { label: 'Hand Tracking', value: 'MediaPipe' },
      { label: 'Vision Pipeline', value: 'OpenCV' },
      { label: 'Verification', value: 'Pytest (22 automated tests)' },
      { label: 'Target Platform', value: 'Windows OS' },
    ],
  },
  {
    id: 'evcharging',
    code: 'EV-02',
    title: 'Smart EV Charging Slot Scheduling System',
    period: 'Feb 2026 – Apr 2026',
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'REST APIs'],
    summary:
      'Full-stack EV charging platform featuring user authentication, station discovery, slot booking management, and administrative controls.',
    impact: [
      'Full-stack EV charging workflow with user authentication and admin management',
      'GPS-based nearby station search powered by the Haversine formula',
      'Live slot availability checks and booking management via REST APIs',
      'Prevented double-booking using MySQL constraints and backend validation',
    ],
    mechanics:
      'Engineered a Flask backend exposing REST APIs for booking management, nearby station discovery, and slot availability checks. Nearby station discovery computes distances from user GPS coordinates using the Haversine formula, while double-booking prevention is enforced through relational MySQL constraints and backend validation.',
    mechanicsPoints: [
      'REST APIs for booking management, station discovery, and availability checks',
      'User authentication and administrative station/booking controls',
      'GPS-based nearby station search calculated via the Haversine formula',
      'Zero double-bookings enforced with MySQL constraints and backend validation',
    ],
    techDetails: [
      { label: 'Backend', value: 'Python, Flask' },
      { label: 'API Style', value: 'REST APIs' },
      { label: 'Database', value: 'MySQL (relational constraints)' },
      { label: 'Frontend', value: 'HTML, CSS' },
      { label: 'Spatial Search', value: 'Haversine formula (GPS)' },
    ],
  },
  {
    id: 'visioncount',
    code: 'VC-03',
    title: 'VisionCount AI – Object Detection and Counting',
    period: 'Mar 2025',
    stack: ['Python', 'YOLOv8', 'Streamlit'],
    summary:
      'AI-powered computer vision system for automated object detection and counting across images and custom video streams.',
    impact: [
      'AI-based detection and counting of objects in images',
      'Trained a YOLOv8 model for accurate multi-object detection',
      'Interactive Streamlit web dashboard for custom video feed uploads',
      'Live statistical count readouts over uploaded video streams',
    ],
    mechanics:
      'Trained a YOLOv8 model for accurate object detection and built an interactive Streamlit web dashboard around the inference pipeline. Users can run detection on images or upload custom video feeds to inspect live object counts and real-time statistical data.',
    mechanicsPoints: [
      'Trained YOLOv8 object detection model for accurate recognition',
      'Automated object detection and counting across image inputs',
      'Interactive Streamlit web dashboard for uploading custom video feeds',
      'Real-time statistical readouts of detected object counts',
    ],
    techDetails: [
      { label: 'Language', value: 'Python' },
      { label: 'Detection Model', value: 'YOLOv8' },
      { label: 'Web Dashboard', value: 'Streamlit' },
      { label: 'Supported Media', value: 'Images & custom video feeds' },
    ],
  },
];

// ---------------------------------------------------------------------------
// SKILLS
// ---------------------------------------------------------------------------
export const skills: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'HTML', 'SQL'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['OpenCV', 'MediaPipe', 'Pandas', 'NumPy', 'FastAPI', 'Flask', 'Streamlit'],
  },
  {
    group: 'Tools & Architecture',
    items: ['Git', 'GitHub', 'REST APIs', 'Pytest', 'MySQL'],
  },
];

// ---------------------------------------------------------------------------
// EDUCATION
// ---------------------------------------------------------------------------
export const education: EducationEntry[] = [
  {
    institution: 'SRM Institute of Science and Technology, Kattankulathur, Chennai',
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    grade: 'CGPA: 8.74 / 10.0',
    period: '2024 – 2028',
    coursework: [
      'Artificial Intelligence',
      'Digital Image Processing',
      'Artificial Neural Networks',
      'Operating Systems',
      'Probability and Queueing Theory',
      'Calculus and Linear Algebra',
      'Data Structures and Algorithms',
      'Design and Analysis of Algorithms',
    ],
  },
  {
    institution: 'Hillsinai Finishing School, Kerala',
    degree: 'Higher Secondary (Class XII)',
    grade: '94%',
    period: 'March 2024',
  },
];

// ---------------------------------------------------------------------------
// ACHIEVEMENTS & HACKATHONS
// ---------------------------------------------------------------------------
export const achievements: Achievement[] = [
  {
    title: 'Finalist',
    event: 'AceHacks 2025',
    projectTitle: 'VisionCount AI — Real-Time Object Detection & Counting',
    projectId: 'visioncount',
    summary:
      'Built and pitched VisionCount AI — a real-time computer vision system for automated object detection and counting across images and custom video streams.',
    highlights: [
      'Custom-trained YOLOv8 detection model tuned for accurate multi-object recognition',
      'Live multi-class object counting pipeline across static images and video frames',
      'Interactive Streamlit video telemetry dashboard with real-time statistical readouts',
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit'],
  },
];

// ---------------------------------------------------------------------------
// LANGUAGES SPOKEN
// ---------------------------------------------------------------------------
export const languagesSpoken: string[] = [
  'English',
  'Hindi',
  'Kannada',
  'Malayalam',
];
