/* All site content lives here.
   - Add an item: copy an entry and change it.
   - Put an item on the front page: set featured: true.
   - Docs without a url show as "coming soon"; add a url when the file is ready. */

const SITE = {
  name: "Mohammad Samiul Hasan",
  short: "Samiul Hasan",
  role: "PhD student in Mechanical Engineering, NJIT",
  line: "Theoretical and computational membrane mechanics",
  lede: "I develop mechanics-based and mathematics-driven models to understand soft and biological membranes, active matter, nanoscale materials, and fluctuation-driven mechanical behavior.",
  about: [
    "I am a PhD student in Mechanical Engineering with research interests in theoretical and computational membrane mechanics. My work focuses on developing mechanics-based and mathematics-driven models to understand soft and biological membranes, active matter, nanoscale materials, and fluctuation-driven mechanical behavior.",
    "I am particularly interested in using continuum mechanics, statistical mechanics, and computational methods to study how membrane deformation, curvature, entropy, thermal fluctuations, and active forces influence effective mechanical properties.",
    "Before beginning my PhD, I worked as a Mechanical Design Engineer at Walton Hi-Tech Industries PLC and BJIT Limited, where I gained professional experience in mechanical design, product development, manufacturability review, component selection, production-line problem solving, and engineering design validation."
  ],
  goal: "I am interested in building a long-term research profile at the intersection of mechanics, mathematics, physics, and computation, with applications in soft matter, biological systems, and nanoscale materials.",
  advisor: { label: "MMM Lab, Dr. Fatemeh Ahmadpoor", url: "https://sites.google.com/view/ahmadpoormmmlab/home" },
  email: "mh878@njit.edu",
  cvPdf: "content/CV-Mohammad_Samiul_Hasan.pdf",
  links: [
    { label: "GitHub", url: "https://github.com/M-Samiul-Hasan" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/samiulhasan23/" },
    { label: "ResearchGate", url: "https://www.researchgate.net/profile/Mohammad-Hasan-52" }
  ],
  interests: [
    { t: "Membrane mechanics", d: "Mechanics-based and mathematics-driven models of soft and biological membranes and active matter." },
    { t: "Fluctuation-driven behavior", d: "How deformation, curvature, entropy, thermal fluctuations and active forces shape effective mechanical properties." },
    { t: "Simulation", d: "Molecular dynamics with LAMMPS, Atomsk and OVITO alongside continuum and statistical mechanics." }
  ]
};

/* ---------- Research: cat is phd | published | earlier ---------- */
const RESEARCH_CATS = [["all", "All"], ["phd", "PhD research"], ["published", "Presented work"], ["earlier", "Earlier research"]];
const RESEARCH = [
  {
    id: "gnr-compression", cat: "phd", featured: true,
    title: "Graphene nanoribbon under axial compression",
    when: "PhD research · MMM Lab, NJIT", status: "In progress",
    tags: ["LAMMPS", "Molecular dynamics", "2D materials"],
    img: null,
    summary: "How a graphene nanoribbon responds when its ends are moved closer together by a prescribed shortening, studied with molecular dynamics in LAMMPS.",
    body: [
      "This is an early-stage PhD project. I am setting up molecular dynamics simulations in LAMMPS of a graphene nanoribbon under axial compression with prescribed shortening.",
      "Results, figures and simulation inputs will be added here as the work develops."
    ],
    placeholder: true, results: [], figures: [],
    docs: [{ label: "Simulation inputs" }, { label: "Results and figures" }]
  },
  {
    id: "twinned-al", cat: "published", paper: "icmiee-2024",
    title: "Twin boundaries in aluminum nanopillars",
    when: "Molecular dynamics · ICMIEE 2024",
    tags: ["LAMMPS", "Atomsk", "OVITO", "Dislocations"],
    img: "img/twinned-1.jpg",
    summary: "How the number and spacing of [111] twin boundaries change the strength and ductility of Al nanopillars under tension.",
    body: [
      "I built six Al nanopillar models in Atomsk, one twin-free and five with 1 to 7 horizontal twin boundaries, and pulled them in tension at room temperature in LAMMPS at a strain rate of 10¹⁰ s⁻¹ for 30 ps.",
      "Twinned pillars reached higher peak strength than the single crystal. Smaller twin spacing lowered the yield strength, consistent with the inverse Hall-Petch relationship. I used dislocation extraction analysis in OVITO to follow defects and dislocation density as the pillars deformed."
    ],
    results: [], figures: [1, 2, 3, 4, 5].map(i => ({ src: `img/twinned-${i}.jpg`, cap: `Presentation slide ${i}` })),
    docs: [{ label: "Paper page", url: "#paper-icmiee-2024" }]
  },
  {
    id: "fecuni", cat: "published",
    title: "Fe-Cu-Ni alloy nanopillars under tension",
    when: "Molecular dynamics · Poster, ICMAAM 2024",
    tags: ["LAMMPS", "Alloys", "Temperature effects"],
    img: "img/icmaam-2024.jpg",
    summary: "How temperature and Cu-Ni content change the elastic modulus and ultimate tensile strength of Fe-Cu-Ni nanopillars.",
    body: [
      "Four Fe(100-2x)CuxNix models, with x from 1% to 4%, were pre-heated to 1000 K, equilibrated and loaded in tension at 10¹⁰ s⁻¹, alongside pure Fe, Cu and Ni references.",
      "At 300 K, Fe0.98Cu0.01Ni0.01 showed an elastic modulus of 133.44 GPa, higher than pure Fe at 128.8 GPa, and the highest ultimate tensile strength of the models."
    ],
    results: [{ v: "133.44 GPa", l: "Elastic modulus of Fe0.98Cu0.01Ni0.01 at 300 K" }, { v: "128.8 GPa", l: "Pure Fe at 300 K" }],
    figures: [{ src: "img/fecuni-poster.jpg", cap: "Conference poster" }],
    docs: [],
    link: { label: "Read on ResearchGate", url: "https://www.researchgate.net/publication/385097804_A_Molecular_Dynamics_Study_on_the_Mechanical_Properties_of_Fe-Cu-Ni_Nanopillar_Under_Uniaxial_Tensile_Load" }
  },
  {
    id: "corrugated-airfoil", cat: "earlier",
    title: "Bio-inspired corrugated airfoil at low Reynolds number",
    when: "Undergraduate thesis · SUST",
    tags: ["ANSYS Fluent", "CFD", "SolidWorks", "Aerodynamics"],
    img: "img/thesis-poster.jpg",
    summary: "A corrugated airfoil based on a dragonfly forewing, compared with a profiled airfoil, a NACA 0012 airfoil and a flat plate at a chord Reynolds number of 70,000.",
    authors: "Tanvir Mahtab Tonmoy, Ziaur Rahman, Mohammad Samiul Hasan, Mir Sabbir Ahmed Chowdhury",
    body: [], sections: [{"h": "Goal", "t": "Corrugated airfoils are of growing interest for micro aerial vehicles, which fly at low Reynolds numbers where conventional airfoils lose performance. This study compared the lift and drag of a corrugated airfoil with a profiled airfoil, a NACA 0012 airfoil and a flat plate."}, {"h": "Method", "t": "The corrugated airfoil was based on the forewing of the dragonfly Aeshna cyanea, and all shapes were modeled in SolidWorks 2018. The profiled airfoil was made by fitting a spline through the outermost points of the corrugated section. The simulations ran in ANSYS Fluent 18.2 at zero angle of attack and a chord Reynolds number of 70,000 (free-stream velocity 10 m/s), with the Spalart-Allmaras turbulence model, second-order schemes, residuals below 10⁻⁷ and about 1,000 iterations per geometry. Meshes had a quality of 0.90, with 63,531 to 436,535 elements."}, {"h": "Outcome", "t": "The corrugated airfoil gave a slightly lower lift coefficient than the profiled airfoil but a slightly higher one than the NACA 0012 airfoil. With the limited iterations in this study, the expected lift advantage of the corrugated shape could not be confirmed, and the flow and pressure fields need further study."}],
    results: [
      { v: "0.413", l: "Lift coefficient, corrugated airfoil (drag 0.029)" },
      { v: "0.449", l: "Lift coefficient, profiled airfoil (drag 0.018)" },
      { v: "0.368", l: "Lift coefficient, NACA 0012 (drag 0.031)" },
      { v: "0.205", l: "Lift coefficient, flat plate (drag 0.035)" }
    ],
    figures: [{ src: "img/thesis-poster.jpg", cap: "Thesis poster" }],
    docs: [{ label: "Poster (PDF)" }, { label: "Thesis (PDF)" }]
  },
];

/* ---------- Projects: cat is course | design | programming | robotics ---------- */
const PROJECT_CATS = [["all", "All"], ["course", "Course projects"], ["design", "Design"], ["programming", "Programming"], ["robotics", "Robotics"]];
const PROJECTS = [
  {
    id: "math630-mnist", cat: "course", featured: true,
    title: "Handwritten digit recognition with least squares",
    when: "MATH 630 Linear Algebra · Fall 2026",
    tags: ["Linear algebra", "QR decomposition", "Python"],
    img: "img/math630-confusion.jpg",
    summary: "One linear map from 784 pixels to 10 digit scores, fitted by QR-based least squares, recognizes 85.34% of unseen MNIST digits.",
    body: [
      "Each 28 × 28 image is flattened into 784 normalized pixels and each label into a one-hot row of 10. Recognition becomes a matrix least-squares problem: find X that minimizes ‖AX − B‖ over 60,000 training images.",
      "I solved it with a rank-aware QR solver rather than the normal equations and predicted each digit as the largest of its ten scores. The training residual is orthogonal to the image space to 1.6 × 10⁻¹⁰, as the theory requires.",
      "Least squares minimizes squared score error, not classification error, so similar digits such as 5, 8 and 2 are confused most often."
    ],
    results: [
      { v: "85.34%", l: "Test accuracy, 8,534 of 10,000" },
      { v: "712", l: "Numerical rank of the 784-pixel matrix" },
      { v: "97.5%", l: "Recall on digit 1" },
      { v: "70.0%", l: "Recall on digit 5" }
    ],
    figures: [
      { src: "img/math630-confusion.jpg", cap: "Test confusion matrix" },
      { src: "img/math630-recall.jpg", cap: "Recall for each digit" },
      { src: "img/math630-predictions.jpg", cap: "Correct and incorrect predictions" }
    ],
    docs: [{ label: "Proposal (PDF)" }, { label: "Progress report (PDF)" }, { label: "Slides (PDF)" }, { label: "Notebook" }, { label: "Code" }]
  },
  {
    id: "ds675-membrane", cat: "course", featured: true,
    title: "Classifying membrane proteins with SVM",
    when: "DS 675 Machine Learning · Fall 2026",
    tags: ["SVM", "Cross-validation", "scikit-learn"],
    img: "img/ds675-metrics.jpg",
    summary: "On 1,484 yeast proteins, an RBF-kernel SVM separates membrane from non-membrane proteins with 0.873 balanced accuracy, against 0.800 for linear regression.",
    body: [
      "The UCI Yeast dataset describes 1,484 proteins by 8 sequence-derived features. I grouped its three membrane classes into one target: 258 membrane and 1,226 non-membrane proteins.",
      "Because the classes are imbalanced, I compared thresholded linear regression and an SVM using balanced accuracy and 5-fold stratified cross-validation, choosing the SVM's kernel and C by inner cross-validation.",
      "The SVM gave the stronger class-balanced result. Correct membrane predictions rose from 161 to 203 of 258."
    ],
    results: [
      { v: "0.873", l: "SVM balanced accuracy, ± 0.015" },
      { v: "0.800", l: "Linear regression, ± 0.028" },
      { v: "0.787", l: "SVM membrane recall, from 0.624" }
    ],
    figures: [
      { src: "img/ds675-metrics.jpg", cap: "Average metrics across folds" },
      { src: "img/ds675-folds.jpg", cap: "Balanced accuracy by fold" },
      { src: "img/ds675-svm-confusion.jpg", cap: "SVM confusion matrix" }
    ],
    docs: [{ label: "Proposal (PDF)" }, { label: "Slides (PDF)" }, { label: "Results report (PDF)" }, { label: "Result tables (CSV)" }]
  },
  {
    id: "walton-products", cat: "design", featured: true,
    title: "Blender and mixer-grinder design",
    when: "Walton Hi-Tech Industries · 2021–2024",
    tags: ["SolidWorks", "Product development", "DFM"],
    img: "img/walton-exclusive-blender-render.jpg",
    summary: "Three years of blender and mixer-grinder design at Walton, from concepts to detailed design, mold orders and mold trials, including the 2023 Exclusive Blender and lighter coupler and blade-base parts.",
    body: [], sections: [{"h": "Role", "t": "As Senior Assistant Director, Mechanical Design Engineer at Walton Hi-Tech Industries PLC from November 2021 to October 2024, I worked on the company's blender and mixer-grinder range."}, {"h": "Product design", "t": "I designed and developed five unique blender and mixer-grinder models based on market research, and two of them were introduced in the market, in 2023 and 2024. The work ran from concept designs (ten blender and four mixer-grinder concepts in 2022) through detailed design, mold orders and mold trials."}, {"h": "Exclusive Blender 2023", "t": "I completed the detailed design of the Exclusive Blender's 12 parts. It took 10 design iterations to arrive at the final combination."}, {"h": "Upcoming mixer grinder", "t": "I worked on the preliminary detail design of an upcoming mixer grinder model, with final design work planned to resume from September 2023."}, {"h": "Coupler upgrades", "t": "I redesigned the motor coupler and the blade coupler from version 1 to version 2."}, {"h": "Lighter blade bases", "t": "I redesigned the aluminium blade bases to cut their weight: the wet/dry jar blade base went from 96 g to 86 g, and the chutney jar blade base from 94 g to 75 g."}, {"h": "Production and quality", "t": "I collaborated with the production team to create a streamlined production process for the newly designed mixer grinder, ensuring efficient, high-quality output. I solved quality issues on the production line by implementing standard tests and poka-yoke in the design."}, {"h": "Fixtures", "t": "I worked on the development and execution of new fixtures for the machines of the mixer grinder's blade base project."}],
    timelineImg: { src: "img/walton-timeline.jpg", cap: "Notable works and timeline, November 2021 to 2024" },
    results: [],
    figures: [
      { src: "img/walton-exclusive-blender.jpg", cap: "Exclusive Blender 2023: detailed design of 12 parts" },
      { src: "img/walton-upcoming-mixer-grinder.jpg", cap: "Upcoming mixer grinder: preliminary detail design" },
      { src: "img/walton-coupler-upgrade.jpg", cap: "Motor and blade couplers, version 1 and version 2" },
      { src: "img/walton-blade-base-upgrade.jpg", cap: "Aluminium blade bases, version 1 and version 2, with weights" },
      { src: "img/walton-blender.jpg", cap: "Product render" }
    ],
    docsNote: "The two models that reached the market are listed on Walton's website:",
    docs: [{"label": "Walton Bluster Series Mixer Grinder, 1200 W (WBL-15G312)", "url": "https://waltonbd.com/blender-and-mixer-grinder/mixer-grinder/bluster/walton-bluster-series-mixer-grinder-1200-watt-wbl-15g312"}, {"label": "Walton VK Series Mixer Grinder, 850 W (WBL-VK85N)", "url": "https://waltonbd.com/blender-and-mixer-grinder/mixer-grinder/vk-series/walton-vk-series-mixer-grinder-850-watt-wbl-vk85n"}]
  },
  {
    id: "cad-portfolio", cat: "design",
    title: "CAD modeling portfolio",
    when: "SolidWorks · Siemens NX",
    tags: ["SolidWorks", "Siemens NX", "Drawings"],
    img: "img/suspension.jpg",
    summary: "Parts, assemblies, surface models and drawings in SolidWorks and Siemens NX, from a vehicle suspension to a flapping-wing mechanism.",
    topGallery: true,
    body: [], sections: [],
    results: [],
    figures: [
      { src: "img/suspension.jpg", cap: "Suspension assembly" }, { src: "img/drawing.jpg", cap: "Flapping-wing mechanism, exploded drawing" },
      { src: "img/helmet.jpg", cap: "Helmet surface model" }, { src: "img/cad-part.jpg", cap: "Ribbed cylindrical part" },
      { src: "img/nx-part.png", cap: "Splined ring, Siemens NX" }, { src: "img/nx-tray.png", cap: "Pocketed plate, Siemens NX" },
      { src: "img/walton-blender.jpg", cap: "Blender render, Walton" }, { src: "img/blade-base.jpg", cap: "Blade-base part, Walton" }
    ],
    docs: []
  },
  {
    id: "ansys", cat: "design",
    title: "Flow and structural simulation in ANSYS",
    when: "ANSYS",
    tags: ["ANSYS Fluent", "CFD"],
    img: "img/ansys-1.png",
    summary: "Structural analysis of a pressure vessel and 2D flow simulations around wing sections, set up and post-processed in ANSYS.",
    body: [], sections: [],
    results: [],
    topGallery: true,
    figures: [{ src: "img/ansys-1.png", cap: "Pressure vessel: mesh, deformation and stresses" }, { src: "img/ansys-2.png", cap: "Pressure contour around a thin wavy wing section" }, { src: "img/ansys-3.png", cap: "Pressure contour around an airfoil" }],
    docs: []
  },
  {
    id: "cpp-cp", cat: "programming",
    title: "Competitive programming in C++",
    when: "Codeforces · LeetCode",
    tags: ["C++", "STL", "Algorithms"],
    img: "img/cp-activity.jpg",
    summary: "Over 100 problems solved on Codeforces and LeetCode, using C++ and its Standard Template Library.",
    body: [
      "I have solved over 100 problems on platforms like Codeforces and LeetCode, demonstrating strong algorithmic and problem-solving skills.",
      "Data structures: linked lists, stacks, queues, priority queues, binary trees, binary search trees and heaps, with attention to time and space complexity.",
      "Algorithms: BFS and DFS, shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall), dynamic programming such as 0-1 knapsack, and disjoint set union."
    ],
    results: [{ v: "100+", l: "Problems solved" }],
    figures: [{ src: "img/cp-activity.jpg", cap: "Problem-solving activity" }],
    docs: [
      { label: "GitHub repository", url: "https://github.com/M-Samiul-Hasan/MSH-Competitve_Programming_Repo" },
      { label: "Codeforces", url: "https://codeforces.com/profile/msamiulhasan" },
      { label: "LeetCode", url: "https://leetcode.com/u/msamiulhasan/" }
    ]
  },
  {
    id: "mnist-scratch", cat: "programming",
    title: "A neural network built from scratch",
    when: "Python · NumPy",
    tags: ["NumPy", "Backpropagation"],
    img: "img/mnist-nn.jpg",
    summary: "Digit recognition with every part of the network, from ReLU to backpropagation, written by hand in NumPy.",
    body: [], sections: [{"h": "Goal", "t": "To build a neural network from scratch to recognize handwritten digits from the MNIST dataset without using any high-level machine learning libraries."}, {"h": "Method", "t": "Implemented all key components of the neural network architecture from the ground up using NumPy for matrix operations. This included manual coding of activation functions (ReLU, Softmax), forward and backward propagation algorithms, and the gradient descent optimizer. Matplotlib was used for visualizing the training and validation loss."}, {"h": "Outcome", "t": "The model achieved a training accuracy of 98.5% and a test accuracy of 84.3%. This project demonstrates a strong foundational understanding of deep learning concepts, including network architecture, training loops, and optimization algorithms, beyond relying on pre-built frameworks."}],
    results: [{ v: "84.3%", l: "Test accuracy" }],
    figures: [{ src: "img/mnist-nn.jpg", cap: "Sample predictions" }],
    docs: []
  },
  {
    id: "hea-ann", cat: "programming",
    title: "Tensile properties of high-entropy alloys",
    when: "Python · scikit-learn",
    tags: ["Neural networks", "Materials"],
    img: "img/hea-ann.jpg",
    summary: "ANN models predicting Young's modulus, yield strength and ultimate tensile strength of simulated FeNiCrCoCu alloys.",
    body: [], sections: [{"h": "Goal", "t": "Predict Young's Modulus, Yield Strength, and Ultimate Tensile Strength of simulated high-entropy FeNiCrCoCu alloys using ANN models."}, {"h": "Method", "t": "Preprocessed simulation-derived data, scaled inputs and targets, and trained separate ANN regression models with scikit-learn. Evaluated results using RMSE, R², and visualization plots including heatmaps, residual plots, and actual-vs-predicted comparisons."}, {"h": "Outcome", "t": "Achieved high predictive accuracy across all three target properties and built a clean, reproducible machine learning project suitable for computational materials science and portfolio presentation."}],
    results: [],
    figures: [{ src: "img/hea-ann.jpg", cap: "Young's modulus, actual versus predicted" }],
    docs: [{ label: "GitHub repository", url: "https://github.com/M-Samiul-Hasan/materials-property-prediction-ann" }]
  },
  {
    id: "pure-pursuit", cat: "programming",
    title: "Autonomous vehicle path tracking",
    when: "Python · Pygame",
    tags: ["Control", "Simulation"],
    img: "img/pure-pursuit.gif",
    summary: "A Pure Pursuit controller steers a kinematic bicycle-model vehicle along a path in real time.",
    body: [], sections: [{"h": "Goal", "t": "Developed a Pure Pursuit Controller to enable an autonomous vehicle to accurately follow a predefined path in a simulated environment."}, {"h": "Method", "t": "This project uses Python and the Pygame library to simulate a vehicle's motion based on the kinematic bicycle model. The core of the implementation is the Pure Pursuit algorithm, which dynamically calculates the required steering angle to guide the vehicle towards a \"lookahead\" point on the desired path. The code utilizes NumPy for efficient vector and matrix calculations to manage the vehicle's state and a simple controller loop to continuously update the vehicle's position and orientation."}, {"h": "Outcome", "t": "The simulation demonstrates a foundational understanding of robotics and control theory. It effectively showcases a practical application of algorithmic logic and complex mathematical concepts in a visual, real-time environment. This project highlights proficiency in Python for scientific computing and simulation development."}],
    results: [], figures: [{ src: "img/pure-pursuit.gif", cap: "The vehicle following the path" }, { src: "img/pure-pursuit.jpg", cap: "Controller code" }], docs: []
  },
  {
    id: "scara", cat: "robotics",
    title: "3-DOF SCARA manipulator",
    when: "Robotics",
    tags: ["Kinematics", "Python"],
    img: "img/scara.jpg",
    summary: "A working SCARA arm with a multi-functional end effector that performs pick-and-place tasks.",
    body: [], sections: [{"h": "Goal", "t": "To design and construct a functioning 3-Degrees-of-Freedom (DOF) SCARA (Selective Compliance Assembly Robot Arm) manipulator, focused on understanding and implementing foundational robotics principles."}, {"h": "Outcome", "t": "Successfully built and demonstrated a SCARA manipulator capable of performing pick-and-place tasks within its workspace. This project solidified practical skills in kinematic modeling, complex mathematical implementation, and Python programming for real-time robotic control."}],
    results: [], figures: [{ src: "img/scara.jpg", cap: "The SCARA arm" }], docs: []
  },
  {
    id: "line-follower", cat: "robotics",
    title: "PID line-follower robot",
    when: "Robotics · Arduino",
    tags: ["PID control", "Embedded"],
    img: "img/line-follower.jpg",
    summary: "An IR-sensor robot that follows a line at speed with a hand-tuned PID controller.",
    body: [], sections: [{"h": "Goal", "t": "Construct a highly stable and accurate line-following robot by implementing a robust Proportional-Integral-Derivative (PID) control algorithm."}, {"h": "Outcome", "t": "Designed and built the mobile platform and sensor array (IR sensors). The control loop was implemented in Arduino, requiring manual tuning of the PID constants (K_p, K_i, K_d) to achieve optimal line tracking and minimal oscillation at high speeds. The project successfully taught critical skills in closed-loop control system design (PID), embedded programming, and the importance of systematic testing and troubleshooting under time constraints."}],
    video: { src: "img/line-follower.mp4", poster: "img/line-follower.jpg" },
    results: [], figures: [{ src: "img/line-follower.jpg", cap: "Robot and test setup" }], docs: []
  },
  {
    id: "lee-robot", cat: "robotics",
    title: "Lee, a human-sized walking robot",
    when: "Friday Lab, RoboSUST · 2018–2019",
    tags: ["Fabrication", "3D printing"],
    img: "img/lee.png",
    summary: "Helped build a bipedal humanoid robot: fabrication, 3D-printed parts and assembly of legs, hands and body.",
    body: [], sections: [{"h": "Goal", "t": "To contribute to the development and assembly of \"Lee,\" a human-sized bipedal humanoid walking robot, focusing on the mechanical realization and integration of its structural components."}, {"h": "Contribution", "t": "Primarily involved in hardware-centric tasks including precision cutting, drilling of structural elements (hands, legs, and torso). Contributed to the mechanical assembly and alignment of all joints and actuators. Designed parts for the robot and printed them with a 3D printer."}],
    results: [], figures: [],
    docs: [{ label: "Media coverage", url: "https://www.thedailystar.net/star-youth/news/friday-lab-the-team-behind-the-humanoid-robot-lee-1737637" }]
  }
];

/* ---------- Papers: cat is journal | conference ---------- */
const PAPER_CATS = [["all", "All"], ["journal", "Journal articles"], ["conference", "Conference"]];
const PAPERS = [
  {
    id: "icmiee-2024", cat: "conference", featured: true, research: "twinned-al",
    title: "Tensile mechanical performance of horizontally twinned Al nanopillar by molecular dynamics analysis",
    authors: "Mohammad Samiul Hasan, Zinia Sultana Joti",
    venue: "8th International Conference on Mechanical, Industrial and Energy Engineering (ICMIEE 2024)",
    where: "Khulna, Bangladesh · January 2025", year: "2025",
    published: "SciEn Conference Series: Engineering, vol. 3, pp. 164–169 (2025)",
    bibtex: "@article{Hasan_Joti_2025,\n  title        = {Tensile Mechanical Performance of Horizontally Twinned Al Nanopillar by Molecular Dynamics Analysis},\n  author       = {Hasan, Mohammad Samiul and Joti, Zinia Sultana},\n  journal      = {SciEn Conference Series: Engineering},\n  volume       = {3},\n  pages        = {164--169},\n  year         = {2025},\n  month        = {Nov.},\n  place        = {Dhaka, Bangladesh},\n  DOI          = {10.38032/scse.2025.3.41},\n  url          = {https://scienpg.com/scs/index.php/engineering/article/view/scse.2025.3.41},\n  abstractNote = {Twin boundaries are known for their strengthening influence and elevation of ductility in metallic nanopillars. They function both as a source of dislocation nucleation and as impediments to dislocation mobility. This study employs molecular dynamics simulations to examine the tensile properties, specifically strength, and ductility, of a twinned Al nanopillar featuring a horizontally orientated [111] twin boundary subjected to uniaxial tensile loading. Five models were constructed using Atomsk by varying the number of twin boundaries ranging from 1 up to 7, and an additional Al sample free of twins was also created to compare the changes in twin boundaries. The tensile deformation was performed at the room temperature using a constant strain rate of 1010 s-1 for 30 ps. From the results, the ultimate tensile strength of Al without twins was 5.72 GPa, whereas UTS increased in each model and stood at 5.91 GPa in the 7-twin model, an almost 3.5% increase. Though the yield strength peaks at 4.17 GPa in the no twin model and reaches its lowest at 1.85 GPa in the 7-twin model. The findings indicated that reduced inter-twin spacing resulted in reduced yield strength, elucidating the anomalous Hall-Petch relationship. The post-processing of the simulation data was conducted by dislocation extraction analysis (DXA) provided by OVITO.}\n}",
    img: "img/twinned-1.jpg",
    abstract: "Twin boundaries are known for their strengthening influence and elevation of ductility in metallic nanopillars. They function both as a source of dislocation nucleation and as impediments to dislocation mobility. This study employs molecular dynamics simulations to examine the tensile properties, specifically strength, and ductility, of a twinned Al nanopillar featuring a horizontally orientated [111] twin boundary subjected to uniaxial tensile loading. Five models were constructed using Atomsk by varying the number of twin boundaries ranging from 1 up to 7, and an additional Al sample free of twins was also created to compare the changes in twin boundaries. The tensile deformation was performed at room temperature using a constant strain rate of 10^10 s^(-1) for 30 ps. The results indicate that the twinned nanopillars exhibit greater peak strength than the single-crystalline Al model of similar size, suggesting that the ultimate tensile strength is significantly impacted by an increase in the number of twin boundaries. The findings indicated that reduced intertwin spacing resulted in reduced yield strength, elucidating the anomalous Hall-Petch relationship. The post-processing of the simulation data was conducted by dislocation extraction analysis (DXA) provided by OVITO. This study explored variations of deformation mechanisms in relation to varying twin spacings by analyzing defect quantities and dislocation density evolution. This research offers significant insights for the advancement of high-performance ductile aluminum.",
    figures: [1, 2, 3, 4, 5].map(i => ({ src: `img/twinned-${i}.jpg`, cap: `Presentation slide ${i}` })),
    docs: [
      { label: "DOI 10.38032/scse.2025.3.41", url: "https://doi.org/10.38032/scse.2025.3.41" },
      { label: "Full paper", url: "https://www.researchgate.net/publication/397519976_Tensile_Mechanical_Performance_of_Horizontally_Twinned_Al_Nanopillar_by_Molecular_Dynamics_Analysis" }
    ]
  },
];

/* ---------- CV ---------- */
const CV = {
  education: [
    { t: "PhD, Mechanical Engineering", p: "New Jersey Institute of Technology", d: "Sep 2026 – present" },
    { t: "BSc, Mechanical Engineering", p: "Shahjalal University of Science and Technology", d: "Feb 2017 – Aug 2021", n: "CGPA 3.30 / 4.00" }
  ],
  experience: [
    { t: "Mechanical Design Engineer", p: "BJIT Limited", d: "Nov 2024 – Jul 2025",
      pts: ["Developed manufacturing procedures for designed components.", "Analyzed commercial components such as fasteners, motors, gears, bearings, valves and pumps.", "Reviewed designs and data, and analyzed and solved errors."] },
    { t: "Senior Assistant Director, Mechanical Design Engineer", p: "Walton Hi-Tech Industries PLC", d: "Nov 2021 – Oct 2024",
      pts: ["Designed five blender and mixer-grinder models; two reached the market in 2023 and 2024.", "Solved production-line quality issues with standard tests and poka-yoke in the design.", "Developed fixtures and a streamlined production process for the new mixer grinder."], link: "#project-walton-products" },
    { t: "Mechanical Engineer", p: "Friday Lab, RoboSUST", d: "Jan 2018 – Nov 2019",
      pts: ["Fabricated and assembled the humanoid walking robot Lee, including 3D-printed parts."], link: "#project-lee-robot" }
  ],
  skills: [
    { t: "Theory", items: ["Continuum mechanics", "Statistical mechanics"] },
    { t: "Simulation", items: ["LAMMPS", "Atomsk", "OVITO", "ANSYS Fluent"] },
    { t: "Design", items: ["SolidWorks", "Siemens NX", "Product development", "Manufacturability review", "Design validation"], link: "#projects-design" },
    { t: "Programming", items: ["Python", "MATLAB", "C++ (competitive programming)"], link: "#projects-programming" }
  ],
  certs: [
    { t: "SOLIDWORKS CAD Design Associate", img: "img/cert-2.jpg", p: "Dassault Systèmes", d: "Sep 2024" },
    { t: "SOLIDWORKS Additive Manufacturing Associate", img: "img/cert-1.jpg", p: "Dassault Systèmes", d: "Sep 2024" },
    { t: "Information Security training", img: "img/cert-4.jpg", p: "BJIT Academy", d: "Dec 2024" },
    { t: "Machine Learning Specialization", img: "img/cert-3.jpg", p: "DeepLearning.AI and Stanford, Coursera", d: "Feb 2025" },
    { t: "Learn to Program: The Fundamentals", img: "img/cert-5.png", p: "University of Toronto, Coursera", d: "Feb 2024" }
  ]
};
