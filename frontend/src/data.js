export const PROFILE = {
  name: "Pravin Salla",
  role: "Mechanical Engineer",
  affiliation: "MS Candidate - Mechanical & Aerospace Engineering, UC Davis",
  email: "prsalla19@gmail.com",
  phone: "+1 (925) 209-8261",
  location: "San Francisco, California",
  relocation: "Open to relocation nationwide",
  linkedin: "https://linkedin.com/in/pravin-salla-312609264",
  resumeUrl: "/Pravin_Salla_Resume.pdf",
  availability: "OPEN TO FULL-TIME ROLES - MAR 2027",
  intro:
    "I design, simulate, and build mechanical systems end-to-end - from FEA-validated CAD models to instrumented test rigs on the shop floor. Currently researching heavy equipment safety systems for the California Department of Transportation at AHMCT, UC Davis.",
  metrics: [
    { value: "AHMCT", label: "GRADUATE RESEARCHER · UC DAVIS" },
    { value: "Published", label: "PEER-REVIEWED JOURNAL (SAGE)" },
    { value: "40+", label: "DRAWINGS REVIEWED FOR GD&T" },
    { value: "150+", label: "STUDENTS TRAINED ON CNC MACHINING" },
  ],
};

export const ABOUT = {
  paragraphs: [
    "Hi, I am Pravin Salla - a Mechanical Engineer with a hands-on approach to design, testing, and problem solving, drawn to projects where an idea has to survive contact with real hardware and real data.",
    "I'm currently completing my M.S. in Mechanical & Aerospace Engineering at UC Davis, where my work centers on applied research: taking a system from a CAD model through instrumentation, testing, and analysis to a conclusion backed by data rather than assumption. My background spans a mix of research and industry-style engineering - from friction and wear testing on custom rigs, to rapid prototyping and molding tooling for consumer products, to training students on CNC machining and the full CAD-to-CAM workflow. That range has given me a practical feel for what it takes to move a design from concept to something that actually gets built.",
    "I work comfortably across CAD tools like SolidWorks, Fusion 360, CATIA, and Onshape, alongside ANSYS (Mechanical, Fluent, and Additive) and MATLAB (Simulink, Simscape) - and I like bringing a structured, data-driven approach to problems that mix mechanical design with manufacturability and real-world use.",
  ],
  facts: [
    { label: "LOCATION", value: "San Francisco, CA - open to relocation" },
    { label: "EDUCATION", value: "M.S. Mechanical & Aerospace Engineering, UC Davis (Expected Mar 2027)" },
    { label: "FOCUS", value: "Design → Instrument → Test → Data-backed conclusions" },
    { label: "CORE TOOLS", value: "SolidWorks · Fusion 360 · CATIA · Onshape · ANSYS · MATLAB" },
  ],
};

export const MARQUEE_ITEMS = [
  "SOLIDWORKS",
  "ANSYS FEA / CFD",
  "GD&T (ASME Y14.5)",
  "MATLAB & SIMULINK",
  "CNC MACHINING",
  "RAPID PROTOTYPING",
  "VIBRATION ANALYSIS",
  "DAQ & INSTRUMENTATION",
  "DFM / DFA",
  "TECHNICAL DOCUMENTATION",
];

export const EXPERIENCE = [
  {
    id: "experience-card-intern",
    slug: "design-intern-ayka",
    title: "Design Engineering Intern",
    organization: "ACS Energy",
    period: "JUN 2023 - APR 2024",
    location: "Mumbai, India",
    current: false,
    highlights: [
      "Created 40+ product concepts and prototypes for consultancy clients using SolidWorks and 3D printing, from first idea through design iterations to client approval.",
      "Led GD&T drawing reviews and ran DFM reviews on client parts, and built Bills of Materials (BOMs).",
      "Designed sensor mountings and housings for client products.",
      "Delivered technical reports to international clients, including Off-Grid Europe and Clearbot.",
    ],
    tools: ["SolidWorks", "3D Printing", "GD&T", "DFM", "BOMs"],
  },
  {
    id: "experience-card-researcher",
    slug: "gsr-ahmct-caltrans",
    title: "Graduate Student Researcher",
    organization: "AHMCT Research Center, UC Davis (in collaboration with Caltrans)",
    period: "APR 2026 - PRESENT",
    location: "Davis, California",
    current: true,
    highlights: [
      "Modeled wheel loader E-Stop stopping distance in MATLAB/Simulink across surface scenarios to size supervisor exclusion zones.",
      "Developed an IEC 60812 FMEA for a SIL 3 remote E-Stop system (15 failure modes, RPN-ranked) with mitigations for operator-response and signal-loss risks.",
      "Analyzed Volvo L60H and CAT 938M schematics and datasheets to assess E-Stop integration; flagged park-brake and drivetrain behavior on engine kill for OEM confirmation.",
      "Evaluated 25 remote safety systems for a Caltrans panel; integrated and validated SIL 3 / PL d shutdown on a four-machine fleet; designed the remote holder in CAD and prototyped it by FDM.",
    ],
    tools: ["MATLAB/Simulink", "FMEA", "Schematics", "SIL 3", "CAD"],
  },
  {
    id: "experience-card-ta",
    slug: "gta-eme50-manufacturing",
    title: "Machine Shop Instructor",
    organization: "University of California, Davis",
    period: "AUG 2025 - MAR 2026",
    location: "Davis, California",
    current: false,
    highlights: [
      "Taught manual milling, lathe, drill press and CNC machining to 150+ students: setup, tooling, parameters, safety.",
      "Taught CAD/CAM in Fusion 360, troubleshot toolpaths, and reviewed student designs for GD&T and DFM, suggesting changes for easier manufacturing.",
      "Led machining demonstrations for multi-component gyroscope assemblies.",
      "Guided students through part inspection: dimensional checks, inspection sheets, and pass/fail calls.",
    ],
    tools: ["Fusion 360", "CNC", "GD&T", "DFM", "Inspection"],
  },
];

export const PROJECTS = [
  {
    id: "project-card-wind-tunnel",
    slug: "subsonic-wind-tunnel",
    title: "Subsonic Wind Tunnel - Design, CFD & Fabrication",
    category: "THERMAL-FLUIDS / CFD",
    period: "",
    metrics: ["9.4 m/s test-section velocity", "0.42% turbulence intensity", "Contraction ratio 8.29"],
    description:
      "Designed and fabricated an open-circuit, suction-type wind tunnel from first principles - 8.29-ratio contraction cone, hexagonal honeycomb settling chamber, 250×250×400 mm transparent acrylic test section, and diffuser - in SolidWorks, welded steel, and acrylic. Validated in ANSYS Fluent (k-ω, ~836K-node mesh), achieving 9.4 m/s test-section velocity at turbulence intensity as low as 0.42%, confirmed via smoke visualization and anemometer testing on 3D-printed airfoil and vehicle models.",
    image: "/projects/windtunnel/cover.jpg",
    gallery: [
      { src: "/projects/windtunnel/fabrication-contraction.jpg", caption: "Fabricated contraction & settling chamber - welded sheet steel" },
      { src: "/projects/windtunnel/diffuser-section.jpg", caption: "Welded diffuser section on its stand" },
      { src: "/projects/windtunnel/fan.jpg", caption: "Axial fan drive section" },
      { src: "/projects/windtunnel/test-model-jet.jpg", caption: "3D-printed scale jet mounted in the acrylic test section" },
      { src: "/projects/windtunnel/fluent-pathlines.jpg", caption: "ANSYS Fluent - pathlines colored by velocity magnitude" },
      { src: "/projects/windtunnel/fluent-streamlines.jpg", caption: "CFD streamlines through honeycomb settling chamber & contraction" },
      { src: "/projects/windtunnel/fluent-residuals.jpg", caption: "Solver convergence - scaled residuals (k-ω)" },
    ],
    tags: ["SolidWorks", "ANSYS Fluent", "Welding & Fabrication", "Smoke Visualization"],
    writeup: [
      {
        heading: "Approach",
        paragraphs: [
          "The goal was a working low-speed wind tunnel for flow visualization on small scale models: an aerofoil, a car, and an aircraft. I worked in four stages. First I reviewed the classic design literature (Barlow, Rae & Pope; Mehta & Bradshaw; Bell & Mehta) to pull out the rules of thumb for each component. Then I modeled every section in SolidWorks, checked the assembled geometry with CFD in ANSYS Fluent, and built the tunnel for ₹17,550 (about $210).",
        ],
      },
      {
        heading: "Key Design Decisions",
        items: [
          { lead: "Open-circuit, suction type.", text: "A closed-circuit tunnel was too big and too expensive for my space and budget. A blower-type tunnel pushes the fan's turbulence straight into the test section, which is only acceptable for rough demonstrations. Putting the fan at the downstream end to pull air through gave cleaner flow, used less power, and made the tunnel quieter and less prone to vibration." },
          { lead: "Contraction ratio of 8.29.", text: "The inlet is 720 × 720 mm and the test section is 250 × 250 mm. Screen losses fall as 1/c², so a larger ratio is better, but the size, cost, and risk of flow separation rise with it. Small tunnels usually land between 6 and 9, and I sized mine inside that range. A hexagonal honeycomb in the settling chamber straightens the incoming air and removes swirl - I chose the hexagonal shape because it has the lowest pressure drop." },
          { lead: "Test section: 400 mm long, clear acrylic.", text: "Its length is 1.6 times its hydraulic diameter, inside the recommended range of 0.5 to 3. The model must block less than 10% of the cross-section. I used 6 mm acrylic so the flow could be watched directly, and added a hinged, laser-cut access door so models are quick to swap." },
          { lead: "Two-piece diffuser with an area ratio of 2.68.", text: "The diffuser widens from 250 mm to 410 mm, inside the 2–5 guideline. This slows the jet before it leaves the tunnel, and splitting it into two pieces made fabrication and assembly easier." },
        ],
      },
      {
        heading: "Validating with CFD",
        paragraphs: [
          "I meshed the full tunnel at a 10 mm element size, which a mesh-convergence check supported and which kept the mesh under the student license's limit of 1 million nodes. I used the k-ω model because it handles near-wall behavior and adverse pressure gradients well in internal flows. Fluent wouldn't let me set the fan's suction at the true outlet, so I treated the diffuser end as the inlet and gave it a negative velocity, running four cases from 1.8 to 3.0 m/s based on the fan manufacturer's specs.",
          "Across those cases, peak test-section velocity went from 5.6 to 9.4 m/s. Minimum turbulence intensity stayed below 1% but rose with speed, from 0.42% to 0.86%. Pathlines showed smooth, attached flow through the test section.",
        ],
      },
      {
        heading: "Build",
        bullets: [
          "Contraction and diffuser: 1.5 mm mild steel sheet, cut on a hydraulic press, welded, and sealed with silicone to stop air leaks.",
          "Fan: a 380 mm Crompton industrial exhaust fan with a speed regulator.",
          "Models: 3D-printed.",
          "Measurement: an anemometer for airspeed, and incense-stick smoke with LED lighting to show the flow.",
        ],
      },
      {
        heading: "Lessons",
        items: [
          { lead: "Plan the instrumentation from the start.", text: "I aimed to measure lift and drag, but without load cells I was limited to smoke visualization and airspeed readings. Next time I'd design the force balance and sensor mounts into the test section from the beginning." },
          { lead: "Alignment is harder than it looks.", text: "Joining five separately built sections on one straight axis was the hardest part of the build. Flanges or locating features designed into the CAD would have saved time." },
          { lead: "Treat CFD as a design check, not a result.", text: "The simulations confirmed the geometry made sense, but they were never compared against measured velocities in the tunnel. Validating one case with the anemometer would have made the results much stronger." },
          { lead: "Constraints set the design.", text: "The student mesh limit, a ₹17.5k budget, and parts available off the shelf decided about as much as the textbook guidelines did. Learning to design within those limits was the most useful skill I took from this project." },
        ],
      },
    ],
    links: [],
    span: "wide",
  },
  {
    id: "project-card-fault-diagnosis",
    slug: "rotating-machinery-fault-diagnosis",
    title: "Fault Diagnosis of Unbalance Mass in Rotating Machinery",
    category: "PUBLISHED RESEARCH - SAGE",
    period: "",
    metrics: ["Noise & Vibration Worldwide 57(4–5), 2026", "FE within ~5% on upper modes", "500–1500 RPM, single & multi-plane"],
    description:
      "Co-authored peer-reviewed study (Desai, Salla, et al.) on unbalance fault diagnosis using a Machinery Fault Simulator - FFT-based vibration analysis quantifying the effects of unbalance mass magnitude (1.4–4.96 g), angular position, and rotational speed in single- and multi-plane configurations. SolidWorks rotor models and ANSYS modal analysis validated natural frequencies against experiment with deviations generally below 10%.",
    image: "/projects/fault-diagnosis/cover.jpg",
    gallery: [
      { src: "/projects/fault-diagnosis/00_control_panel.jpg", caption: "Fault simulator control panel - Schneider ATV12 VFD speed control, FWD/REV and emergency stop" },
      { src: "/projects/fault-diagnosis/03_zero_degree_reference.jpg", caption: "Rotor disc with x-y axes and the zero-degree reference position" },
      { src: "/projects/fault-diagnosis/04_two_plane_setup.jpg", caption: "Multi-plane unbalance - masses on both discs, accelerometers on the bearing housing" },
      { src: "/projects/fault-diagnosis/05_fft_healthy.jpg", caption: "FFT spectrum of the healthy rotor - axial vs. radial acceleration" },
      { src: "/projects/fault-diagnosis/fft_1.4g_1500rpm.jpg", caption: "1.4 g unbalance mass at 1500 rpm - axial vs. radial acceleration" },
      { src: "/projects/fault-diagnosis/06_fft_two_masses_1500rpm.jpg", caption: "Two 2.6 g masses 30° apart at 1500 rpm - dominant peak at the 25 Hz running speed" },
      { src: "/projects/fault-diagnosis/fft_two_masses_60deg_1500rpm.jpg", caption: "Two 2.6 g masses 60° apart at 1500 rpm" },
      { src: "/projects/fault-diagnosis/07_impact_fft_800rpm.jpg", caption: "Case 0 - amplitude vs. frequency, healthy shaft at 800 rpm" },
      { src: "/projects/fault-diagnosis/fft_case1_800rpm.jpg", caption: "Case 1 - 1.4 g unbalance mass at 800 rpm" },
      { src: "/projects/fault-diagnosis/fft_case2_800rpm.jpg", caption: "Case 2 - 1.4, 1.96 and 3.47 g masses at 800 rpm" },
      { src: "/projects/fault-diagnosis/fft_case3_800rpm.jpg", caption: "Case 3 - 1.4, 1.96, 3.47 and 4.96 g masses at 800 rpm" },
      { src: "/projects/fault-diagnosis/fem_mode_89hz.jpg", caption: "ANSYS modal analysis - mode at 89.2 Hz" },
      { src: "/projects/fault-diagnosis/fem_mode_126hz.jpg", caption: "ANSYS modal analysis - mode at 126.3 Hz" },
      { src: "/projects/fault-diagnosis/fem_mode_150hz.jpg", caption: "ANSYS modal analysis - mode at 150.1 Hz" },
      { src: "/projects/fault-diagnosis/fem_case3_126hz.jpg", caption: "Case 3 rotor with four unbalance masses - mode at 126.1 Hz" },
    ],
    tags: ["FFT Analysis", "ANSYS Modal", "SolidWorks", "T-VibLab", "Predictive Maintenance"],
    writeup: [
      {
        heading: "Approach",
        paragraphs: [
          "Unbalance is the most common fault in rotating machinery, and it shows up first as vibration. I wanted to see how the size of an unbalance mass, the rotor's speed, and where the masses sit change the vibration signature. I was especially interested in cases with more than one mass, either in the same plane or split across two planes, because few earlier studies had covered them. I set up and ran all the tests on a Tiera Machinery Fault Simulator, measured the response with accelerometers, and converted it to frequency spectra with an FFT. Then I built an FE model of the rotor in SolidWorks and ANSYS and compared its predicted natural frequencies with the ones I measured. The rig:",
        ],
        bullets: [
          "12 mm stainless steel shaft on two bearing blocks",
          "Two 150 mm aluminum discs with rings of tapped holes for adding small masses",
          "0.25 HP motor on a variable-frequency drive",
        ],
      },
      {
        heading: "Key Design Decisions",
        items: [
          { lead: "Controlled test matrix.", text: "Baseline first - I recorded the healthy rotor so every fault had a reference. Single masses: five masses from 1.4 g to 4.53 g, each run at 500, 1000, and 1500 rpm. Pairs of masses: two 2.68 g masses placed 0°, 60°, 90°, and 180° apart at 1500 rpm, first in one plane and then split across the two discs." },
          { lead: "Reading both axes.", text: "I tracked axial and radial acceleration separately. Unbalance in one plane mostly causes radial vibration, while unbalance split across two planes also rocks the shaft, which shows up axially." },
          { lead: "FE validation.", text: "The shaft, both discs, and the aluminum masses were modeled in SolidWorks, with modal analysis in ANSYS Mechanical at 800 rpm (83.8 rad/s), shaft ends simply supported and free to move axially. Materials: steel shaft (200 GPa, 7850 kg/m³) and aluminum masses (70 GPa, 2710 kg/m³). I ran the measured time signals through an FFT in MATLAB to pull out the dominant peaks for comparison with the model." },
        ],
      },
      {
        heading: "Results",
        items: [
          { lead: "Speed matters most.", text: "At 1500 rpm, the 4.53 g mass raised peak axial acceleration about 23× over the healthy rotor (0.0098 → 0.230 m/s²) and radial about 4×. At 500 rpm the same masses barely rose above the background vibration." },
          { lead: "Mass position can cancel or amplify.", text: "Two equal masses 60° apart gave the highest axial response of the pair tests (0.210 m/s²). Placed 180° apart, they almost cancelled: 0.024 m/s², close to the healthy rotor." },
          { lead: "The model matches the experiment.", text: "Across four cases, from healthy to four added masses, FE and experiment agreed within 5% on the upper two modes (about 126 Hz and 150 Hz). The first mode (about 89 Hz) differed by 8.5–11.5%." },
        ],
        table: {
          headers: ["Case", "Measured (Hz)", "FEM (Hz)", "Deviation"],
          rows: [
            ["Healthy", "82 / 121 / 151", "89.2 / 126.3 / 150.1", "8.6% / 4.2% / 0.8%"],
            ["1 mass", "80 / 125 / 150", "89.2 / 126.2 / 150.0", "11.5% / 1.0% / 0.0%"],
            ["3 masses", "82 / 121 / 150", "89.1 / 126.1 / 149.9", "8.7% / 4.2% / 0.1%"],
            ["4 masses", "82 / 121 / 151", "89.0 / 126.1 / 149.7", "8.6% / 4.2% / 0.9%"],
          ],
        },
      },
      {
        heading: "Lessons",
        items: [
          { lead: "Where the masses sit matters as much as how heavy they are.", text: "The same two masses gave anything from nearly zero to the highest vibration in the pair tests, depending only on the angle between them. This is exactly why a balancing correction has to be placed at the right angle, not just sized correctly." },
          { lead: "Unbalance changes the forced response, not the natural frequencies.", text: "A few grams on a heavy disc barely moved the mode frequencies, and the FE results stayed almost constant from case to case. The modal comparison confirms the rotor model - it does not detect the fault. That shows up in the amplitude at the running speed." },
          { lead: "Low speeds hide faults.", text: "At 500 and 1000 rpm, some results didn't rise steadily with mass, because the signal was close to the background vibration. Unbalance force grows with the square of speed, so faults only become clear at higher speeds, and the choice of test speed matters." },
          { lead: "What I'd do next.", text: "Run a harmonic-response analysis, driven by the unbalance force at each speed, and compare its predicted amplitudes with the measured acceleration. That would validate the fault response itself, not just the natural frequencies. After that, I'd combine several faults on the rig, such as unbalance plus misalignment." },
        ],
      },
    ],
    links: [
      { label: "READ PUBLICATION", url: "https://doi.org/10.1177/09574565251394417" },
    ],
    span: "tall",
  },
  {
    id: "project-card-hahn-grinder",
    slug: "hahn-grinder-friction",
    title: "Hahn Grinder Friction Characterization & Data Analysis",
    category: "EXPERIMENTAL / TRIBOLOGY",
    period: "",
    metrics: ["8 piston-speed levels", "Lubricated vs dry", "NI DAQ pipeline"],
    description:
      "Characterized friction on a cylindrical grinder's linear axis using a reciprocating sled setup at MASTER Lab, UC Davis - integrating load cell and potentiometer signals via NI DAQ. Built MATLAB scripts converting raw voltage to physical units, segmenting strokes, and analyzing friction-velocity trends and cycle-to-cycle repeatability for servo sizing and tribological studies.",
    image: "/projects/friction/cover.jpg",
    gallery: [
      { src: "/projects/friction/cover-cropped.png", caption: "Reciprocating sled test rig on the grinder's linear axis - hydraulic cylinder drive, in-line load cell and linear potentiometer" },
      { src: "/projects/friction/p02_arduino_calibration.jpg", caption: "First load cell calibration - Arduino and HX711 with a hanging weight set" },
      { src: "/projects/friction/p03_daq_calibration.jpg", caption: "Dead-weight calibration through the IAA100 amplifier and NI USB DAQ" },
      { src: "/projects/friction/01_wiring_diagram.png", caption: "Wiring - linear potentiometer and load cell (via IAA100 amplifier) into an NI USB DAQ, logged in LabVIEW" },
      { src: "/projects/friction/p04_ni_connector_block.jpg", caption: "NI connector block - sensor signals wired into the analog inputs" },
      { src: "/projects/friction/02_labview_raw_voltage.jpg", caption: "Raw load cell voltage in LabVIEW across several strokes" },
    ],
    writeup: [
      {
        heading: "Project Overview",
        paragraphs: [
          "For this project, I wanted to better understand how friction behaves in a reciprocating linear motion system and how factors such as speed and lubrication affect that behavior.",
          "I used an instrumented Hahn Grinder as the experimental platform. The system has a hydraulically driven sled that moves back and forth along linear guideways, which gave me a physical system where I could repeatedly measure friction under different operating conditions.",
          "My work involved setting up the instrumentation, collecting experimental data, troubleshooting the measurement system, and developing MATLAB scripts to process and analyze the results.",
        ],
      },
      {
        heading: "Experimental Setup & Data Acquisition",
        paragraphs: [
          "To measure what was happening during each stroke, I used a load cell to measure the resistance force acting on the moving system and a linear potentiometer to track its displacement.",
          "I connected these sensors to NI DAQ hardware and used LabVIEW to collect the signals. I then brought the data into MATLAB, where I converted the raw voltage measurements into force and displacement. I also used the displacement and time data to calculate the actual piston velocity.",
          "This allowed me to look at the system in several different ways, including force vs. time, force vs. displacement, repeated stroke behavior, and friction force vs. piston speed.",
        ],
      },
      {
        heading: "Experimental Investigation",
        paragraphs: [
          "I started by analyzing individual strokes to see how the friction force changed as the sled moved through its range of motion. From there, I developed MATLAB processing to automatically identify changes in direction and separate a continuous dataset into individual strokes. This allowed me to compare multiple cycles and look at how repeatable the friction behavior was.",
          "I then expanded the experiments to different operating speeds. Instead of relying only on the machine's speed setting, I calculated the actual piston velocity from the measured displacement and time data and compared it with the measured friction force.",
          "I also performed extended tests under lubricated and non-lubricated conditions to investigate how lubrication affected the magnitude and stability of friction during repeated operation.",
        ],
      },
      {
        heading: "Troubleshooting a Signal Noise Problem",
        paragraphs: [
          "One of the more interesting challenges I ran into was significant noise appearing in my sensor signals. I could have filtered or smoothed the data afterward in MATLAB, but I didn't want to simply make the plots look cleaner without understanding why the noise was there in the first place.",
          "Instead, I worked through the measurement system one component at a time. I separated the potentiometer and load-cell systems, tested different NI DAQ configurations, changed the power arrangements, and removed individual components from the circuit to see how the signal responded.",
          "Through this process of elimination, I eventually traced the interference to a DC power supply in the setup. Once I removed that supply from the measurement system, the signal quality improved significantly.",
          "This was an important part of the project for me because it turned into a root-cause analysis problem. Rather than treating the noisy data as something that just needed to be filtered, I focused on finding and eliminating the physical source of the interference so that I could trust the measurements I was collecting.",
        ],
      },
      {
        heading: "Why This Matters",
        paragraphs: [
          "The goal of this work goes beyond simply measuring friction. In a machine-tool or precision-motion system, friction is an additional force that the drive system has to overcome, and that can influence motor and servo sizing, motion control, positioning behavior, energy losses, and lubrication requirements.",
          "By experimentally measuring how friction changes with operating conditions, this project provides data that can be used to better understand the behavior of real motion systems and eventually support the development and validation of friction models for simulation and control.",
        ],
      },
    ],
    tags: ["MATLAB", "LabVIEW", "NI DAQ", "Load Cell", "Linear Potentiometer", "Signal Processing", "Instrumentation", "Hydraulics", "Tribology", "Experimental Testing", "Root-Cause Analysis", "Data Analysis"],
    links: [],
    span: "tall",
  },
  {
    id: "project-card-swing-arm",
    slug: "swing-arm-topology",
    title: "Motorcycle Swing Arm: Topology Optimization and Redesign",
    category: "TOPOLOGY OPTIMIZATION / FEA",
    period: "",
    metrics: ["8.34 kg to 4.42 kg", "47% lighter", "Factor of safety ~43"],
    description:
      "I cut the mass of a 150 cc motorcycle swing arm by 47%, from 8.34 kg to 4.42 kg, using topology optimization in Ansys and then a manufacturable redesign. The final part still has a factor of safety of about 43 under the rear damper load.",
    image: "/projects/swing-arm/cover.png",
    gallery: [],
    tags: ["Ansys", "Topology Optimization", "A206", "Static Structural"],
    writeup: [
      {
        heading: "Overview",
        paragraphs: [
          "I cut the mass of a 150 cc motorcycle swing arm by 47%, from 8.34 kg to 4.42 kg, using topology optimization in Ansys and then a manufacturable redesign. The final part still has a factor of safety of about 43 under the rear damper load.",
        ],
      },
      {
        heading: "Setup",
        paragraphs: [
          "Material: A206 cast aluminium alloy.",
        ],
        table: {
          headers: ["Property", "Value"],
          rows: [
            ["Density", "2800 kg/m³"],
            ["Young's modulus", "70 GPa"],
            ["Poisson's ratio", "0.3"],
            ["Tensile yield strength", "350 MPa"],
            ["Ultimate tensile strength", "436 MPa"],
          ],
        },
      },
      {
        heading: "Load case (rear damper, bike plus two riders)",
        bullets: [
          "1668 N acting at 53° on the shock mount: 1335 N vertical and 1004 N horizontal.",
          "Pivot bores fixed, and axle slot flats fixed.",
          "Linear tetrahedral mesh at 10 mm.",
        ],
        figures: [
          { src: "/projects/swing-arm/mesh.jpg", caption: "Linear tetrahedral mesh at 10 mm." },
          { src: "/projects/swing-arm/loads.jpg", caption: "Pivot bores fixed, axle slot flats fixed, and 1668 N on the shock mount." },
        ],
      },
      {
        heading: "Process",
        items: [
          { lead: "1. Baseline design.", text: "I modelled a solid Y-shaped swing arm as the design space (8.34 kg) and ran a static analysis: 27,378 elements, max deformation 0.0192 mm, max stress 4.83 MPa." },
          { lead: "2. Topology optimization.", text: "The objective was minimum compliance, keeping 52% of the mass, with a 20 mm minimum member size. Pivots, axle slots and shock mount were excluded from the design region. It converged in 25 iterations and kept about 55% of the volume." },
          { lead: "3. Validation of the raw result.", text: "I smoothed the optimized shape and re-analysed it: 4.11 kg, 0.0340 mm, 10.98 MPa. It was light, but the faceted surface was not manufacturable." },
          { lead: "4. Redesign.", text: "I rebuilt the shape as clean CAD along the same load paths (4.42 kg), then re-analysed it with the same mesh settings as the baseline: 14,677 elements." },
        ],
        figures: [
          { src: "/projects/swing-arm/baseline-deformation.jpg", caption: "Baseline static analysis. Max deformation 0.0192 mm." },
          { src: "/projects/swing-arm/baseline-stress.jpg", caption: "Baseline static analysis. Max stress 4.83 MPa." },
          { src: "/projects/swing-arm/topology-raw.jpg", caption: "Raw topology result. Light, but the faceted surface was not manufacturable." },
          { src: "/projects/swing-arm/raw-deformation.jpg", caption: "Smoothed optimized shape. Max deformation 0.0340 mm, mass 4.11 kg." },
          { src: "/projects/swing-arm/raw-stress.jpg", caption: "Smoothed optimized shape. Max stress 10.98 MPa." },
        ],
      },
      {
        heading: "Redesign decisions",
        items: [
          { lead: "Follow the load path.", text: "The arms trace the two curved members the optimizer kept, from the pivots through the shock mount to the axle. The central web it removed stays removed." },
          { lead: "Constant 50 mm depth with arc-based bends.", text: "The front bend uses about R120 and the rear bend about R80. This keeps the part simple to machine or cast while staying close to the optimized shape." },
          { lead: "Fillets where stress concentrates.", text: "R5 at the shock lug roots, where the peak stress sat in every run, plus R25 at the arm junctions and R15 on the cross-beam corners." },
          { lead: "Symmetric left and right.", text: "The raw result was slightly lopsided, but the real load is shared equally." },
          { lead: "Interfaces unchanged.", text: "Pivot tubes, axle slots and the shock mount match the original, so the boundary conditions and the comparison stay identical." },
          { lead: "Tyre clearance kept.", text: "The inner edges of the rear arms hold the 188 mm tyre gap." },
        ],
        figures: [
          { src: "/projects/swing-arm/redesign.jpg", caption: "Redesign rebuilt as clean CAD along the same load paths, 4.42 kg." },
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The redesign is 47% lighter than the original and carries 26% less peak stress than the raw optimized shape.",
          "The trade-off is stiffness. The redesign deflects about twice as much as the original, but 0.04 mm is still negligible for this load.",
        ],
        table: {
          headers: ["", "Original", "Raw optimized", "Final redesign"],
          rows: [
            ["Mass (kg)", "8.34", "4.11", "4.42"],
            ["Mass reduction", "–", "51%", "47%"],
            ["Max deformation (mm)", "0.0192", "0.0340", "0.0401"],
            ["Max von Mises stress (MPa)", "4.83", "10.98", "8.11"],
            ["Factor of safety (vs 350 MPa yield)", "~72", "~32", "~43"],
            ["Mesh (elements)", "27,378", "80,507", "14,677"],
          ],
        },
        figures: [
          { src: "/projects/swing-arm/final-deformation.jpg", caption: "Final redesign. Max deformation 0.0401 mm." },
          { src: "/projects/swing-arm/final-stress.jpg", caption: "Final redesign. Max von Mises stress 8.11 MPa." },
        ],
      },
    ],
    links: [],
  },
  {
    id: "project-card-femur-plate",
    slug: "femur-bone-plate-fea",
    title: "Torsional Analysis of a Fractured Femur with a Titanium Bone Plate",
    category: "COMPUTATIONAL BIOMECHANICS / FEA",
    period: "",
    metrics: ["3.64 mm max deformation", "149.5 MPa peak stress", "~6.2× safety factor"],
    description:
      "Nonlinear static FEA of a midshaft femoral fracture fixed with a Ti-6Al-4V straight plate and six cortical screws. I modeled the construct in Ansys, bonded every interface, and ramped torsion from 0 to 45 N·m about the shaft. The plate stayed elastic - peak stress 149.5 MPa against a 930 MPa yield - while the 5.6× stiffness gap between titanium and cortical bone showed up as stress shielding at the fracture.",
    image: "/projects/femur-plate/cover-mesh.png",
    gallery: [],
    tags: ["Ansys", "Nonlinear FEA", "Ti-6Al-4V", "Bonded Contact", "Biomechanics"],
    writeup: [
      {
        heading: "Approach",
        paragraphs: [
          "A midshaft transverse femur fracture is fixed in surgery with a titanium plate so the bone can heal, but the plate has to carry bending, compression, and torsion from walking and stair climbing. I ran a nonlinear static structural analysis of a simplified, anatomically representative femur-plate construct in Ansys.",
          "The questions were whether the Ti-6Al-4V plate stays elastic under a physiological torque of 45 N·m, how stress and deformation split between cortical bone, trabecular bone, plate, and screws, and how large the safety margin is relative to titanium yield.",
        ],
      },
      {
        heading: "Geometry",
        paragraphs: [
          "The construct is ten bodies in three groups: two cortical halves as the dense outer shell, two trabecular halves as the softer core, one straight plate along the shaft, and six cortical screws. The fracture is a transverse gap at midshaft. The plate bridges it, three screws proximal and three distal.",
        ],
        figures: [
          { src: "/projects/femur-plate/cover.png", caption: "Fractured femur with a straight titanium plate and six cortical screws." },
        ],
      },
      {
        heading: "Materials",
        paragraphs: [
          "Bone is anisotropic and viscoelastic in the body. For a first-pass quasi-static check I used three linear isotropic materials. The cortical modulus of 17,000 MPa sits close to the femoral midshaft value of about 18,600 MPa reported by Peng et al. The stiffness mismatch with Ti-6Al-4V is about 5.6×, which is what drives the stress shielding in the discussion below. Trabecular bone's Poisson's ratio of 0.49 is the near-incompressible response of fluid-filled porous bone.",
        ],
        table: {
          headers: ["Material", "Young's modulus", "Poisson's ratio", "Density", "Tensile yield"],
          rows: [
            ["Cortical bone", "17,000 MPa", "0.45", "1,800 kg/m³", "-"],
            ["Trabecular bone", "1,000 MPa", "0.49", "250 kg/m³", "-"],
            ["Ti-6Al-4V (plate & screws)", "96,000 MPa", "0.36", "4,620 kg/m³", "930 MPa"],
          ],
        },
      },
      {
        heading: "Contacts, Mesh, and Loading",
        items: [
          { lead: "Bonded contacts.", text: "All ten interfaces were bonded, so nothing slides or separates. That fits a plate seated on cortex under screw compression, threads fully engaged in bone, and a fracture bridged by the plate. The contact tool later reported Sticking on every pair, so the mesh was not introducing a false gap." },
          { lead: "Mesh.", text: "Patch-independent meshing with body sizing, so the small screw-bone and plate-bone junctions still get elements. 33,047 nodes and 17,328 higher-order tetrahedra (SOLID187)." },
          { lead: "Boundary conditions.", text: "A fixed support on 27 faces of the femoral head stands in for the hip joint. A moment on 49 faces of the distal condyles twists the shaft about Z, ramped 0 to 15 to 30 to 45 N·m over three load steps. 45 N·m is in the range of diaphyseal torsion during gait and stair descent; Bergmann et al. measured hip contact forces from about 2.5× body weight in walking to about 2.8× on stairs." },
          { lead: "Solver.", text: "Large deflection on, so stiffness updates as the bone winds. Newton-Raphson with a direct sparse solver, results written at the end of each load step." },
        ],
        figures: [
          { src: "/projects/femur-plate/12_mesh.jpg", caption: "Tetrahedral mesh on the plated femur - 33,047 nodes, higher-order SOLID187 elements." },
          { src: "/projects/femur-plate/10_moment_ramp.jpg", caption: "Torsion about the shaft, ramped from 0 to 45 N·m on the distal condyles. The femoral head is fixed." },
        ],
      },
      {
        heading: "Results",
        table: {
          headers: ["Result", "Value", "Where"],
          rows: [
            ["Max total deformation", "3.64 mm", "Distal condyles"],
            ["Min deformation", "0 mm", "Fixed femoral head"],
            ["Peak von Mises stress", "149.5 MPa", "Screw holes at plate midspan"],
            ["Safety factor vs. Ti yield", "~6.2×", "930 / 149.5 MPa, still elastic"],
            ["Peak elastic strain", "9.24e-3", "Cortical bone at the fracture"],
            ["Peak screw strain", "5.02e-4", "Screws only, well below Ti yield strain"],
            ["Solver", "18 iterations", "Converged on all three load steps"],
          ],
        },
        paragraphs: [
          "Deformation is a clean torsion field: zero at the fixed head, 3.64 mm at the condyles, with a step across the fracture gap. The plate carries the torque across that gap. Stress peaks at the screw holes nearest the fracture, which is the expected stress-riser pattern, then falls off quickly into the cortex. Trabecular bone stays lightly stressed because it is so much softer. At 149.5 MPa against a 930 MPa yield, the titanium is not close to yielding.",
          "The bone is the tighter constraint. Peak elastic strain in the cortex at the fracture margins is 0.00924, under a rough yield strain of about 0.015, so the bone is still elastic but working harder than the plate. Screw strain is an order of magnitude below the yield strain of Ti-6Al-4V. The screws are transferring shear, not approaching failure.",
        ],
        figures: [
          { src: "/projects/femur-plate/14_total_deformation.jpg", caption: "Total deformation at 45 N·m. Zero at the fixed head, 3.64 mm at the distal end." },
          { src: "/projects/femur-plate/15_equivalent_stress.jpg", caption: "Equivalent von Mises stress. The peak is 149.5 MPa, against a 930 MPa yield for Ti-6Al-4V." },
          { src: "/projects/femur-plate/17_elastic_strain.jpg", caption: "Equivalent elastic strain. The peak, 0.00924, sits in the cortical bone at the fracture." },
        ],
      },
      {
        heading: "Lessons",
        items: [
          { lead: "A safe plate is not the same as a good fixation.", text: "A factor of about 6.2 on titanium yield says the hardware survives 45 N·m. Because the plate is 5.6× stiffer than cortical bone, it takes a disproportionate share of the load. That stress shielding protects the fracture while it heals and, over time, can starve the cortex of the load it needs. I came away treating stiffness match as a design requirement, not a side note under the safety factor." },
          { lead: "Each material has its own limit.", text: "The global peak stress sits in the titanium and looks comfortable against a 930 MPa yield. The cortical bone at the fracture is the part working harder, with a peak strain of 0.00924 against a yield strain near 0.015. The screws are another story again: their strain is about an order of magnitude below yield, so they are transferring shear, not approaching failure. I learned to check every body against its own allowable, instead of stopping at the reddest point on the contour." },
          { lead: "Where the color sits is the result.", text: "The deformation field is a clean wind-up about the shaft, zero at the head and 3.64 mm at the condyles, with a step across the fracture. Stress gathers at the screw holes nearest that gap and then falls off into the cortex. The trabecular core stays quiet because it is so much softer. Reading that pattern told me the plate is the bridge. The number in the legend only confirmed it." },
          { lead: "Contact is a modeling decision, and it sets the load path.", text: "Bonding every interface made the plate, screws, and bone move as one piece. That fits a plate seated on the cortex with the threads engaged, and the contact status stayed sticking, so the mesh was not opening a false gap. It also means this model cannot show the fracture slipping or the plate lifting off. If I want that behavior, the contact definition has to change, not the post-processing." },
          { lead: "The uncertain number is the one at the stress riser.", text: "The 149.5 MPa peak is at the screw holes, exactly where a mesh that is too coarse will invent or hide a concentration. I did not run a mesh-convergence study, so I trust the shape of the result more than I trust that peak to the last megapascal. Next time I would refine those holes until the peak stops moving, and only then quote it." },
          { lead: "What this model leaves out.", text: "Bone is not isotropic, the fracture gap has no callus, the load is one static twist rather than a gait cycle, and the muscles that actually load a femur are missing. Any of those would move the strain at the fracture. The analysis is a structural check of the construct, not a claim about how a plated femur heals." },
          { lead: "What I would run next.", text: "Fatigue at the peak screw hole, using a titanium strain-life or S-N curve, because a plate that survives one 45 N·m twist can still crack under walking. Then a combined compression, bending, and torsion case taken from measured hip forces. After that, a topology optimization of the plate to cut stiffness without giving up the safety factor, so the bone keeps more of the load." },
        ],
      },
    ],
    links: [],
  },
  {
    id: "project-card-tote-conveyor",
    slug: "tote-conveyor",
    title: "Tote conveyor for a fulfillment center",
    category: "CONVEYOR DESIGN",
    period: "",
    metrics: ["115 kg full load", "123 ft/min belt speed", "0 clashes"],
    description:
      "I designed a 3-meter powered belt conveyor that moves loaded totes between workstations. I sized the drive and belt from the load, modeled every part in SolidWorks, and cleared all clashes before calling it done.",
    image: "/projects/tote-conveyor/cover.png",
    gallery: [],
    tags: ["SolidWorks", "Belt Conveyor", "Drive Sizing", "Clash Detection"],
    links: [],
    writeup: [
      {
        heading: "The problem",
        paragraphs: [
          "I set the brief myself, based on a typical tote line. The conveyor has to take totes placed by hand or by a machine, carry them flat for 3 meters, and hand them to the next conveyor.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/hero.png", caption: "The finished SolidWorks model, seen from the operator side." },
        ],
      },
      {
        heading: "Requirements",
        table: {
          headers: ["Requirement", "Value"],
          rows: [
            ["Tote", "600 × 400 × 300 mm, up to 23 kg (51 lb)"],
            ["Throughput", "1,500 totes per hour, one every 1.5 m of belt"],
            ["Worst-case load", "Five totes end to end, 115 kg"],
            ["Belt", "508 mm (20 in) wide, on a steel slider bed"],
            ["Working height", "762 mm (30 in), can be lowered by up to 50 mm"],
            ["Safety", "Guarded pinch points, and a stop cord along the operator side"],
          ],
        },
      },
      {
        heading: "Sizing the drive and belt",
        paragraphs: [
          "The belt slides over a steel bed, so friction sets almost everything. I used the Siegling method for light conveyor belts with a friction value of 0.33. Siegling says worn, dirty surfaces can reach 1.5 times that, so I sized the drive for the worn case.",
          "Belt pull = friction × gravity × (load + half the belt) + return rollers = 389 N clean, 582 N worn",
        ],
      },
      {
        heading: "Drive and belt results",
        table: {
          headers: ["Result", "Value", "Check"],
          rows: [
            ["Tight-side belt tension", "902 N, or 1.8 N per mm of width", "Assumed belt limit is 12 N per mm"],
            ["Slack-side belt tension", "320 N", "Enough grip at 200° of wrap"],
            ["Motor power needed, worn", "394 W", "0.55 kW motor leaves a 1.4 margin"],
            ["Shaft torque at start-up, worn", "34 N·m", "Drive is rated 41 N·m"],
            ["Drive shaft stress", "23 MPa", "Far below the yield of 1045 steel"],
            ["Take-up travel needed", "10 mm", "35 mm available each way"],
            ["Side rail sag, full load", "0.16 mm over 2 m", "Very stiff"],
            ["Slider bed sag under one tote", "0.8 mm", "Bed is stiffened every 600 mm"],
          ],
        },
      },
      {
        heading: "Drive end",
        paragraphs: [
          "A gearmotor slides straight onto the drive shaft, so there is no chain or belt drive to guard. A bolt through a rubber bushing stops the gearbox from turning. The drive pulley is rubber-covered for grip and slightly thicker in the middle, which keeps the belt centered.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/drive.png", caption: "Drive assembly" },
          { src: "/projects/tote-conveyor/drive-installed.png", caption: "Installed on the frame" },
          { src: "/projects/tote-conveyor/drive-exploded.png", caption: "Exploded drive: shaft, pulley, bearings, gearbox, motor and torque arm." },
        ],
      },
      {
        heading: "Belt path",
        paragraphs: [
          "A small roller next to each end pulley lifts the return belt. That raises the wrap around the drive pulley from 180° to 200°, so the belt can pull harder before it slips.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/wrap.png", caption: "Extra wrap at the drive pulley" },
          { src: "/projects/tote-conveyor/belt.png", caption: "Near rail removed to show the belt" },
        ],
      },
      {
        heading: "Belt tensioning",
        paragraphs: [
          "Belt tension pulls the tail pulley toward the drive. Two screws push its bearings the other way, along slots in the side rails. Turning them separately also steers the belt if it drifts to one side.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/takeup.png", caption: "Take-up assembly" },
          { src: "/projects/tote-conveyor/takeup-covered.png", caption: "Covered, with the screw still reachable" },
        ],
      },
      {
        heading: "Frame and stands",
        paragraphs: [
          "Two formed steel channels carry the bed, pulleys and guards. The stands telescope, so the belt can drop 25 or 50 mm to match the next conveyor or the operator.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/frame.png", caption: "Frame, bed and stands" },
          { src: "/projects/tote-conveyor/stand.png", caption: "Adjustable stand" },
        ],
      },
      {
        heading: "Safety and ergonomics",
        paragraphs: [
          "Pinch points are covered. The end pulleys, shaft ends and return rollers all sit behind guards. The guards are yellow so a missing one is easy to spot.",
          "The stop cord is within reach. It runs along the operator side to a switch with a red stop button.",
          "Loading is at a good height. The belt sits at 762 mm, the height the NIOSH lifting equation treats as ideal. At a 40 cm reach, that equation still allows only about 14 kg even in ideal conditions. So hand-loaded totes should stay under 14 kg, and the 23 kg limit is for machine loading.",
          "The loading end is open. The side guide on the operator side starts 950 mm in, so people don’t have to lift totes over it.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/far-side.png", caption: "The drive, control panel and motor are on the far side, away from the operator." },
        ],
      },
      {
        heading: "Clash detection",
        paragraphs: [
          "My first full model had 25 pairs of parts running into each other. Most were around the bearings, where covers, guards, rollers and bolts compete for space. I shared bolts between the covers and guards, trimmed the covers around the roller nuts, and moved the stop switch. SolidWorks then reported zero interferences across all 264 parts.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/exploded.png", caption: "Exploded view of the whole conveyor." },
        ],
      },
      {
        heading: "Main parts",
        table: {
          headers: ["Item", "Qty", "Type", "Notes"],
          rows: [
            ["Side rail", "2", "Made", "3 mm formed steel, 170 mm deep"],
            ["Slider bed", "1", "Made", "3 mm galvanized, five stiffeners"],
            ["Adjustable stand", "2", "Made", "50 and 60 mm square tube"],
            ["Drive and tail pulleys", "2", "Made", "100 mm diameter"],
            ["Drive shaft", "1", "Made", "1045 steel, 30 mm, stepped to 25 mm"],
            ["Guards and covers", "6", "Made", "2 mm sheet, painted yellow"],
            ["Conveyor belt", "1", "Bought", "2 mm thick, 508 mm wide"],
            ["Gearmotor", "1", "Bought", "0.55 kW, 15:1, hollow shaft"],
            ["Flange bearing", "4", "Bought", "UCFL205, 25 mm bore"],
            ["Return roller", "4", "Bought", "48 mm diameter"],
            ["Photo eye and reflector", "2", "Bought", "Detect totes at each end"],
            ["Stop switch and cord", "1", "Bought", "Operator side"],
            ["Control panel", "1", "Bought", "Speed drive and disconnect"],
          ],
        },
        paragraphs: [
          "The conveyor weighs about 243 kg without totes.",
        ],
        figures: [
          { src: "/projects/tote-conveyor/side-rail.png", caption: "Side rail" },
          { src: "/projects/tote-conveyor/slider-bed.png", caption: "Slider bed" },
          { src: "/projects/tote-conveyor/drive-shaft.png", caption: "Drive shaft" },
          { src: "/projects/tote-conveyor/drive-pulley.png", caption: "Drive pulley" },
          { src: "/projects/tote-conveyor/bearing.png", caption: "Bearing housing" },
          { src: "/projects/tote-conveyor/gearbox.png", caption: "Gearbox" },
          { src: "/projects/tote-conveyor/upper-stand.png", caption: "Upper stand" },
          { src: "/projects/tote-conveyor/lower-stand.png", caption: "Lower stand" },
          { src: "/projects/tote-conveyor/tail-guard.png", caption: "Tail guard" },
        ],
      },
    ],
  },
  {
    id: "project-card-vehicle-aero",
    slug: "vehicle-aerodynamics-cfd",
    title: "Effect of Accessories on Vehicle Aerodynamics - CFD Study",
    category: "AUTOMOTIVE / CFD",
    period: "",
    metrics: ["Cd 0.3441 → 0.2872 (−16.5%)", "1.1M-element mesh", "150 km/h inlet"],
    description:
      "Modelled a Koenigsegg Jesko Absolut in SolidWorks and ran ANSYS Fluent CFD (k-ε, 1,098,393 elements) across spoiler, wing, diffuser, and fin configurations at 150 km/h. The spoiler + diffuser combination cut drag coefficient 16.53% below baseline while diffusers reduced drag in every tested case; wings traded +27.8% drag for significant downforce (Cl −0.115 with diffuser). Findings drawn from pressure contours and velocity streamline analysis.",
    image: "/projects/vehicle-aero/13_cfd_mesh.jpg",
    gallery: [
      { src: "/projects/vehicle-aero/01_blueprint_dimensions.jpg", caption: "Body modelled from blueprints - 4320 × 1990 × 1090 mm" },
      { src: "/projects/vehicle-aero/02_baseline_cad_iso_side.jpg", caption: "Baseline body - SolidWorks model" },
      { src: "/projects/vehicle-aero/03_cad_spoiler.jpg", caption: "Lip spoiler geometry" },
      { src: "/projects/vehicle-aero/04_cad_rear_wing.jpg", caption: "Rear wing - 1700 mm span, 33.9° angle of attack" },
      { src: "/projects/vehicle-aero/05_cad_diffuser_part_dims.jpg", caption: "Diffuser part - 1000 mm long, 17°, 7.5 mm blades" },
      { src: "/projects/vehicle-aero/06_cad_diffuser_part_side.jpg", caption: "Diffuser profile" },
      { src: "/projects/vehicle-aero/07_cad_diffuser_on_car.jpg", caption: "Diffuser mounted on the body" },
      { src: "/projects/vehicle-aero/08_cad_fins.jpg", caption: "Mid-rear fins, 25 mm thick" },
      { src: "/projects/vehicle-aero/09_cad_spoiler_plus_diffuser.jpg", caption: "Spoiler + diffuser combination" },
      { src: "/projects/vehicle-aero/10_cad_wing_plus_diffuser.jpg", caption: "Wing + diffuser combination" },
      { src: "/projects/vehicle-aero/11_cad_fins_plus_diffuser.jpg", caption: "Fins + diffuser combination" },
      { src: "/projects/vehicle-aero/12_cfd_control_volume.jpg", caption: "Virtual wind tunnel - 12 × 4 × 8 m, 150 km/h inlet, moving ground" },
      { src: "/projects/vehicle-aero/13_cfd_mesh.jpg", caption: "Mesh - ~1.1M elements, refined at the surface" },
      { src: "/projects/vehicle-aero/14_streamlines_cases_a-d.jpg", caption: "Streamlines - baseline, spoiler, wing, diffuser" },
      { src: "/projects/vehicle-aero/15_streamlines_cases_e-h.jpg", caption: "Streamlines - fins and combinations" },
      { src: "/projects/vehicle-aero/16_velocity_contours_a-d.jpg", caption: "Velocity contours - baseline, spoiler, wing, diffuser" },
      { src: "/projects/vehicle-aero/17_velocity_contour_e_fins.jpg", caption: "Velocity contour - fins" },
      { src: "/projects/vehicle-aero/18_velocity_contours_f-h.jpg", caption: "Velocity contours - spoiler/wing/fins + diffuser" },
      { src: "/projects/vehicle-aero/19_chart_drag_coefficient.jpg", caption: "Drag coefficient by configuration" },
      { src: "/projects/vehicle-aero/20_chart_lift_coefficient.jpg", caption: "Lift coefficient by configuration" },
      { src: "/projects/vehicle-aero/21_chart_drag_force.jpg", caption: "Drag force by configuration" },
      { src: "/projects/vehicle-aero/22_chart_lift_force.jpg", caption: "Lift force by configuration" },
    ],
    writeup: [
      {
        heading: "Approach",
        paragraphs: [
          "The question was simple: which aero add-ons actually reduce drag on a high-performance car, and what do the others cost you? I modeled the body of a Koenigsegg Jesko Absolut in SolidWorks from its blueprints (4320 × 1990 × 1090 mm, 90 mm ground clearance). Then I built eight versions of it: the stock body, each of four add-ons on its own (lip spoiler, rear wing, rear diffuser, fins), and three combinations with the diffuser. All eight ran through ANSYS Fluent under the same conditions, so the only thing changing between runs was the geometry.",
        ],
      },
      {
        heading: "Key Design Decisions",
        items: [
          { lead: "Every case ran under the same conditions.", text: "The car sat in a virtual wind tunnel 12 × 4 × 8 m. Air entered at 150 km/h - the speed where the add-ons start to matter - and the ground moved at the same speed to mimic a real road instead of a stationary floor. The outlet was open to ambient pressure. The car's frontal area of 1.98 m² blocks about 6% of the tunnel's cross-section, so the walls don't distort the flow much." },
          { lead: "Rear wing.", text: "1700 mm span at a 33.9° angle of attack, to test the classic trade of downforce for drag." },
          { lead: "Diffuser.", text: "1000 mm long, angled at 17°, with 7.5 mm blades. A steeper angle risks the flow separating and adding drag; a shallower one does very little." },
          { lead: "Fins.", text: "25 mm thick, placed at the mid-rear like the real Jesko Absolut's." },
          { lead: "Mesh and turbulence model.", text: "The mesh had about 1.1 million elements, finer close to the car's surface. I used the standard k-ε turbulence model with wall functions because it converges reliably and is cheap to run on a student setup. Solutions were run to a residual of 1e-4." },
        ],
      },
      {
        heading: "Results",
        table: {
          headers: ["Configuration", "Cd", "Change in drag", "Cl"],
          rows: [
            ["Baseline", "0.344", "-", "0.718"],
            ["Spoiler + diffuser", "0.287", "−16.5%", "0.317"],
            ["Spoiler", "0.292", "−15.2%", "0.318"],
            ["Diffuser", "0.334", "−2.8%", "0.688"],
            ["Fins", "0.339", "−1.6%", "0.617"],
            ["Rear wing", "0.477", "+38.5%", "−0.050"],
            ["Wing + diffuser", "0.472", "+37.0%", "−0.115"],
          ],
        },
        paragraphs: [
          "The spoiler did most of the work. On its own it cut drag by 15% and lift by 56%, because it shrinks the low-pressure wake behind the car, as the velocity contours show. Adding the diffuser to it gave the best result overall: 16.5% less drag, which works out to about 121 N less at 150 km/h.",
          "The rear wing was the only add-on that produced real downforce. The price was 38% more drag and the largest recirculation zone of any case. The diffuser lowered drag in every combination it was added to.",
        ],
      },
      {
        heading: "Lessons",
        items: [
          { lead: "An add-on's job is not always lower drag.", text: "The fins cut drag by less than 2%, yet Koenigsegg puts them on its lowest-drag car. Their purpose is stability at high speed, which a drag-and-lift study can't measure. What a part is for decides how you should judge it." },
          { lead: "Drag and downforce pull against each other.", text: "The wing made the car worse for top speed and better for cornering. The right choice depends on what the car is being designed to do, not on one number." },
          { lead: "Look at the flow, not just the coefficients.", text: "The streamlines and velocity contours explained every number in the table. The less the flow separated at the rear, the lower the drag." },
          { lead: "What I'd do differently.", text: "I simulated only at 150 km/h and scaled the forces to 70 and 300 km/h, which assumes Cd stays constant with speed. I'd run each speed separately. I'd also run a mesh-independence study, lengthen the domain so the wake has room to develop, and try k-ω SST, which predicts flow separation better. That matters here because separation is exactly what the add-ons change." },
        ],
      },
    ],
    tags: ["SolidWorks", "ANSYS Fluent", "k-ε Turbulence", "Aero Optimization"],
    links: [],
  },
  {
    id: "project-card-g502-dfma",
    slug: "logitech-g502-dfma",
    series: "dfma",
    title: "Logitech G502 DFMA redesign",
    category: "DFMA REDESIGN",
    period: "",
    metrics: ["17% fewer parts", "18% less assembly time", "DFA index 21.4"],
    description:
      "I redesigned the inside of the Logitech G502 Hero mouse for easier assembly. Three snap-fit changes removed 6 parts and cut assembly time by 18%.",
    image: "/projects/g502-dfma/cover.png",
    gallery: [],
    tags: ["SolidWorks", "DFMA", "Boothroyd-Dewhurst", "Snap-fit"],
    links: [],
    writeup: [
      {
        heading: "Approach",
        paragraphs: [
          "The Logitech G502 is one of the most popular gaming mice ever made, with more than 21 million sold across all versions. At that volume, even a few cents per mouse matters. I looked for small changes that would make it faster to build without affecting how it looks, feels or tracks.",
          "I built the part list from published teardowns, modeled the mouse in SolidWorks, and scored every assembly step with the Boothroyd-Dewhurst DFA method. The original has 36 parts, including 11 screws. Fasteners take 100 of the 223 seconds of assembly time.",
        ],
        figures: [
          { src: "/projects/g502-dfma/hero.png", caption: "SolidWorks model of the G502 Hero." },
          { src: "/projects/g502-dfma/underside.png", caption: "Underside of the original mouse, with the feet and weight cover." },
          { src: "/projects/g502-dfma/exploded.png", caption: "Exploded views. Five screws and the wheel pin are gone in the redesign." },
        ],
      },
      {
        heading: "Clips for the main board",
        paragraphs: [
          "Three screws held the board to the bottom shell. I replaced them with three clips and three locating pins molded into the shell. Logitech already does this on its G600 mouse, where a Fictiv teardown found the board held by clips alone.",
          "Each clip bends 0.7 mm during assembly, about 1.1% strain, against roughly 1.5% allowed for PC/ABS in the Bayer snap-fit guide.",
        ],
        figures: [
          { src: "/projects/g502-dfma/shell.png", caption: "Bottom shell. The screw posts become clips and pins." },
        ],
      },
      {
        heading: "A wheel cradle that snaps into the board",
        paragraphs: [
          "Two screws held the cradle that carries the scroll wheel. I gave it two legs that snap through slots in the board.",
        ],
        figures: [
          { src: "/projects/g502-dfma/cradle.png", caption: "Redesigned cradle with snap legs and open wheel seats." },
        ],
      },
      {
        heading: "A wheel with its own pivot pins",
        paragraphs: [
          "A loose pin held the wheel in place. I molded two short pins onto the wheel carrier, and they snap into open seats in the cradle.",
        ],
        figures: [
          { src: "/projects/g502-dfma/wheel.png", caption: "Two screws and a loose pin are replaced by snaps." },
        ],
      },
      {
        heading: "What I chose not to change",
        paragraphs: [
          "The two sensor screws stay because sensor height affects tracking. The four case screws stay because they hold the mouse together when it is dropped and let it be opened for repair.",
        ],
        figures: [
          { src: "/projects/g502-dfma/inside.png", caption: "Both designs with the top shell removed." },
        ],
      },
      {
        heading: "Results",
        table: {
          headers: ["Measure", "Original", "Redesign", "Change"],
          rows: [
            ["Parts", "36", "30", "-6"],
            ["Screws", "11", "6", "-5"],
            ["Fastening time", "100 s", "55 s", "-45%"],
            ["Assembly time", "223 s", "182 s", "-18%"],
            ["DFA index (higher is better)", "17.5", "21.4", "+3.9"],
          ],
        },
      },
      {
        heading: "Where the savings came from",
        table: {
          headers: ["Change", "Parts removed", "Time saved"],
          rows: [
            ["Main board clips", "3", "22 s"],
            ["Snap-in wheel cradle", "2", "14 s"],
            ["Molded wheel pivots", "1", "5 s"],
            ["Total", "6", "41 s"],
          ],
        },
        paragraphs: [
          "I estimate a saving of $0.17 per mouse built in China, or $0.78 in the US. That includes $40,000 of assumed extra mold work spread over 3 million units, which pays back after about 220,000 mice.",
        ],
      },
      {
        heading: "Takeaways",
        paragraphs: [
          "Clips are not free. Each one needs a mold feature, enough length to bend without cracking, and a reason to trust it. Finding the same solution in another Logitech mouse gave me that reason for the main board.",
          "Inner dimensions are my estimates, the times come from DFA charts, and the redesign has not been built. The teardown never opens the top shell, so I counted it as one part. A drop test would be my next step, because a clip can release in a way a screw cannot.",
          "Part list from iFixit.",
        ],
      },
    ],
  },
  {
    id: "project-card-bl660-dfma",
    slug: "ninja-bl660-dfma",
    series: "dfma",
    title: "Ninja blender DFMA redesign",
    category: "DFMA REDESIGN",
    period: "",
    metrics: ["26% fewer parts", "29% less assembly time", "DFA index 8.0"],
    description:
      "I redesigned the base of the Ninja BL660 blender for easier assembly. Three simple changes removed 11 parts and cut assembly time by 29%.",
    image: "/projects/bl660-dfma/cover.png",
    gallery: [],
    tags: ["SolidWorks", "DFMA", "Boothroyd-Dewhurst", "Snap-fit"],
    links: [],
    writeup: [
      {
        heading: "Approach",
        paragraphs: [
          "Most of the attention on a blender goes to the pitcher. The assembly work is in the base: a motor, a fan, a circuit board and five plastic shells, all held together with screws. I wanted to see how much of that work I could remove without changing how the blender works or looks.",
          "I built the part list from published teardown guides, modeled the base in SolidWorks, and scored every assembly step with the Boothroyd-Dewhurst DFA method. The original has 43 parts, and 22 of them are screws. Fasteners take 207 of the 317 seconds of assembly time, so that is where I focused.",
        ],
        figures: [
          { src: "/projects/bl660-dfma/hero.png", caption: "SolidWorks model of the Ninja BL660. The pitcher is shown for context." },
          { src: "/projects/bl660-dfma/views.png", caption: "My SolidWorks model of the original base." },
          { src: "/projects/bl660-dfma/exploded.png", caption: "Exploded views. The trim ring and ten screws are gone in the redesign." },
        ],
      },
      {
        heading: "One bottom panel instead of a panel and a ring",
        paragraphs: [
          "The original has a separate trim ring with a hole that the power cord must be threaded through. I made the ring the wall of the bottom panel and opened the hole into a notch, so the cord just drops in. Three hooks at the front replace three of the five screws.",
        ],
        figures: [
          { src: "/projects/bl660-dfma/base.png", caption: "The ring becomes the wall of the panel, and hooks hold the front edge." },
        ],
      },
      {
        heading: "A button frame that snaps on",
        paragraphs: [
          "I replaced all five screws with three tabs and two snaps. Pressing a button pushes the frame toward the housing, so the snaps carry very little load. Each one bends 0.9 mm during assembly, about 0.7% strain, against roughly 1.5% allowed for PC/ABS in the Bayer snap-fit guide.",
        ],
        figures: [
          { src: "/projects/bl660-dfma/frame.png", caption: "Button frame from below." },
        ],
      },
      {
        heading: "Hooks on one side of the circuit board",
        paragraphs: [
          "Two molded hooks hold the front edge. I kept the two screws near the motor because the motor vibrates and the buttons press on the board.",
        ],
        figures: [
          { src: "/projects/bl660-dfma/inside.png", caption: "Both designs with the motor cover removed." },
        ],
      },
      {
        heading: "What I chose not to change",
        paragraphs: [
          "The six motor cover screws keep fingers away from the fan and mains wiring, and the clamp stops the cord from being pulled out. Removing them would have raised the DFA score, but not made a better product.",
        ],
      },
      {
        heading: "Results",
        table: {
          headers: ["Measure", "Original", "Redesign", "Change"],
          rows: [
            ["Parts", "43", "32", "-11"],
            ["Screws", "22", "12", "-10"],
            ["Fastening time", "207 s", "129 s", "-38%"],
            ["Assembly time", "317 s", "225 s", "-29%"],
            ["DFA index (higher is better)", "5.7", "8.0", "+2.3"],
          ],
        },
      },
      {
        heading: "Where the savings came from",
        table: {
          headers: ["Change", "Parts removed", "Time saved"],
          rows: [
            ["One-piece bottom panel", "4", "40 s"],
            ["Snap-on button frame", "5", "36 s"],
            ["Circuit board hooks", "2", "16 s"],
            ["Total", "11", "92 s"],
          ],
        },
        paragraphs: [
          "I estimate a saving of $0.33 per blender built in China, or $1.72 in the US. That includes $60,000 of assumed extra mold work spread over 1.5 million units, which pays back after about 161,000 blenders.",
        ],
      },
      {
        heading: "Takeaways",
        paragraphs: [
          "The biggest gain came from rethinking the bottom of the blender, not just swapping screws for snaps. One new panel removed a part, three screws and the awkward cord step at once.",
          "The model is scaled from teardown photos, the times come from DFA charts, and the redesign has not been built. I would prototype the bottom panel first, because its hooks carry load when the suction feet stick to the counter.",
          "Part list from iFixit.",
        ],
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    name: "Engineering Methods",
    items: ["FEA", "FMEA", "GD&T", "Root Cause Analysis", "Tolerance Analysis", "DFM", "DFMA", "DFMEA", "CFD", "Failure Analysis", "Bills of Materials (BOMs)", "DOE", "Product Life Cycle Assessment"],
  },
  {
    name: "CAD & FEA",
    items: ["SolidWorks", "AutoCAD", "Fusion 360", "ANSYS", "CATIA", "Abaqus"],
  },
  {
    name: "Testing",
    items: ["LabVIEW", "DAQ", "Sensor Integration", "Signal Processing", "NI Signal Express", "Frequency-Domain Analysis", "Arduino", "FFT"],
  },
  {
    name: "Manufacturing & Hardware",
    items: ["CNC Machining", "3D Printing (FDM, SLA, SLS)", "Laser Cutting", "Milling", "Lathe", "Welding", "Injection Molding", "Compression Molding", "Soldering", "CMM"],
  },
  {
    name: "Programming / Data",
    items: ["MATLAB", "Simulink", "Python", "Arduino IDE", "MS Excel"],
  },
];

export const EDUCATION = [
  {
    id: "education-card-ucdavis",
    degree: "Master of Science in Mechanical & Aerospace Engineering",
    institution: "University of California, Davis",
    period: "EXPECTED MAR 2027",
    gpa: "3.71 / 4.0",
    coursework: ["Advanced Manufacturing", "Advanced Mechanical Design", "Mechanical Performance of Materials", "Modern Manufacturing Technologies"],
  },
  {
    id: "education-card-somaiya",
    degree: "Bachelor of Technology in Mechanical Engineering, Honors in Design",
    institution: "Somaiya Vidyavihar University, Mumbai",
    period: "GRADUATED JUN 2024",
    gpa: "8.4 / 10",
    coursework: ["Mechanical System Design", "Failure Analysis", "Elements of Machine Design", "Strength of Mechanical Components"],
  },
];

export const INQUIRY_TYPES = ["Job Opportunity", "Research Collaboration", "Internship", "General"];
