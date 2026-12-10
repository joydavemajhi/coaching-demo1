// ExamEdgePrepHub Question Bank (CBSE & ICSE/ISC Class 10 & 12)
const BOARD_BLUEPRINTS = {
  "CBSE_10_Maths": "CBSE 2027 Blueprint: Number Systems (6), Algebra (20), Coord. Geometry (6), Geometry (15), Trigonometry (12), Mensuration (10), Stats & Prob (11) • Includes Assertion-Reason & Case-Study MCQs.",
  "CBSE_10_Science": "CBSE 2027 Blueprint: Chemical Substances (25), World of Living (25), Natural Phenomena (12), Effects of Current (13), Natural Resources (5) • Competency & Assertion-Reason Pattern.",
  "CBSE_10_Computer": "CBSE 2027 Blueprint (IT 402 / CA 165): Networking & Internet, HTML/CSS, Cyber Ethics, Digital Docs & Spreadsheets • Application MCQs.",
  "ICSE_10_Maths": "CISCE ICSE Pattern: Commercial Maths (GST, Banking, Shares), Algebra (Quadratic, Matrices, AP/GP), Geometry, Mensuration, Trigonometry, Statistics & Probability.",
  "ICSE_10_Science": "CISCE ICSE Pattern: Physics (Force, Light, Sound, Electricity), Chemistry (Periodic Table, Bonding, Metallurgy), Biology (Cell Division, Transpiration, Circulation).",
  "ICSE_10_Computer": "CISCE Computer Applications (Java): OOP Concepts, Constructors, User-Defined Methods, String & Math Library Classes, Arrays & Output Prediction.",
  "CBSE_12_Maths": "CBSE 2027 Blueprint: Relations & Functions (8), Algebra (10), Calculus (35), Vectors & 3D (14), Linear Programming (5), Probability (8).",
  "CBSE_12_Physics": "CBSE 2027 Blueprint: Electrostatics & Current (16), Magnetism & AC (17), EM Waves & Optics (18), Dual Nature & Atoms/Nuclei (12), Electronic Devices (7).",
  "CBSE_12_Computer": "CBSE 2027 Blueprint (Code 083): Python Functions, Text/Binary Files & Stack (40), Computer Networks (10), Database & SQL (20).",
  "ISC_12_Maths": "CISCE ISC Pattern: Section A — Relations & Functions, Inverse Trig, Determinants, Differential & Integral Calculus, Differential Equations, Probability & Regression.",
  "ISC_12_Physics": "CISCE ISC Pattern: Electrostatics, Current Electricity, Magnetism & EMI, Ray & Wave Optics, Dual Nature, Atoms/Nuclei & Semiconductors.",
  "ISC_12_Computer": "CISCE ISC Computer Science (Java): Boolean Algebra, Logic Gates, Recursion, Inheritance, Stacks, Queues, Binary Trees & Complexity."
};

const TEST_BANK = [
  {
    id: "cbse_10_math_demo", board: "CBSE", cls: "10", subject: "Maths",
    title: "Free Demo: CBSE Class 10 Maths (Board Pattern)",
    meta: "10 Questions • 12 Mins • Competency & Assertion-Reason",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Real Numbers", "q": "1. If two positive integers a and b are written as a = x³y² and b = xy³, where x, y are prime numbers, then HCF(a, b) is:", "opts": ["xy", "xy²", "x³y³", "x²y²"], "ans": 1, "exp": "HCF takes the smallest power of each common prime factor: x¹ × y² = xy²."},
      {"ch": "Polynomials", "q": "2. If α and β are zeroes of f(x) = x² - 7x + 12, then the value of 1/α + 1/β is:", "opts": ["7/12", "-7/12", "12/7", "5/12"], "ans": 0, "exp": "1/α + 1/β = (α + β)/(αβ) = 7/12."},
      {"ch": "Quadratic Equations", "q": "3. The quadratic equation 2x² - √5x + 1 = 0 has:", "opts": ["Two distinct real roots", "Two equal real roots", "No real roots", "More than 2 real roots"], "ans": 2, "exp": "D = b² - 4ac = (-√5)² - 4(2)(1) = 5 - 8 = -3 < 0, so no real roots."},
      {"ch": "Arithmetic Progressions", "q": "4. Which term of the AP: 21, 18, 15, ... is -81?", "opts": ["33rd", "34th", "35th", "36th"], "ans": 2, "exp": "a + (n-1)d = -81 => 21 + (n-1)(-3) = -81 => n = 35."},
      {"ch": "Coordinate Geometry", "q": "5. The ratio in which the x-axis divides the line segment joining A(3, 6) and B(12, -3) is:", "opts": ["2 : 1", "1 : 2", "3 : 1", "1 : 3"], "ans": 0, "exp": "On x-axis, y = 0 => (-3k + 6)/(k + 1) = 0 => k = 2 : 1."},
      {"ch": "Trigonometry", "q": "6. If sin θ + cos θ = √2 cos θ (θ ≠ 90°), then the value of tan θ is:", "opts": ["√2 - 1", "√2 + 1", "√2", "-√2"], "ans": 0, "exp": "Dividing by cos θ: tan θ + 1 = √2 => tan θ = √2 - 1."},
      {"ch": "Circles", "q": "7. From a point Q, the length of the tangent to a circle is 24 cm and distance from centre is 25 cm. Radius is:", "opts": ["7 cm", "12 cm", "15 cm", "24.5 cm"], "ans": 0, "exp": "r = √(25² - 24²) = √49 = 7 cm."},
      {"ch": "Surface Areas & Volumes", "q": "8. Two cubes each of volume 64 cm³ are joined end to end. Surface area of resulting cuboid is:", "opts": ["128 cm²", "160 cm²", "192 cm²", "256 cm²"], "ans": 1, "exp": "Side a = 4 cm. Cuboid: 8×4×4. SA = 2(32 + 16 + 32) = 160 cm²."},
      {"ch": "Probability", "q": "9. Two dice are thrown simultaneously. Probability of getting a doublet is:", "opts": ["1/36", "1/6", "5/6", "1/12"], "ans": 1, "exp": "Doublets: (1,1),(2,2),(3,3),(4,4),(5,5),(6,6) = 6/36 = 1/6."},
      {"ch": "Triangles (Assertion-Reason)", "passage": "Assertion (A): If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.\nReason (R): Line segment joining the mid-points of any two sides of a triangle is parallel to the third side.", "q": "10. Choose the correct option for Assertion (A) and Reason (R):", "opts": ["Both A and R are true, and R is correct explanation of A", "Both A and R are true, but R is NOT correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "ans": 1, "exp": "A is Converse of BPT and R is Mid-point Theorem; both true, R is a special case."}
    ]
  },
  {
    id: "cbse_10_math_set1", board: "CBSE", cls: "10", subject: "Maths",
    title: "Set 1: CBSE Class 10 Full Syllabus Board Paper",
    meta: "20 Questions • 25 Mins • Full Unit Weightage + Case Study",
    timeMins: 25, isPro: true,
    questions: [
      {"ch": "Real Numbers", "q": "1. Largest number which divides 70 and 125, leaving remainders 5 and 8 respectively, is:", "opts": ["13", "65", "875", "1750"], "ans": 0, "exp": "HCF(70 - 5, 125 - 8) = HCF(65, 117) = 13."},
      {"ch": "Real Numbers", "q": "2. If LCM(x, 18) = 36 and HCF(x, 18) = 2, then x is:", "opts": ["2", "3", "4", "1"], "ans": 2, "exp": "18x = 2 × 36 => x = 4."},
      {"ch": "Polynomials", "q": "3. A quadratic polynomial whose zeroes are -3 and 4 is:", "opts": ["x² - x + 12", "x² + x + 12", "x² - x - 12", "2x² + 2x - 24"], "ans": 2, "exp": "x² - (-3+4)x + (-3)(4) = x² - x - 12."},
      {"ch": "Linear Equations", "q": "4. For what value of k will 3x + y = 1 and (2k - 1)x + (k - 1)y = 2k + 1 have no solution?", "opts": ["k = 1", "k = 2", "k = -2", "k = 3"], "ans": 1, "exp": "3/(2k-1) = 1/(k-1) => 3k - 3 = 2k - 1 => k = 2."},
      {"ch": "Quadratic Equations", "q": "5. If one root of 3x² + kx + 8 = 0 is 2, then the value of k is:", "opts": ["-10", "10", "-14", "14"], "ans": 0, "exp": "3(4) + 2k + 8 = 0 => 2k = -20 => k = -10."},
      {"ch": "Arithmetic Progressions", "q": "6. The sum of first n odd natural numbers is:", "opts": ["2n - 1", "2n + 1", "n²", "n² - 1"], "ans": 2, "exp": "Sn = n/2 [2(1) + (n-1)2] = n²."},
      {"ch": "Triangles", "q": "7. In ΔABC, DE ∥ BC. If AD = 3 cm, DB = 4 cm and AE = 6 cm, then EC equals:", "opts": ["6 cm", "8 cm", "9 cm", "12 cm"], "ans": 1, "exp": "By BPT, 3/4 = 6/EC => EC = 8 cm."},
      {"ch": "Triangles", "q": "8. Sides of two similar triangles are in ratio 4 : 9. Areas of these triangles are in ratio:", "opts": ["2 : 3", "4 : 9", "81 : 16", "16 : 81"], "ans": 3, "exp": "Ratio of areas = 4² : 9² = 16 : 81."},
      {"ch": "Coordinate Geometry", "q": "9. The midpoint of segment joining (-5, 7) and (-1, 3) is:", "opts": ["(-3, 7)", "(-3, 5)", "(-1, 5)", "(5, -3)"], "ans": 1, "exp": "((-5-1)/2, (7+3)/2) = (-3, 5)."},
      {"ch": "Coordinate Geometry", "q": "10. Distance between (a cos θ + b sin θ, 0) and (0, a sin θ - b cos θ) is:", "opts": ["a² + b²", "a + b", "a² - b²", "√(a² + b²)"], "ans": 3, "exp": "√[(a cosθ + b sinθ)² + (a sinθ - b cosθ)²] = √(a² + b²)."},
      {"ch": "Trigonometry", "q": "11. Value of (sec A + tan A)(1 - sin A) is:", "opts": ["sec A", "sin A", "cosec A", "cos A"], "ans": 3, "exp": "[(1 + sin A)/cos A](1 - sin A) = cos² A / cos A = cos A."},
      {"ch": "Applications of Trigonometry", "q": "12. If shadow of a tower is √3 times its height, angle of elevation of sun is:", "opts": ["30°", "45°", "60°", "90°"], "ans": 0, "exp": "tan θ = h / (√3 h) = 1/√3 => θ = 30°."},
      {"ch": "Circles", "q": "13. Tangents PA and PB from P to circle with centre O are inclined at 80°. ∠POA is:", "opts": ["50°", "60°", "70°", "80°"], "ans": 0, "exp": "∠AOB = 100°, so ∠POA = 100°/2 = 50°."},
      {"ch": "Areas Related to Circles", "q": "14. Area of a sector of angle p (in degrees) of a circle with radius R is:", "opts": ["(p/180) × 2πR", "(p/180) × πR²", "(p/360) × 2πR", "(p/720) × 2πR²"], "ans": 3, "exp": "(p/720) × 2πR² = (p/360) × πR²."},
      {"ch": "Surface Areas & Volumes", "q": "15. A cone, hemisphere and cylinder stand on equal bases and have same height. Ratio of volumes:", "opts": ["1 : 2 : 3", "2 : 1 : 3", "3 : 2 : 1", "1 : 3 : 2"], "ans": 0, "exp": "1/3 πr³ : 2/3 πr³ : πr³ = 1 : 2 : 3."},
      {"ch": "Statistics", "q": "16. If the mean of first n natural numbers is 15, then n is:", "opts": ["15", "30", "14", "29"], "ans": 3, "exp": "(n + 1)/2 = 15 => n = 29."},
      {"ch": "Probability", "q": "17. A card is drawn from 52 cards. Probability of getting a red face card is:", "opts": ["3/26", "3/13", "1/26", "1/13"], "ans": 0, "exp": "6 red face cards / 52 = 3/26."},
      {"ch": "Assertion-Reason", "passage": "Assertion (A): The point (0, 4) lies on y-axis.\nReason (R): The x-coordinate of every point on the y-axis is zero.", "q": "18. Choose the correct option:", "opts": ["Both A and R are true, and R is correct explanation of A", "Both A and R are true, but R is NOT correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "ans": 0, "exp": "Since x = 0 in (0, 4), it lies on the y-axis."},
      {"ch": "Case Study: Arithmetic Progression", "passage": "Case Study: A student saves ₹50 in the 1st week of a year and increases weekly savings by ₹17.50 every subsequent week.", "q": "19. What will be the student's savings in the 10th week?", "opts": ["₹207.50", "₹225.00", "₹190.00", "₹215.50"], "ans": 0, "exp": "a₁₀ = 50 + 9(17.50) = ₹207.50."},
      {"ch": "Case Study: Arithmetic Progression", "passage": "Case Study: A student saves ₹50 in the 1st week of a year and increases weekly savings by ₹17.50 every subsequent week.", "q": "20. In which week will the weekly savings become ₹207.50?", "opts": ["9th week", "10th week", "11th week", "12th week"], "ans": 1, "exp": "a₁₀ = ₹207.50, so 10th week."}
    ]
  },
  {
    id: "cbse_10_sci_demo", board: "CBSE", cls: "10", subject: "Science",
    title: "Free Demo: CBSE Class 10 Science (Phy/Chem/Bio)",
    meta: "10 Questions • 12 Mins • Competency & Assertion-Reason",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Chemical Reactions", "q": "1. Electrolysis of water is a decomposition reaction. Mole ratio of H₂ and O₂ liberated is:", "opts": ["1 : 1", "2 : 1", "4 : 1", "1 : 2"], "ans": 1, "exp": "2H₂O → 2H₂ + O₂, so H₂ : O₂ ratio is 2 : 1."},
      {"ch": "Acids, Bases & Salts", "q": "2. Which salt does NOT contain water of crystallisation?", "opts": ["Blue vitriol", "Baking soda", "Washing soda", "Gypsum"], "ans": 1, "exp": "Baking soda is anhydrous NaHCO₃."},
      {"ch": "Metals & Non-metals", "q": "3. Which metal reacts with cold water violently and catches fire?", "opts": ["Calcium", "Magnesium", "Sodium", "Iron"], "ans": 2, "exp": "Sodium reacts vigorously with cold water producing H₂ that ignites."},
      {"ch": "Carbon & its Compounds", "q": "4. How many covalent bonds are present in a molecule of ethane (C₂H₆)?", "opts": ["6", "7", "8", "9"], "ans": 1, "exp": "1 C–C bond + 6 C–H bonds = 7 covalent bonds."},
      {"ch": "Life Processes", "q": "5. Opening and closing of stomatal pore depends on:", "opts": ["Oxygen concentration", "Temperature", "Water in guard cells", "CO₂ in stomata"], "ans": 2, "exp": "Guard cells swell when water enters and shrink when water leaves."},
      {"ch": "Heredity", "q": "6. Cross between tall (TT) and short (tt) pea plant gave all tall progeny because:", "opts": ["Tallness is dominant trait", "Shortness is dominant trait", "Tallness is recessive trait", "Height not governed by T"], "ans": 0, "exp": "By Mendel's Law of Dominance, T is dominant over t."},
      {"ch": "Light: Reflection & Refraction", "q": "7. No matter how far you stand from a mirror, your image appears erect. The mirror is:", "opts": ["Only plane", "Only concave", "Only convex", "Either plane or convex"], "ans": 3, "exp": "Both plane and convex mirrors always form virtual, erect images."},
      {"ch": "Human Eye", "q": "8. Change in focal length of an eye lens is caused by action of:", "opts": ["Pupil", "Retina", "Ciliary muscles", "Iris"], "ans": 2, "exp": "Ciliary muscles adjust the curvature of the eye lens."},
      {"ch": "Electricity", "q": "9. An electric bulb rated 220 V, 100 W operated on 110 V consumes power:", "opts": ["100 W", "75 W", "50 W", "25 W"], "ans": 3, "exp": "R = 220²/100 = 484 Ω; at 110 V, P = 110²/484 = 25 W."},
      {"ch": "Magnetic Effects (Assertion-Reason)", "passage": "Assertion (A): Reversing current direction in a straight wire reverses magnetic field direction.\nReason (R): Direction of magnetic field around a straight conductor is given by Right-Hand Thumb Rule.", "q": "10. Choose the correct option:", "opts": ["Both A and R are true, and R is correct explanation of A", "Both A and R are true, but R is NOT correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "ans": 0, "exp": "Right-Hand Thumb Rule directly explains field reversal."}
    ]
  },
  {
    id: "cbse_10_sci_set1", board: "CBSE", cls: "10", subject: "Science",
    title: "Set 1: CBSE Class 10 Science Board Practice Paper",
    meta: "20 Questions • 25 Mins • Physics + Chem + Bio Blueprint",
    timeMins: 25, isPro: true,
    questions: [
      {"ch": "Chemical Reactions", "q": "1. In MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, the substance reduced is:", "opts": ["HCl", "MnO₂", "MnCl₂", "Cl₂"], "ans": 1, "exp": "MnO₂ loses oxygen to form MnCl₂."},
      {"ch": "Acids, Bases & Salts", "q": "2. A solution turns red litmus blue; its pH is likely to be:", "opts": ["1", "4", "5", "10"], "ans": 3, "exp": "Bases turn red litmus blue and have pH > 7."},
      {"ch": "Metals & Non-metals", "q": "3. Galvanisation protects iron from rusting by coating it with:", "opts": ["Gallium", "Aluminium", "Zinc", "Silver"], "ans": 2, "exp": "Zinc coating prevents rusting."},
      {"ch": "Carbon & its Compounds", "q": "4. Butanone is a four-carbon compound with functional group:", "opts": ["Carboxylic acid", "Aldehyde", "Ketone", "Alcohol"], "ans": 2, "exp": "'-one' denotes ketone (-CO-)."},
      {"ch": "Carbon & its Compounds", "q": "5. While cooking, if bottom of vessel gets blackened outside, it means:", "opts": ["Food not cooked", "Fuel not burning completely", "Fuel is wet", "Fuel burning completely"], "ans": 1, "exp": "Incomplete combustion produces soot."},
      {"ch": "Life Processes", "q": "6. Kidneys in human beings are part of the system for:", "opts": ["Nutrition", "Respiration", "Excretion", "Transportation"], "ans": 2, "exp": "Kidneys filter nitrogenous wastes."},
      {"ch": "Control & Coordination", "q": "7. The gap between two neurons is called a:", "opts": ["Dendrite", "Synapse", "Axon", "Impulse"], "ans": 1, "exp": "Synapse is the junction between two neurons."},
      {"ch": "How do Organisms Reproduce", "q": "8. The anther contains:", "opts": ["Sepals", "Ovules", "Pistil", "Pollen grains"], "ans": 3, "exp": "Anther produces pollen grains."},
      {"ch": "Heredity", "q": "9. In human males, the unpaired shorter sex chromosome is:", "opts": ["Large chromosome", "Small chromosome", "Y-chromosome", "X-chromosome"], "ans": 2, "exp": "Males have XY; Y is shorter than X."},
      {"ch": "Our Environment", "q": "10. Which of the following constitute a food-chain?", "opts": ["Grass, wheat and mango", "Grass, goat and human", "Goat, cow and elephant", "Grass, fish and goat"], "ans": 1, "exp": "Grass → Goat → Human."},
      {"ch": "Light: Reflection & Refraction", "q": "11. Where should an object be placed in front of a convex lens to get a real image of same size?", "opts": ["At F₁", "At 2F₁", "At infinity", "Between O and F₁"], "ans": 1, "exp": "At 2F₁, image is real, inverted, and same size at 2F₂."},
      {"ch": "Light: Reflection & Refraction", "q": "12. Refractive index of diamond is 2.42. Speed of light in diamond is:", "opts": ["2.42 times faster than air", "1/2.42 times speed in vacuum", "Equal to glass", "Zero"], "ans": 1, "exp": "v = c/n = c/2.42."},
      {"ch": "Human Eye", "q": "13. At noon the sun appears white as:", "opts": ["Light is least scattered", "All colours scattered away", "Blue scattered most", "Red scattered most"], "ans": 0, "exp": "Shorter atmospheric path at noon causes minimal scattering."},
      {"ch": "Electricity", "q": "14. Wire of resistance R is cut into 5 equal parts and connected in parallel (R'). Ratio R/R' is:", "opts": ["1/25", "1/5", "5", "25"], "ans": 3, "exp": "R' = (R/5)/5 = R/25 => R/R' = 25."},
      {"ch": "Electricity", "q": "15. Two identical wires first in series then parallel across same V. Ratio of heat produced Hs : Hp:", "opts": ["1 : 2", "2 : 1", "1 : 4", "4 : 1"], "ans": 2, "exp": "Hs/Hp = Rp/Rs = (R/2)/(2R) = 1 : 4."},
      {"ch": "Magnetic Effects", "q": "16. At the time of short circuit, the current in the circuit:", "opts": ["Reduces substantially", "Does not change", "Increases heavily", "Varies continuously"], "ans": 2, "exp": "Near-zero resistance causes heavy current surge."},
      {"ch": "Assertion-Reason: Chemistry", "passage": "Assertion (A): Silver articles become black after some time when exposed to air.\nReason (R): Silver reacts with H₂S gas in air to form silver sulphide.", "q": "17. Choose the correct option:", "opts": ["Both A and R are true, and R is correct explanation of A", "Both A and R are true, but R is NOT correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "ans": 0, "exp": "Ag + H₂S → Ag₂S (black)."},
      {"ch": "Assertion-Reason: Biology", "passage": "Assertion (A): Veins have thin walls compared to arteries.\nReason (R): Blood flows under high pressure in veins.", "q": "18. Choose the correct option:", "opts": ["Both A and R are true, and R is correct explanation of A", "Both A and R are true, but R is NOT correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "ans": 2, "exp": "Blood flows at low pressure in veins, so R is false."},
      {"ch": "Case Study: Spherical Mirrors", "passage": "Case Study: A student uses a concave mirror of focal length 15 cm to obtain an image of a candle flame placed at 30 cm in front of the mirror.", "q": "19. At what distance from the mirror is the screen placed?", "opts": ["15 cm", "30 cm", "45 cm", "60 cm"], "ans": 1, "exp": "u = -30 cm = 2f (centre of curvature), so image forms at 30 cm."},
      {"ch": "Case Study: Spherical Mirrors", "passage": "Case Study: A student uses a concave mirror of focal length 15 cm to obtain an image of a candle flame placed at 30 cm in front of the mirror.", "q": "20. What is the magnification (m) of the image formed?", "opts": ["+1", "-1", "-2", "+0.5"], "ans": 1, "exp": "m = -v/u = -(-30)/(-30) = -1."}
    ]
  },
  {
    id: "cbse_10_comp_demo", board: "CBSE", cls: "10", subject: "Computer",
    title: "Free Demo: CBSE Class 10 Computer / IT (402)",
    meta: "10 Questions • 12 Mins • Networking, HTML & Digital Docs",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Networking & Internet", "q": "1. Which protocol transfers web pages from a web server to a browser?", "opts": ["FTP", "SMTP", "HTTP / HTTPS", "POP3"], "ans": 2, "exp": "HTTP/HTTPS transfers hypertext web pages."},
      {"ch": "HTML Basics", "q": "2. Which HTML tag creates a numbered (ordered) list?", "opts": ["<ul>", "<ol>", "<li>", "<dl>"], "ans": 1, "exp": "<ol> creates an ordered list."},
      {"ch": "HTML Attributes", "q": "3. Which attribute of <img> displays alternative text if image fails to load?", "opts": ["title", "src", "alt", "href"], "ans": 2, "exp": "alt specifies alternative text."},
      {"ch": "Cyber Ethics", "q": "4. Attempting to steal passwords or banking details via fake emails is called:", "opts": ["Plagiarism", "Phishing", "Firewalling", "Encryption"], "ans": 1, "exp": "Phishing uses deceptive messages to steal credentials."},
      {"ch": "Database Concepts", "q": "5. A field in a database table that uniquely identifies each record is:", "opts": ["Foreign Key", "Candidate Key", "Primary Key", "Alternate Key"], "ans": 2, "exp": "Primary Key uniquely identifies each record."},
      {"ch": "Electronic Spreadsheet", "q": "6. Which feature works backward from a target result to find required input?", "opts": ["Subtotal", "Goal Seek", "Consolidate", "Sort"], "ans": 1, "exp": "Goal Seek solves for input given a target output."},
      {"ch": "Networking", "q": "7. Which device amplifies and regenerates weak network signals?", "opts": ["Switch", "Repeater", "Modem", "Bridge"], "ans": 1, "exp": "Repeater regenerates attenuated signals."},
      {"ch": "HTML Links", "q": "8. Correct syntax to create a hyperlink in HTML is:", "opts": ["<a url='x.html'>Link</a>", "<a href='x.html'>Link</a>", "<link src='x.html'>", "<href='x.html'>"], "ans": 1, "exp": "<a href='...'> creates a hyperlink."},
      {"ch": "Digital Documentation", "q": "9. Feature used to send personalized letters to 100 recipients at once:", "opts": ["Track Changes", "Mail Merge", "Macro", "Table of Contents"], "ans": 1, "exp": "Mail Merge merges main document with data source."},
      {"ch": "Web Services", "q": "10. Full form of URL is:", "opts": ["Uniform Resource Locator", "Universal Resource Link", "Uniform Registered Link", "Unified Resource Locator"], "ans": 0, "exp": "Uniform Resource Locator."}
    ]
  },
  {
    id: "icse_10_math_demo", board: "ICSE", cls: "10", subject: "Maths",
    title: "Free Demo: ICSE Class 10 Mathematics (CISCE)",
    meta: "10 Questions • 12 Mins • GST, Banking, Matrices & Algebra",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "GST", "q": "1. An article marked at ₹2,000 is sold intra-state with 18% GST. CGST charged is:", "opts": ["₹360", "₹180", "₹90", "₹200"], "ans": 1, "exp": "Intra-state splits GST into 9% CGST + 9% SGST = ₹180."},
      {"ch": "Banking (RD)", "q": "2. Depositing ₹500/month for 2 years in RD gives ₹13,000 at maturity. Interest earned is:", "opts": ["₹1,000", "₹1,500", "₹2,000", "₹500"], "ans": 0, "exp": "13,000 - (500 × 24) = ₹1,000."},
      {"ch": "Shares & Dividends", "q": "3. Annual dividend on 200 shares of face value ₹50 paying 8% dividend is:", "opts": ["₹400", "₹800", "₹1,600", "₹200"], "ans": 1, "exp": "200 × 50 × 8/100 = ₹800."},
      {"ch": "Linear Inequations", "q": "4. If -3x + 6 ≥ 0 and x ∈ W (Whole numbers), the solution set is:", "opts": ["{0, 1, 2}", "{1, 2}", "{0, 1}", "{-1, 0, 1, 2}"], "ans": 0, "exp": "x ≤ 2 and x ∈ W => {0, 1, 2}."},
      {"ch": "Remainder & Factor Theorem", "q": "5. When x³ - 2x² + ax - 5 is divided by (x - 2), remainder is 3. Find a:", "opts": ["2", "4", "-4", "3"], "ans": 1, "exp": "f(2) = 2a - 5 = 3 => a = 4."},
      {"ch": "Matrices", "q": "6. If matrix A is of order 2 × 3 and B is 3 × 4, then order of AB is:", "opts": ["3 × 3", "2 × 4", "4 × 2", "Not defined"], "ans": 1, "exp": "(2×3)(3×4) gives 2 × 4."},
      {"ch": "Ratio & Proportion", "q": "7. The mean proportional between 4 and 9 is:", "opts": ["6", "6.5", "13", "36"], "ans": 0, "exp": "√(4 × 9) = 6."},
      {"ch": "Reflection", "q": "8. Image of P(-3, 5) under reflection in the y-axis is:", "opts": ["(-3, -5)", "(3, 5)", "(3, -5)", "(5, -3)"], "ans": 1, "exp": "Reflection in y-axis changes (x, y) to (-x, y) => (3, 5)."},
      {"ch": "Trigonometry", "q": "9. Value of (1 - cos² θ) · cosec² θ is:", "opts": ["0", "1", "sin² θ", "tan² θ"], "ans": 1, "exp": "sin² θ · cosec² θ = 1."},
      {"ch": "Probability", "q": "10. A letter is chosen at random from 'MATHEMATICS'. Probability it is a vowel:", "opts": ["4/11", "3/11", "5/11", "7/11"], "ans": 0, "exp": "4 vowels (A, E, A, I) out of 11 letters."}
    ]
  },
  {
    id: "icse_10_sci_demo", board: "ICSE", cls: "10", subject: "Science",
    title: "Free Demo: ICSE Class 10 Science (Phy/Chem/Bio)",
    meta: "10 Questions • 12 Mins • CISCE Analytical MCQs",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Physics: Force", "q": "1. The SI unit of moment of force (torque) is:", "opts": ["N/m", "N·m", "Joule/s", "kg·m/s"], "ans": 1, "exp": "Force × perpendicular distance = N·m."},
      {"ch": "Physics: Refraction", "q": "2. Critical angle for glass-air is ~42°. Total internal reflection occurs in glass when i is:", "opts": ["30°", "42°", "45°", "0°"], "ans": 2, "exp": "Angle of incidence in denser medium must exceed critical angle (45° > 42°)."},
      {"ch": "Physics: Sound", "q": "3. Minimum distance to hear an echo in air (v = 340 m/s) is:", "opts": ["10 m", "17 m", "34 m", "340 m"], "ans": 1, "exp": "d = (340 × 0.1)/2 = 17 m."},
      {"ch": "Physics: Household Circuits", "q": "4. In a three-pin plug, the thickest and longest pin is:", "opts": ["Live pin", "Neutral pin", "Earth pin", "All are equal"], "ans": 2, "exp": "Earth pin is thickest and longest for safety."},
      {"ch": "Chemistry: Periodic Table", "q": "5. Across a period from left to right, electron affinity generally:", "opts": ["Decreases", "Increases", "Remains constant", "Becomes zero"], "ans": 1, "exp": "Decreasing atomic radius increases electron affinity."},
      {"ch": "Chemistry: Chemical Bonding", "q": "6. Which compound contains a coordinate (dative) bond?", "opts": ["NaCl", "CH₄", "NH₄⁺ (Ammonium ion)", "CCl₄"], "ans": 2, "exp": "NH₃ donates lone pair to H⁺ forming NH₄⁺."},
      {"ch": "Chemistry: Metallurgy", "q": "7. The main ore of aluminium is:", "opts": ["Haematite", "Bauxite", "Calamine", "Galena"], "ans": 1, "exp": "Bauxite (Al₂O₃·2H₂O) is main ore of Al."},
      {"ch": "Biology: Cell Division", "q": "8. Crossing over between non-sister chromatids takes place during:", "opts": ["Mitosis Prophase", "Meiosis Prophase I", "Mitosis Metaphase", "Meiosis Anaphase II"], "ans": 1, "exp": "Occurs in pachytene of Meiosis Prophase I."},
      {"ch": "Biology: Transpiration", "q": "9. Apparatus used to measure rate of water uptake by a cut shoot:", "opts": ["Manometer", "Ganong's Potometer", "Barometer", "Auxanometer"], "ans": 1, "exp": "Ganong's potometer measures water uptake."},
      {"ch": "Biology: Circulatory System", "q": "10. Blood vessel carrying oxygenated blood from lungs to left atrium:", "opts": ["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"], "ans": 1, "exp": "Pulmonary vein carries oxygenated blood."}
    ]
  },
  {
    id: "icse_10_comp_demo", board: "ICSE", cls: "10", subject: "Computer",
    title: "Free Demo: ICSE Class 10 Computer (Java OOP)",
    meta: "10 Questions • 12 Mins • Java Output, String & Arrays",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "OOP Concepts", "q": "1. Wrapping up of data and methods together into a single unit is:", "opts": ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], "ans": 2, "exp": "Encapsulation binds data and methods inside a class."},
      {"ch": "Java Operators", "q": "2. Evaluate when x = 5: int y = ++x + x++ + --x;", "opts": ["17", "18", "19", "16"], "ans": 1, "exp": "6 + 6 + 6 = 18."},
      {"ch": "Math Methods", "q": "3. Return value of Math.ceil(-4.7) in Java is:", "opts": ["-5.0", "-4.0", "4.0", "5.0"], "ans": 1, "exp": "Smallest double >= -4.7 is -4.0."},
      {"ch": "String Methods", "q": "4. Output of: \"EXAMEDGE\".substring(2, 6) ?", "opts": ["AMED", "AMEDG", "XAME", "MEDG"], "ans": 0, "exp": "Characters at index 2, 3, 4, 5 => \"AMED\"."},
      {"ch": "String Methods", "q": "5. What does \"COMPUTER\".indexOf('P') return?", "opts": ["4", "3", "2", "-1"], "ans": 1, "exp": "C(0), O(1), M(2), P(3) => 3."},
      {"ch": "Constructors", "q": "6. Which statement is TRUE about a Java constructor?", "opts": ["It has void return type", "Same name as class and no return type", "Must be static", "Called with dot operator"], "ans": 1, "exp": "Same name as class, no return type."},
      {"ch": "Arrays", "q": "7. Bytes occupied by: double arr[] = new double[5]; ?", "opts": ["20 bytes", "40 bytes", "10 bytes", "8 bytes"], "ans": 1, "exp": "5 × 8 bytes = 40 bytes."},
      {"ch": "Wrapper Classes", "q": "8. Method converting String \"125\" into primitive int:", "opts": ["Integer.valueOf()", "Integer.parseInt(\"125\")", "String.toInt(\"125\")", "Int.parse(\"125\")"], "ans": 1, "exp": "Integer.parseInt() returns primitive int."},
      {"ch": "Control Structures", "q": "9. In switch-case, what happens if 'break' is omitted?", "opts": ["Syntax error", "Fall-through to subsequent cases", "Loop terminates", "Program exits"], "ans": 1, "exp": "Execution falls through into next cases."},
      {"ch": "Character Methods", "q": "10. What does Character.isLetterOrDigit('#') return?", "opts": ["true", "false", "1", "0"], "ans": 1, "exp": "'#' is a symbol, so returns false."}
    ]
  },
  {
    id: "icse_10_comp_set1", board: "ICSE", cls: "10", subject: "Computer",
    title: "Set 1: ICSE Class 10 Java Section-A Full Practice",
    meta: "20 Questions • 25 Mins • CISCE Specimen Pattern",
    timeMins: 25, isPro: true,
    questions: [
      {"ch": "OOP Principles", "q": "1. Function overloading in Java implements which OOP principle?", "opts": ["Inheritance", "Polymorphism", "Data Hiding", "Modularity"], "ans": 1, "exp": "Compile-time polymorphism."},
      {"ch": "Data Types", "q": "2. Which is a non-primitive (reference) data type in Java?", "opts": ["char", "boolean", "String", "float"], "ans": 2, "exp": "String is a class reference type."},
      {"ch": "Operators", "q": "3. Output of: System.out.print(10 + 20 + \"Java\" + 10 + 20); ?", "opts": ["30Java30", "30Java1020", "1020Java1020", "30Java20"], "ans": 1, "exp": "30 + \"Java\" -> \"30Java\" + \"10\" + \"20\"."},
      {"ch": "Ternary Operator", "q": "4. Rewrite using ternary: if(a > b) max = a; else max = b;", "opts": ["max = (a > b) ? a : b;", "max = (a > b) : a ? b;", "(a > b) ? max = a : b;", "max = a > b ? b : a;"], "ans": 0, "exp": "var = cond ? trueVal : falseVal;"},
      {"ch": "Math Methods", "q": "5. Output of Math.rint(6.5) + Math.rint(7.5) in Java:", "opts": ["14.0", "15.0", "13.0", "14"], "ans": 0, "exp": "6.0 + 8.0 = 14.0 (rounds .5 to even)."},
      {"ch": "Math Methods", "q": "6. Output of Math.pow(2, Math.sqrt(9)) is:", "opts": ["6.0", "8.0", "9.0", "8"], "ans": 1, "exp": "Math.pow(2, 3.0) = 8.0."},
      {"ch": "Loops", "q": "7. How many times will loop execute? for(int i = 10; i >= 1; i -= 3)", "opts": ["3", "4", "5", "Infinite"], "ans": 1, "exp": "i = 10, 7, 4, 1 (4 times)."},
      {"ch": "Loops", "q": "8. Which loop is an exit-controlled loop in Java?", "opts": ["for", "while", "do-while", "for-each"], "ans": 2, "exp": "do-while checks condition at exit."},
      {"ch": "String Methods", "q": "9. What does \"SCIENCE\".compareTo(\"SCHOOL\") return?", "opts": ["Positive integer", "Negative integer", "0", "true"], "ans": 0, "exp": "'I'(73) - 'H'(72) = +1."},
      {"ch": "String Methods", "q": "10. Output of \"  Board 2027  \".trim().length() is:", "opts": ["14", "10", "9", "11"], "ans": 1, "exp": "\"Board 2027\" has 10 characters."},
      {"ch": "Arrays", "q": "11. Binary search on sorted array of 16 elements takes max comparisons:", "opts": ["16", "8", "4 or 5", "1"], "ans": 2, "exp": "log₂(16) + 1 = 5 comparisons max."},
      {"ch": "Arrays", "q": "12. Output: int a[] = {2, 4, 6, 8}; System.out.print(a[1] + a[3]);", "opts": ["8", "10", "12", "14"], "ans": 2, "exp": "a[1]=4, a[3]=8 => 12."},
      {"ch": "Methods", "q": "13. A method modifying the original object passed to it uses:", "opts": ["Call by value", "Call by reference", "Recursion", "Default constructor"], "ans": 1, "exp": "Objects/arrays pass references."},
      {"ch": "Access Specifiers", "q": "14. Access specifier restricting visibility strictly within same class:", "opts": ["public", "protected", "private", "default"], "ans": 2, "exp": "private is accessible only within declaring class."},
      {"ch": "Keywords", "q": "15. Keyword referring to the current invoking object in Java:", "opts": ["super", "this", "self", "new"], "ans": 1, "exp": "'this' refers to current instance."},
      {"ch": "Packages", "q": "16. Package imported by default in every Java program:", "opts": ["java.util", "java.io", "java.lang", "java.math"], "ans": 2, "exp": "java.lang is auto-imported."},
      {"ch": "Errors", "q": "17. Dividing an integer by zero (10 / 0) in Java causes:", "opts": ["Syntax error", "ArithmeticException (Runtime)", "Logical error", "Infinity"], "ans": 1, "exp": "Throws ArithmeticException at runtime."},
      {"ch": "Character Class", "q": "18. Output of Character.toLowerCase('G') + 2 is:", "opts": ["'i'", "105", "'I'", "73"], "ans": 1, "exp": "103 + 2 = 105."},
      {"ch": "String Methods", "q": "19. What does \"MALAYALAM\".lastIndexOf('A') return?", "opts": ["1", "3", "5", "7"], "ans": 3, "exp": "Last 'A' is at index 7."},
      {"ch": "Constructors", "q": "20. If a class has no explicit constructor, Java compiler provides:", "opts": ["Parameterized constructor", "Copy constructor", "Default no-arg constructor", "Private constructor"], "ans": 2, "exp": "Default no-argument constructor."}
    ]
  },
  {
    id: "cbse_12_math_demo", board: "CBSE", cls: "12", subject: "Maths",
    title: "Free Demo: CBSE Class 12 Mathematics (Board Pattern)",
    meta: "10 Questions • 12 Mins • Calculus, Matrices & Vectors",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Relations & Functions", "q": "1. Relation R on {1, 2, 3} given by R = {(1,1), (2,2), (3,3), (1,2)} is:", "opts": ["Reflexive and symmetric", "Reflexive and transitive", "Symmetric and transitive", "Equivalence"], "ans": 1, "exp": "Reflexive and transitive, not symmetric since (2,1) ∉ R."},
      {"ch": "Inverse Trigonometry", "q": "2. Principal value of cos⁻¹(-1/2) is:", "opts": ["π/3", "2π/3", "-π/3", "5π/6"], "ans": 1, "exp": "π - π/3 = 2π/3."},
      {"ch": "Matrices & Determinants", "q": "3. If A is a 3×3 matrix with |A| = 4, then |3A| equals:", "opts": ["12", "36", "108", "64"], "ans": 2, "exp": "3³ × 4 = 108."},
      {"ch": "Continuity & Differentiability", "q": "4. If y = log(tan x), then dy/dx is:", "opts": ["sec x cosec x", "2 cosec 2x", "sec² x", "Both A and B"], "ans": 3, "exp": "sec²x / tan x = sec x cosec x = 2 cosec 2x."},
      {"ch": "Applications of Derivatives", "q": "5. Function f(x) = x³ - 3x² + 3x - 100 is:", "opts": ["Increasing on R", "Decreasing on R", "Neither", "Constant"], "ans": 0, "exp": "f'(x) = 3(x - 1)² ≥ 0 for all x ∈ R."},
      {"ch": "Integrals", "q": "6. Value of ∫₋₁¹ x³ cos⁴ x dx is:", "opts": ["1", "2", "0", "1/4"], "ans": 2, "exp": "Odd integrand over [-1, 1] gives 0."},
      {"ch": "Differential Equations", "q": "7. Integrating factor of x dy/dx - y = 2x² is:", "opts": ["e⁻ˣ", "1/x", "x", "-1/x"], "ans": 1, "exp": "e^(∫ -1/x dx) = 1/x."},
      {"ch": "Vector Algebra", "q": "8. Projection of a = 2î + 3ĵ + 2k̂ on b = î + 2ĵ + k̂ is:", "opts": ["10/√6", "10/√17", "5/√6", "10/6"], "ans": 0, "exp": "(2+6+2)/√6 = 10/√6."},
      {"ch": "3D Geometry", "q": "9. Direction cosines of the z-axis are:", "opts": ["(1, 0, 0)", "(0, 1, 0)", "(0, 0, 1)", "(1, 1, 1)"], "ans": 2, "exp": "(cos 90°, cos 90°, cos 0°) = (0, 0, 1)."},
      {"ch": "Probability", "q": "10. If P(A) = 3/5 and P(B) = 1/5 for independent events, P(A ∩ B) is:", "opts": ["4/5", "3/25", "2/5", "1/3"], "ans": 1, "exp": "3/5 × 1/5 = 3/25."}
    ]
  },
  {
    id: "cbse_12_phy_demo", board: "CBSE", cls: "12", subject: "Physics",
    title: "Free Demo: CBSE Class 12 Physics (Board Pattern)",
    meta: "10 Questions • 12 Mins • Electrostatics, Optics & Modern Physics",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Electrostatics", "q": "1. Electric field inside a uniformly charged thin spherical shell is:", "opts": ["Maximum at centre", "Zero", "Inversely proportional to r", "Constant non-zero"], "ans": 1, "exp": "Enclosed charge q_in = 0, so E = 0."},
      {"ch": "Current Electricity", "q": "2. Kirchhoff's junction rule is based on conservation of:", "opts": ["Energy", "Charge", "Momentum", "Mass"], "ans": 1, "exp": "Conservation of electric charge."},
      {"ch": "Moving Charges & Magnetism", "q": "3. Charged particle entering a uniform magnetic field perpendicularly follows:", "opts": ["Straight line", "Parabolic path", "Circular path", "Helical path"], "ans": 2, "exp": "Magnetic force acts perpendicular to velocity."},
      {"ch": "Alternating Current", "q": "4. At resonance in a series LCR circuit, impedance Z equals:", "opts": ["XL", "XC", "R", "√(R² + XL²)"], "ans": 2, "exp": "XL = XC => Z = R."},
      {"ch": "EM Waves", "q": "5. Which EM wave is used in RADAR systems?", "opts": ["Infrared", "Microwaves", "UV rays", "X-rays"], "ans": 1, "exp": "Microwaves are used in radar navigation."},
      {"ch": "Ray Optics", "q": "6. Biconvex lens of focal length f cut into two halves perpendicular to axis. New focal length:", "opts": ["f/2", "f", "2f", "Zero"], "ans": 2, "exp": "Focal length doubles to 2f."},
      {"ch": "Wave Optics", "q": "7. In YDSE, if slit distance d is halved and screen distance D is doubled, fringe width:", "opts": ["Same", "2 times", "4 times", "Half"], "ans": 2, "exp": "β' = λ(2D)/(d/2) = 4β."},
      {"ch": "Dual Nature", "q": "8. If KE of free electron is doubled, de-Broglie wavelength changes by factor:", "opts": ["2", "1/2", "1/√2", "√2"], "ans": 2, "exp": "λ ∝ 1/√K => λ/√2."},
      {"ch": "Atoms & Nuclei", "q": "9. Radius of first Bohr orbit is r₀. Radius of third Bohr orbit is:", "opts": ["3r₀", "9r₀", "r₀/9", "6r₀"], "ans": 1, "exp": "r₃ = 3²r₀ = 9r₀."},
      {"ch": "Semiconductors", "q": "10. At 0 K, an intrinsic semiconductor behaves as:", "opts": ["Superconductor", "Good conductor", "Perfect insulator", "n-type"], "ans": 2, "exp": "No free charge carriers at 0 K."}
    ]
  },
  {
    id: "cbse_12_comp_demo", board: "CBSE", cls: "12", subject: "Computer",
    title: "Free Demo: CBSE Class 12 Computer Science (083)",
    meta: "10 Questions • 12 Mins • Python, File Handling & SQL",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Python Revision", "q": "1. Output of: L = [10, 20, 30, 40, 50]; print(L[-3:-1]) ?", "opts": ["[30, 40]", "[20, 30, 40]", "[30, 40, 50]", "[40, 30]"], "ans": 0, "exp": "Index -3 (30) to -2 (40) => [30, 40]."},
      {"ch": "Python Functions", "q": "2. Which variable scope has highest priority in Python (LEGB)?", "opts": ["Global", "Built-in", "Local", "Enclosing"], "ans": 2, "exp": "Local > Enclosing > Global > Built-in."},
      {"ch": "Text File Handling", "q": "3. Method reading all lines of a text file as a list of strings:", "opts": ["read()", "readline()", "readlines()", "readall()"], "ans": 2, "exp": "readlines() returns a list of lines."},
      {"ch": "Binary Files", "q": "4. Module used for serializing objects into binary files in Python:", "opts": ["csv", "pickle", "struct", "json"], "ans": 1, "exp": "pickle.dump() and pickle.load()."},
      {"ch": "Data Structures (Stack)", "q": "5. Removing an element from an empty stack causes:", "opts": ["Overflow", "Underflow", "SyntaxError", "Deadlock"], "ans": 1, "exp": "Stack Underflow."},
      {"ch": "Computer Networks", "q": "6. Switching technique establishing a dedicated physical path:", "opts": ["Packet switching", "Circuit switching", "Message switching", "Cell switching"], "ans": 1, "exp": "Circuit switching reserves a dedicated path."},
      {"ch": "SQL Commands", "q": "7. SQL wildcard representing zero or more characters with LIKE:", "opts": ["_ (underscore)", "% (percent)", "* (asterisk)", "?"], "ans": 1, "exp": "'%' matches zero or more characters."},
      {"ch": "SQL Joins", "q": "8. Cartesian product of Table A (4 rows, 3 cols) and Table B (5 rows, 2 cols):", "opts": ["9 rows, 5 cols", "20 rows, 6 cols", "20 rows, 5 cols", "9 rows, 6 cols"], "ans": 2, "exp": "Rows: 4×5=20, Cols: 3+2=5."},
      {"ch": "Python-SQL Connectivity", "q": "9. Cursor method retrieving one record at a time:", "opts": ["fetch()", "fetchone()", "fetchrow()", "getone()"], "ans": 1, "exp": "cursor.fetchone()."},
      {"ch": "Python Dictionaries", "q": "10. Method removing a key-value pair and returning its value:", "opts": ["delete()", "remove()", "pop()", "clear()"], "ans": 2, "exp": "dict.pop(key)."}
    ]
  },
  {
    id: "isc_12_math_demo", board: "ISC", cls: "12", subject: "Maths",
    title: "Free Demo: ISC Class 12 Mathematics (CISCE)",
    meta: "10 Questions • 12 Mins • Section-A Calculus & Algebra",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Relations & Functions", "q": "1. Function f : R → R defined by f(x) = 3x + 5 is:", "opts": ["One-one not onto", "Onto not one-one", "Bijective (one-one & onto)", "Neither"], "ans": 2, "exp": "Bijective linear map on R."},
      {"ch": "Inverse Trigonometry", "q": "2. Value of tan⁻¹(√3) - cot⁻¹(-√3) is:", "opts": ["π", "-π/2", "0", "2√3"], "ans": 1, "exp": "π/3 - 5π/6 = -π/2."},
      {"ch": "Determinants", "q": "3. If (2, -3), (k, -1) and (0, 4) are collinear, value of k is:", "opts": ["10/7", "7/10", "14/5", "-10/7"], "ans": 0, "exp": "7k - 10 = 0 => k = 10/7."},
      {"ch": "Differentiation", "q": "4. Derivative of xˣ with respect to x is:", "opts": ["x · xˣ⁻¹", "xˣ log x", "xˣ (1 + log x)", "xˣ / log x"], "ans": 2, "exp": "xˣ(1 + log x)."},
      {"ch": "Indefinite Integrals", "q": "5. Evaluate: ∫ dx / (x² + 16)", "opts": ["tan⁻¹(x/4) + C", "(1/4) tan⁻¹(x/4) + C", "(1/16) tan⁻¹(x/4) + C", "log(x² + 16) + C"], "ans": 1, "exp": "(1/4) tan⁻¹(x/4) + C."},
      {"ch": "Definite Integrals", "q": "6. Value of ∫₀^(π/2) log(tan x) dx is:", "opts": ["π/2", "1", "0", "-π/2"], "ans": 2, "exp": "Using King's property, 2I = 0 => I = 0."},
      {"ch": "Differential Equations", "q": "7. General solution of dy/dx = e^(x - y) is:", "opts": ["eʸ = eˣ + C", "e⁻ʸ = eˣ + C", "eˣ⁺ʸ = C", "y = eˣ + C"], "ans": 0, "exp": "eʸ = eˣ + C."},
      {"ch": "Probability", "q": "8. A and B throw a die alternately till one gets 6. If A starts, probability A wins:", "opts": ["5/11", "6/11", "1/2", "7/11"], "ans": 1, "exp": "(1/6)/(11/36) = 6/11."},
      {"ch": "Vectors", "q": "9. If |a × b| = |a · b|, angle between a and b is:", "opts": ["0°", "30°", "45°", "90°"], "ans": 2, "exp": "tan θ = 1 => θ = 45°."},
      {"ch": "Linear Regression", "q": "10. If bᵧₓ = -0.8 and bₓᵧ = -0.2, correlation coefficient r is:", "opts": ["+0.4", "-0.4", "-0.16", "+0.16"], "ans": 1, "exp": "-√(0.16) = -0.4."}
    ]
  },
  {
    id: "isc_12_phy_demo", board: "ISC", cls: "12", subject: "Physics",
    title: "Free Demo: ISC Class 12 Physics (CISCE)",
    meta: "10 Questions • 12 Mins • CISCE Conceptual & Numerical MCQs",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Electrostatics", "q": "1. Capacitors 3 μF and 6 μF in series across 12 V. Voltage across 3 μF is:", "opts": ["4 V", "6 V", "8 V", "12 V"], "ans": 2, "exp": "Q = 24 μC => V₁ = 24/3 = 8 V."},
      {"ch": "Current Electricity", "q": "2. Potentiometer measures EMF accurately because at null point:", "opts": ["Low resistance", "Draws no current from cell", "Long wire", "Uses galvanometer"], "ans": 1, "exp": "Zero current drawn at null point."},
      {"ch": "Magnetism", "q": "3. Magnetic susceptibility (χ) is negative and small for:", "opts": ["Paramagnetic", "Ferromagnetic", "Diamagnetic", "Superconductors"], "ans": 2, "exp": "Diamagnetic substances have small negative χ."},
      {"ch": "Electromagnetic Induction", "q": "4. L = 5 mH; current changes from 2 A to 4 A in 0.1 s. Induced EMF:", "opts": ["0.1 V", "0.5 V", "1.0 V", "0.01 V"], "ans": 0, "exp": "e = 5×10⁻³ × 20 = 0.1 V."},
      {"ch": "Ray Optics", "q": "5. Power of lens is -2.5 D. Focal length and nature:", "opts": ["+40 cm, convex", "-40 cm, concave", "-25 cm, concave", "+25 cm, convex"], "ans": 1, "exp": "f = 100/(-2.5) = -40 cm (concave)."},
      {"ch": "Wave Optics", "q": "6. Brewster's angle for medium of refractive index √3 is:", "opts": ["30°", "45°", "60°", "90°"], "ans": 2, "exp": "tan i_p = √3 => 60°."},
      {"ch": "Dual Nature", "q": "7. Stopping potential in photoelectric effect depends on:", "opts": ["Intensity of light", "Frequency of incident light", "Emitter area", "Distance"], "ans": 1, "exp": "Depends on frequency and work function."},
      {"ch": "Atoms", "q": "8. Spectral series of hydrogen in visible region:", "opts": ["Lyman", "Balmer", "Paschen", "Brackett"], "ans": 1, "exp": "Balmer series lies in visible spectrum."},
      {"ch": "Nuclei", "q": "9. Nuclear forces inside a nucleus are:", "opts": ["Purely electrostatic", "Short-range and charge-independent", "Long-range", "Gravitational"], "ans": 1, "exp": "Short-range and charge-independent."},
      {"ch": "Semiconductors", "q": "10. Device operating in reverse breakdown as voltage regulator:", "opts": ["LED", "Photodiode", "Zener diode", "Solar cell"], "ans": 2, "exp": "Zener diode regulates voltage."}
    ]
  },
  {
    id: "isc_12_comp_demo", board: "ISC", cls: "12", subject: "Computer",
    title: "Free Demo: ISC Class 12 Computer Science (Java)",
    meta: "10 Questions • 12 Mins • Boolean Algebra, Recursion & DSA",
    timeMins: 12, isPro: false,
    questions: [
      {"ch": "Boolean Algebra", "q": "1. By De Morgan's Law, complement of (A + B)' is:", "opts": ["A' + B'", "A' · B'", "A · B", "A + B"], "ans": 1, "exp": "(A + B)' = A' · B'."},
      {"ch": "Boolean Laws", "q": "2. Simplify Boolean expression: A + A'B", "opts": ["A + B", "AB", "A' + B", "1"], "ans": 0, "exp": "A + A'B = A + B."},
      {"ch": "Logic Gates", "q": "3. Which two gates are Universal Gates?", "opts": ["AND and OR", "NAND and NOR", "XOR and XNOR", "NOT and AND"], "ans": 1, "exp": "NAND and NOR are universal gates."},
      {"ch": "Recursion", "q": "4. Output of fun(4): int fun(int n){ if(n<=1) return 1; return n*fun(n-2); }", "opts": ["24", "8", "12", "4"], "ans": 1, "exp": "4 * 2 * 1 = 8."},
      {"ch": "Inheritance", "q": "5. Keyword in Java used by a subclass to inherit a superclass:", "opts": ["implements", "inherits", "extends", "super"], "ans": 2, "exp": "extends keyword."},
      {"ch": "Data Structures", "q": "6. Postfix of infix expression A + B * C is:", "opts": ["ABC*+", "AB+C*", "+A*BC", "ABC+*"], "ans": 0, "exp": "ABC*+."},
      {"ch": "Queues", "q": "7. In circular queue of size N, condition for queue full:", "opts": ["rear == N - 1", "(rear + 1) % N == front", "front == rear", "front == -1"], "ans": 1, "exp": "(rear + 1) % N == front."},
      {"ch": "Binary Trees", "q": "8. Tree traversal where Root is visited BETWEEN left and right subtrees:", "opts": ["Pre-order", "In-order", "Post-order", "Level-order"], "ans": 1, "exp": "In-order: Left -> Root -> Right."},
      {"ch": "Complexity", "q": "9. Worst-case time complexity of Bubble Sort for n elements:", "opts": ["O(n)", "O(n log n)", "O(n²)", "O(1)"], "ans": 2, "exp": "O(n²)."},
      {"ch": "Java Interfaces", "q": "10. Methods inside a standard Java interface are implicitly:", "opts": ["private and static", "public and abstract", "protected and final", "final and static"], "ans": 1, "exp": "public and abstract."}
    ]
  }
];
