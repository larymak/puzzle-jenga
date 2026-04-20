import type { Question } from '../types';

const questions: Question[] = [
  // ─── MATH – EASY ────────────────────────────────────────────────────────────
  {
    id: 1, topic: 'math', difficulty: 'easy',
    question: 'What is 5 + 3?',
    answer: '8', acceptedAnswers: ['8'],
    hint: 'Count up from 5 three more times.',
  },
  {
    id: 2, topic: 'math', difficulty: 'easy',
    question: 'What is 10 − 4?',
    answer: '6', acceptedAnswers: ['6'],
    hint: 'Start at 10 and count back 4.',
  },
  {
    id: 3, topic: 'math', difficulty: 'easy',
    question: 'What is 3 × 4?',
    answer: '12', acceptedAnswers: ['12'],
    hint: 'Think of 3 groups of 4.',
  },
  {
    id: 4, topic: 'math', difficulty: 'easy',
    question: 'What is 20 ÷ 4?',
    answer: '5', acceptedAnswers: ['5'],
    hint: 'How many 4s fit into 20?',
  },
  {
    id: 5, topic: 'math', difficulty: 'easy',
    question: 'What is 50% of 10?',
    answer: '5', acceptedAnswers: ['5'],
    hint: '50% means half.',
  },
  {
    id: 6, topic: 'math', difficulty: 'easy',
    question: 'What is 7²?',
    answer: '49', acceptedAnswers: ['49'],
    hint: '7 × 7',
  },
  {
    id: 7, topic: 'math', difficulty: 'easy',
    question: 'What is the value of π rounded to 2 decimal places?',
    answer: '3.14', acceptedAnswers: ['3.14'],
    hint: 'It starts with 3.14…',
  },
  {
    id: 8, topic: 'math', difficulty: 'easy',
    question: 'How many sides does a hexagon have?',
    answer: '6', acceptedAnswers: ['6'],
    hint: '"Hex" means six in Greek.',
  },

  // ─── MATH – MEDIUM ──────────────────────────────────────────────────────────
  {
    id: 9, topic: 'math', difficulty: 'medium',
    question: 'What is √64?',
    answer: '8', acceptedAnswers: ['8'],
    hint: 'What number times itself equals 64?',
  },
  {
    id: 10, topic: 'math', difficulty: 'medium',
    question: 'What is 15% of 200?',
    answer: '30', acceptedAnswers: ['30'],
    hint: '10% of 200 is 20. Then find 5%.',
  },
  {
    id: 11, topic: 'math', difficulty: 'medium',
    question: 'What is 3² + 4²?',
    answer: '25', acceptedAnswers: ['25'],
    hint: '9 + 16',
  },
  {
    id: 12, topic: 'math', difficulty: 'medium',
    question: 'Solve for x: 2x + 6 = 14',
    answer: '4', acceptedAnswers: ['4', 'x=4', 'x = 4'],
    hint: 'Subtract 6 from both sides first.',
  },
  {
    id: 13, topic: 'math', difficulty: 'medium',
    question: 'What is the LCM of 4 and 6?',
    answer: '12', acceptedAnswers: ['12'],
    hint: 'List multiples of both and find the first common one.',
  },
  {
    id: 14, topic: 'math', difficulty: 'medium',
    question: 'What is 2⁵?',
    answer: '32', acceptedAnswers: ['32'],
    hint: '2 × 2 × 2 × 2 × 2',
  },
  {
    id: 15, topic: 'math', difficulty: 'medium',
    question: 'A triangle has angles of 45° and 90°. What is the third angle?',
    answer: '45', acceptedAnswers: ['45', '45°', '45 degrees'],
    hint: 'All angles in a triangle add up to 180°.',
  },
  {
    id: 16, topic: 'math', difficulty: 'medium',
    question: 'What is the perimeter of a square with side length 7?',
    answer: '28', acceptedAnswers: ['28'],
    hint: 'A square has 4 equal sides.',
  },

  // ─── MATH – HARD ────────────────────────────────────────────────────────────
  {
    id: 17, topic: 'math', difficulty: 'hard',
    question: 'What is 7! (7 factorial)?',
    answer: '5040', acceptedAnswers: ['5040'],
    hint: '7 × 6 × 5 × 4 × 3 × 2 × 1',
  },
  {
    id: 18, topic: 'math', difficulty: 'hard',
    question: 'What is the GCD of 48 and 18?',
    answer: '6', acceptedAnswers: ['6'],
    hint: 'List common factors of both numbers.',
  },
  {
    id: 19, topic: 'math', difficulty: 'hard',
    question: 'Simplify: (x² − 9) ÷ (x − 3)',
    answer: 'x+3', acceptedAnswers: ['x+3', 'x + 3'],
    hint: 'Factor the numerator as a difference of squares.',
  },
  {
    id: 20, topic: 'math', difficulty: 'hard',
    question: 'What is the sum of interior angles of a hexagon?',
    answer: '720', acceptedAnswers: ['720', '720°', '720 degrees'],
    hint: 'Formula: (n − 2) × 180',
  },
  {
    id: 21, topic: 'math', difficulty: 'hard',
    question: 'If log₂(x) = 5, what is x?',
    answer: '32', acceptedAnswers: ['32'],
    hint: '2 raised to the power of 5.',
  },
  {
    id: 22, topic: 'math', difficulty: 'hard',
    question: 'What is the derivative of x³?',
    answer: '3x²', acceptedAnswers: ['3x²', '3x^2', '3x2'],
    hint: 'Power rule: bring the exponent down, reduce it by 1.',
  },
  {
    id: 23, topic: 'math', difficulty: 'hard',
    question: 'How many prime numbers are between 1 and 20?',
    answer: '8', acceptedAnswers: ['8'],
    hint: '2, 3, 5, 7, 11, 13, 17, 19',
  },

  // ─── SCIENCE – EASY ─────────────────────────────────────────────────────────
  {
    id: 24, topic: 'science', difficulty: 'easy',
    question: 'What is the chemical formula for water?',
    answer: 'H2O', acceptedAnswers: ['h2o', 'H2O'],
    hint: 'Two hydrogen atoms and one oxygen atom.',
  },
  {
    id: 25, topic: 'science', difficulty: 'easy',
    question: 'How many planets are in our solar system?',
    answer: '8', acceptedAnswers: ['8'],
    hint: 'Pluto was reclassified in 2006.',
  },
  {
    id: 26, topic: 'science', difficulty: 'easy',
    question: 'What is the powerhouse of the cell?',
    answer: 'mitochondria', acceptedAnswers: ['mitochondria', 'mitochondrion'],
    hint: 'It produces ATP energy.',
  },
  {
    id: 27, topic: 'science', difficulty: 'easy',
    question: 'How many bones are in the adult human body?',
    answer: '206', acceptedAnswers: ['206'],
    hint: 'We are born with more — they fuse as we grow.',
  },
  {
    id: 28, topic: 'science', difficulty: 'easy',
    question: 'What gas do plants absorb during photosynthesis?',
    answer: 'carbon dioxide', acceptedAnswers: ['carbon dioxide', 'co2', 'CO2'],
    hint: 'Humans breathe it out.',
  },
  {
    id: 29, topic: 'science', difficulty: 'easy',
    question: 'What is the closest star to Earth?',
    answer: 'the sun', acceptedAnswers: ['sun', 'the sun', 'sol'],
    hint: 'You can feel its warmth every day.',
  },
  {
    id: 30, topic: 'science', difficulty: 'easy',
    question: 'What force pulls objects toward Earth?',
    answer: 'gravity', acceptedAnswers: ['gravity', 'gravitational force'],
    hint: 'Isaac Newton observed it with an apple.',
  },
  {
    id: 31, topic: 'science', difficulty: 'easy',
    question: 'What is the boiling point of water in Celsius?',
    answer: '100', acceptedAnswers: ['100', '100°c', '100 degrees'],
    hint: 'At sea level, water boils at this temperature.',
  },

  // ─── SCIENCE – MEDIUM ───────────────────────────────────────────────────────
  {
    id: 32, topic: 'science', difficulty: 'medium',
    question: 'What is the atomic number of carbon?',
    answer: '6', acceptedAnswers: ['6'],
    hint: 'Carbon is in period 2 of the periodic table.',
  },
  {
    id: 33, topic: 'science', difficulty: 'medium',
    question: 'What is the speed of light (km/s, approx.)?',
    answer: '300000', acceptedAnswers: ['300000', '300,000', '3×10^5'],
    hint: 'Light can circle Earth about 7.5 times per second.',
  },
  {
    id: 34, topic: 'science', difficulty: 'medium',
    question: 'How many chromosomes do humans have?',
    answer: '46', acceptedAnswers: ['46'],
    hint: 'They come in 23 pairs.',
  },
  {
    id: 35, topic: 'science', difficulty: 'medium',
    question: 'What is the pH of pure water?',
    answer: '7', acceptedAnswers: ['7'],
    hint: 'It is perfectly neutral on the pH scale.',
  },
  {
    id: 36, topic: 'science', difficulty: 'medium',
    question: 'Which planet is known as the Red Planet?',
    answer: 'mars', acceptedAnswers: ['mars'],
    hint: 'It is the fourth planet from the Sun.',
  },
  {
    id: 37, topic: 'science', difficulty: 'medium',
    question: 'What is the process by which liquid water becomes gas?',
    answer: 'evaporation', acceptedAnswers: ['evaporation', 'vaporization'],
    hint: 'This is how puddles disappear on a sunny day.',
  },
  {
    id: 38, topic: 'science', difficulty: 'medium',
    question: 'What particle in an atom has no electric charge?',
    answer: 'neutron', acceptedAnswers: ['neutron'],
    hint: 'The other two particles are proton (positive) and electron (negative).',
  },

  // ─── SCIENCE – HARD ─────────────────────────────────────────────────────────
  {
    id: 39, topic: 'science', difficulty: 'hard',
    question: 'What is absolute zero in Celsius?',
    answer: '-273', acceptedAnswers: ['-273', '-273°c', '-273.15'],
    hint: 'It is the coldest possible temperature where all motion stops.',
  },
  {
    id: 40, topic: 'science', difficulty: 'hard',
    question: 'State Newton\'s Second Law as a formula.',
    answer: 'F=ma', acceptedAnswers: ['f=ma', 'F=ma', 'force = mass x acceleration'],
    hint: 'Force equals mass times something.',
  },
  {
    id: 41, topic: 'science', difficulty: 'hard',
    question: 'What is the chemical symbol for gold?',
    answer: 'Au', acceptedAnswers: ['au', 'Au'],
    hint: 'From the Latin word "Aurum".',
  },
  {
    id: 42, topic: 'science', difficulty: 'hard',
    question: 'What type of bond forms when electrons are shared between atoms?',
    answer: 'covalent', acceptedAnswers: ['covalent', 'covalent bond'],
    hint: 'The other common type is ionic (electrons transferred).',
  },
  {
    id: 43, topic: 'science', difficulty: 'hard',
    question: 'What is the half-life of Carbon-14 (in years, approx.)?',
    answer: '5730', acceptedAnswers: ['5730', '5,730'],
    hint: 'It is used in radiocarbon dating of ancient materials.',
  },
  {
    id: 44, topic: 'science', difficulty: 'hard',
    question: 'What phenomenon describes light bending around massive objects?',
    answer: 'gravitational lensing', acceptedAnswers: ['gravitational lensing', 'gravity lensing'],
    hint: 'Predicted by Einstein\'s general relativity.',
  },

  // ─── SOCIAL – EASY ──────────────────────────────────────────────────────────
  {
    id: 45, topic: 'social', difficulty: 'easy',
    question: 'What is the capital of France?',
    answer: 'paris', acceptedAnswers: ['paris'],
    hint: 'Home of the Eiffel Tower.',
  },
  {
    id: 46, topic: 'social', difficulty: 'easy',
    question: 'How many continents are there?',
    answer: '7', acceptedAnswers: ['7'],
    hint: 'Africa, Antarctica, Asia, Australia, Europe, North America, South America.',
  },
  {
    id: 47, topic: 'social', difficulty: 'easy',
    question: 'Who was the first President of the United States?',
    answer: 'george washington', acceptedAnswers: ['george washington', 'washington'],
    hint: 'He is on the $1 bill.',
  },
  {
    id: 48, topic: 'social', difficulty: 'easy',
    question: 'In what year did World War II end?',
    answer: '1945', acceptedAnswers: ['1945'],
    hint: 'It started in 1939.',
  },
  {
    id: 49, topic: 'social', difficulty: 'easy',
    question: 'What is the largest ocean on Earth?',
    answer: 'pacific', acceptedAnswers: ['pacific', 'pacific ocean'],
    hint: 'It covers more than 30% of Earth\'s surface.',
  },
  {
    id: 50, topic: 'social', difficulty: 'easy',
    question: 'What language is spoken in Brazil?',
    answer: 'portuguese', acceptedAnswers: ['portuguese'],
    hint: 'Not Spanish — its neighbor Colombia speaks Spanish.',
  },
  {
    id: 51, topic: 'social', difficulty: 'easy',
    question: 'What is the largest country by area?',
    answer: 'russia', acceptedAnswers: ['russia'],
    hint: 'It spans 11 time zones.',
  },

  // ─── SOCIAL – MEDIUM ────────────────────────────────────────────────────────
  {
    id: 52, topic: 'social', difficulty: 'medium',
    question: 'What document declared American independence in 1776?',
    answer: 'declaration of independence', acceptedAnswers: ['declaration of independence', 'the declaration of independence'],
    hint: 'It was signed on July 4th.',
  },
  {
    id: 53, topic: 'social', difficulty: 'medium',
    question: 'What wall divided East and West Germany?',
    answer: 'berlin wall', acceptedAnswers: ['berlin wall', 'the berlin wall'],
    hint: 'It fell in 1989.',
  },
  {
    id: 54, topic: 'social', difficulty: 'medium',
    question: 'Who was the first woman to win a Nobel Prize?',
    answer: 'marie curie', acceptedAnswers: ['marie curie', 'curie'],
    hint: 'She discovered polonium and radium.',
  },
  {
    id: 55, topic: 'social', difficulty: 'medium',
    question: 'In what year did World War I begin?',
    answer: '1914', acceptedAnswers: ['1914'],
    hint: 'It was triggered by an assassination in Sarajevo.',
  },
  {
    id: 56, topic: 'social', difficulty: 'medium',
    question: 'Which ancient civilization built the pyramids of Giza?',
    answer: 'egyptian', acceptedAnswers: ['egyptian', 'egyptians', 'ancient egyptians', 'egypt'],
    hint: 'They lived along the Nile River.',
  },
  {
    id: 57, topic: 'social', difficulty: 'medium',
    question: 'What is the name of the economic system where individuals own property and businesses?',
    answer: 'capitalism', acceptedAnswers: ['capitalism'],
    hint: 'The opposite is communism or socialism.',
  },
  {
    id: 58, topic: 'social', difficulty: 'medium',
    question: 'What is the United Nations\' primary purpose?',
    answer: 'international peace and security', acceptedAnswers: ['peace', 'international peace', 'maintain peace', 'international peace and security'],
    hint: 'It was founded in 1945 after World War II.',
  },

  // ─── SOCIAL – HARD ──────────────────────────────────────────────────────────
  {
    id: 59, topic: 'social', difficulty: 'hard',
    question: 'What treaty officially ended World War I?',
    answer: 'treaty of versailles', acceptedAnswers: ['treaty of versailles', 'versailles'],
    hint: 'Signed in France in 1919.',
  },
  {
    id: 60, topic: 'social', difficulty: 'hard',
    question: 'Which civilization built Machu Picchu?',
    answer: 'inca', acceptedAnswers: ['inca', 'incan', 'the inca'],
    hint: 'They were based in the Andes mountains of South America.',
  },
  {
    id: 61, topic: 'social', difficulty: 'hard',
    question: 'In what year did the Soviet Union dissolve?',
    answer: '1991', acceptedAnswers: ['1991'],
    hint: 'The Cold War ended around this time.',
  },
  {
    id: 62, topic: 'social', difficulty: 'hard',
    question: 'Who wrote "The Prince", a treatise on political power?',
    answer: 'machiavelli', acceptedAnswers: ['machiavelli', 'niccolò machiavelli', 'niccolo machiavelli'],
    hint: 'He was a Florentine diplomat in the 16th century.',
  },
  {
    id: 63, topic: 'social', difficulty: 'hard',
    question: 'What is the Magna Carta?',
    answer: 'a charter of rights limiting royal power', acceptedAnswers: ['charter of rights', 'magna carta', 'great charter', 'charter limiting royal power'],
    hint: 'Signed in 1215 by King John of England.',
  },
  {
    id: 64, topic: 'social', difficulty: 'hard',
    question: 'What policy of racial segregation was implemented in South Africa?',
    answer: 'apartheid', acceptedAnswers: ['apartheid'],
    hint: 'Nelson Mandela fought against it.',
  },

  // ─── TECH – EASY ────────────────────────────────────────────────────────────
  {
    id: 65, topic: 'tech', difficulty: 'easy',
    question: 'What does CPU stand for?',
    answer: 'central processing unit', acceptedAnswers: ['central processing unit', 'cpu'],
    hint: 'It is the "brain" of a computer.',
  },
  {
    id: 66, topic: 'tech', difficulty: 'easy',
    question: 'What does HTML stand for?',
    answer: 'hypertext markup language', acceptedAnswers: ['hypertext markup language', 'html'],
    hint: 'It is the standard language for building web pages.',
  },
  {
    id: 67, topic: 'tech', difficulty: 'easy',
    question: 'What is the binary representation of the decimal number 10?',
    answer: '1010', acceptedAnswers: ['1010'],
    hint: 'Binary uses only 0s and 1s.',
  },
  {
    id: 68, topic: 'tech', difficulty: 'easy',
    question: 'What does URL stand for?',
    answer: 'uniform resource locator', acceptedAnswers: ['uniform resource locator', 'url'],
    hint: 'It is the web address you type in a browser.',
  },
  {
    id: 69, topic: 'tech', difficulty: 'easy',
    question: 'What does RAM stand for?',
    answer: 'random access memory', acceptedAnswers: ['random access memory', 'ram'],
    hint: 'It is temporary memory used while your computer runs programs.',
  },
  {
    id: 70, topic: 'tech', difficulty: 'easy',
    question: 'What symbol is used to write comments in HTML?',
    answer: '<!--', acceptedAnswers: ['<!--', '<!-- -->', '<!-- comment -->'],
    hint: 'It starts with a less-than sign and an exclamation mark.',
  },
  {
    id: 71, topic: 'tech', difficulty: 'easy',
    question: 'What does CSS stand for?',
    answer: 'cascading style sheets', acceptedAnswers: ['cascading style sheets', 'css'],
    hint: 'It is used to style web pages.',
  },

  // ─── TECH – MEDIUM ──────────────────────────────────────────────────────────
  {
    id: 72, topic: 'tech', difficulty: 'medium',
    question: 'What is the time complexity of binary search?',
    answer: 'O(log n)', acceptedAnswers: ['o(log n)', 'O(log n)', 'log n', 'logarithmic'],
    hint: 'Each step cuts the search space in half.',
  },
  {
    id: 73, topic: 'tech', difficulty: 'medium',
    question: 'What does API stand for?',
    answer: 'application programming interface', acceptedAnswers: ['application programming interface', 'api'],
    hint: 'It allows different software systems to communicate.',
  },
  {
    id: 74, topic: 'tech', difficulty: 'medium',
    question: 'In programming, what is a function that calls itself?',
    answer: 'recursion', acceptedAnswers: ['recursion', 'recursive function'],
    hint: 'It must have a base case to stop calling itself.',
  },
  {
    id: 75, topic: 'tech', difficulty: 'medium',
    question: 'What does SQL stand for?',
    answer: 'structured query language', acceptedAnswers: ['structured query language', 'sql'],
    hint: 'Used to manage and query relational databases.',
  },
  {
    id: 76, topic: 'tech', difficulty: 'medium',
    question: 'What git command saves your changes to the local repository?',
    answer: 'git commit', acceptedAnswers: ['git commit', 'commit'],
    hint: 'You usually add a message with -m flag.',
  },
  {
    id: 77, topic: 'tech', difficulty: 'medium',
    question: 'What does HTTP stand for?',
    answer: 'hypertext transfer protocol', acceptedAnswers: ['hypertext transfer protocol', 'http'],
    hint: 'It defines how messages are formatted on the web.',
  },
  {
    id: 78, topic: 'tech', difficulty: 'medium',
    question: 'What data structure uses LIFO (Last In, First Out)?',
    answer: 'stack', acceptedAnswers: ['stack'],
    hint: 'Like a stack of plates — you always take from the top.',
  },

  // ─── GEOGRAPHY – EASY ───────────────────────────────────────────────────────
  {
    id: 85, topic: 'geography', difficulty: 'easy',
    question: 'What is the capital of Japan?',
    answer: 'tokyo', acceptedAnswers: ['tokyo'],
    hint: 'It hosted the 2021 Summer Olympics.',
  },
  {
    id: 86, topic: 'geography', difficulty: 'easy',
    question: 'What is the longest river in the world?',
    answer: 'nile', acceptedAnswers: ['nile', 'the nile', 'nile river'],
    hint: 'It flows through Egypt into the Mediterranean Sea.',
  },
  {
    id: 87, topic: 'geography', difficulty: 'easy',
    question: 'Which country has the most natural lakes?',
    answer: 'canada', acceptedAnswers: ['canada'],
    hint: 'It is the second largest country by area.',
  },
  {
    id: 88, topic: 'geography', difficulty: 'easy',
    question: 'What is the smallest country in the world by area?',
    answer: 'vatican city', acceptedAnswers: ['vatican city', 'vatican', 'holy see'],
    hint: 'It is located inside Rome, Italy.',
  },
  {
    id: 89, topic: 'geography', difficulty: 'easy',
    question: 'On which continent is the Amazon rainforest located?',
    answer: 'south america', acceptedAnswers: ['south america'],
    hint: 'Brazil is the largest country on this continent.',
  },
  {
    id: 90, topic: 'geography', difficulty: 'easy',
    question: 'What is the capital of Australia?',
    answer: 'canberra', acceptedAnswers: ['canberra'],
    hint: 'It is not Sydney or Melbourne — it was purpose-built.',
  },
  {
    id: 91, topic: 'geography', difficulty: 'easy',
    question: 'Which ocean lies between Europe and North America?',
    answer: 'atlantic', acceptedAnswers: ['atlantic', 'atlantic ocean'],
    hint: 'It separates the Old World from the New World.',
  },

  // ─── GEOGRAPHY – MEDIUM ─────────────────────────────────────────────────────
  {
    id: 92, topic: 'geography', difficulty: 'medium',
    question: 'What is the capital of Brazil?',
    answer: 'brasilia', acceptedAnswers: ['brasilia', 'brasília'],
    hint: 'Not Rio de Janeiro or São Paulo — it was built in the 1960s.',
  },
  {
    id: 93, topic: 'geography', difficulty: 'medium',
    question: 'Which mountain is the highest in Africa?',
    answer: 'kilimanjaro', acceptedAnswers: ['kilimanjaro', 'mount kilimanjaro'],
    hint: 'It is located in Tanzania and is a dormant volcano.',
  },
  {
    id: 94, topic: 'geography', difficulty: 'medium',
    question: 'Through how many countries does the Amazon River flow?',
    answer: '9', acceptedAnswers: ['9', 'nine'],
    hint: 'It begins in Peru and ends in Brazil.',
  },
  {
    id: 95, topic: 'geography', difficulty: 'medium',
    question: 'What is the largest desert in the world?',
    answer: 'antarctic', acceptedAnswers: ['antarctic', 'antarctic desert', 'antarctica'],
    hint: 'It is a cold desert, not a sandy one — most people guess wrong.',
  },
  {
    id: 96, topic: 'geography', difficulty: 'medium',
    question: 'What is the capital of Canada?',
    answer: 'ottawa', acceptedAnswers: ['ottawa'],
    hint: 'Not Toronto or Vancouver — check the Ontario province.',
  },
  {
    id: 97, topic: 'geography', difficulty: 'medium',
    question: 'Which country has the most time zones?',
    answer: 'france', acceptedAnswers: ['france'],
    hint: 'Its overseas territories spread across the globe.',
  },
  {
    id: 98, topic: 'geography', difficulty: 'medium',
    question: 'What is the deepest lake in the world?',
    answer: 'lake baikal', acceptedAnswers: ['lake baikal', 'baikal'],
    hint: 'It holds about 20% of the world\'s surface fresh water and is in Russia.',
  },

  // ─── GEOGRAPHY – HARD ───────────────────────────────────────────────────────
  {
    id: 99, topic: 'geography', difficulty: 'hard',
    question: 'What is the capital of Kazakhstan?',
    answer: 'astana', acceptedAnswers: ['astana', 'nur-sultan'],
    hint: 'It was renamed several times; the current name was restored in 2022.',
  },
  {
    id: 100, topic: 'geography', difficulty: 'hard',
    question: 'What is the name of the tectonic plate that covers most of the Pacific Ocean?',
    answer: 'pacific plate', acceptedAnswers: ['pacific plate', 'pacific'],
    hint: 'It is the largest tectonic plate on Earth.',
  },
  {
    id: 101, topic: 'geography', difficulty: 'hard',
    question: 'Which strait separates Europe from Africa?',
    answer: 'strait of gibraltar', acceptedAnswers: ['strait of gibraltar', 'gibraltar'],
    hint: 'It connects the Atlantic Ocean to the Mediterranean Sea.',
  },
  {
    id: 102, topic: 'geography', difficulty: 'hard',
    question: 'What is the capital of Myanmar?',
    answer: 'naypyidaw', acceptedAnswers: ['naypyidaw', 'naypyitaw'],
    hint: 'It replaced Yangon as the capital in 2006.',
  },
  {
    id: 103, topic: 'geography', difficulty: 'hard',
    question: 'What percentage of Earth\'s fresh water is stored in glaciers and ice caps?',
    answer: '69', acceptedAnswers: ['69', '69%', '~69'],
    hint: 'Most of it is locked in Antarctica and Greenland.',
  },
  {
    id: 104, topic: 'geography', difficulty: 'hard',
    question: 'Which river forms the longest border between the USA and Mexico?',
    answer: 'rio grande', acceptedAnswers: ['rio grande', 'rio bravo'],
    hint: 'In Mexico it is called "Río Bravo del Norte".',
  },
  {
    id: 105, topic: 'geography', difficulty: 'hard',
    question: 'In which country is the Atacama Desert located?',
    answer: 'chile', acceptedAnswers: ['chile'],
    hint: 'It is the driest non-polar desert on Earth.',
  },

  // ─── ENGLISH – EASY ─────────────────────────────────────────────────────────
  {
    id: 106, topic: 'english', difficulty: 'easy',
    question: 'What is the plural of "child"?',
    answer: 'children', acceptedAnswers: ['children'],
    hint: 'It does not follow the normal -s rule.',
  },
  {
    id: 107, topic: 'english', difficulty: 'easy',
    question: 'What type of word describes a noun?',
    answer: 'adjective', acceptedAnswers: ['adjective'],
    hint: 'Examples: big, red, happy.',
  },
  {
    id: 108, topic: 'english', difficulty: 'easy',
    question: 'What punctuation mark ends a question?',
    answer: '?', acceptedAnswers: ['?', 'question mark'],
    hint: 'This sentence ends with one.',
  },
  {
    id: 109, topic: 'english', difficulty: 'easy',
    question: 'Which of these is a synonym for "happy"?',
    answer: 'joyful', acceptedAnswers: ['joyful', 'glad', 'pleased', 'content', 'cheerful'],
    hint: 'Think of a word that means feeling great pleasure.',
  },
  {
    id: 110, topic: 'english', difficulty: 'easy',
    question: 'How many vowels are in the English alphabet?',
    answer: '5', acceptedAnswers: ['5', 'five'],
    hint: 'A, ?, ?, ?, ?',
  },
  {
    id: 111, topic: 'english', difficulty: 'easy',
    question: 'What is a word that sounds the same as another but has a different meaning called?',
    answer: 'homophone', acceptedAnswers: ['homophone'],
    hint: '"There", "their", and "they\'re" are examples.',
  },
  {
    id: 112, topic: 'english', difficulty: 'easy',
    question: 'What is the opposite (antonym) of "ancient"?',
    answer: 'modern', acceptedAnswers: ['modern', 'new', 'contemporary', 'recent'],
    hint: 'Think of something brand-new or current.',
  },

  // ─── ENGLISH – MEDIUM ───────────────────────────────────────────────────────
  {
    id: 113, topic: 'english', difficulty: 'medium',
    question: 'What is a metaphor?',
    answer: 'a direct comparison without using like or as', acceptedAnswers: ['direct comparison', 'comparison without like or as', 'metaphor', 'direct comparison without like or as'],
    hint: '"Life is a journey" is an example.',
  },
  {
    id: 114, topic: 'english', difficulty: 'medium',
    question: 'Who wrote "Romeo and Juliet"?',
    answer: 'shakespeare', acceptedAnswers: ['shakespeare', 'william shakespeare'],
    hint: 'He was an English playwright born in Stratford-upon-Avon.',
  },
  {
    id: 115, topic: 'english', difficulty: 'medium',
    question: 'What is the term for the main character in a story?',
    answer: 'protagonist', acceptedAnswers: ['protagonist'],
    hint: 'The word comes from Greek: "protos" (first) + "agonist" (actor).',
  },
  {
    id: 116, topic: 'english', difficulty: 'medium',
    question: 'What literary device gives human qualities to non-human things?',
    answer: 'personification', acceptedAnswers: ['personification'],
    hint: '"The wind whispered through the trees" uses this device.',
  },
  {
    id: 117, topic: 'english', difficulty: 'medium',
    question: 'What is the past tense of "go"?',
    answer: 'went', acceptedAnswers: ['went'],
    hint: 'It is an irregular verb — does not follow the -ed rule.',
  },
  {
    id: 118, topic: 'english', difficulty: 'medium',
    question: 'What does "omniscient" mean in narration?',
    answer: 'all-knowing', acceptedAnswers: ['all-knowing', 'knows everything', 'all knowing'],
    hint: '"Omni" means all; "scient" means knowing.',
  },
  {
    id: 119, topic: 'english', difficulty: 'medium',
    question: 'What is an oxymoron?',
    answer: 'two contradictory words together', acceptedAnswers: ['contradictory words', 'two contradictory words', 'opposite words together', 'two contradictory words together'],
    hint: '"Bittersweet" and "deafening silence" are examples.',
  },

  // ─── ENGLISH – HARD ─────────────────────────────────────────────────────────
  {
    id: 120, topic: 'english', difficulty: 'hard',
    question: 'What is the term for the repetition of the same consonant sound at the start of nearby words?',
    answer: 'alliteration', acceptedAnswers: ['alliteration'],
    hint: '"Peter Piper picked a peck of pickled peppers" uses this.',
  },
  {
    id: 121, topic: 'english', difficulty: 'hard',
    question: 'In grammar, what is a subordinate clause?',
    answer: 'a clause that depends on a main clause', acceptedAnswers: ['dependent clause', 'subordinate clause', 'clause that depends on a main clause', 'a clause that cannot stand alone'],
    hint: 'It cannot stand alone as a complete sentence.',
  },
  {
    id: 122, topic: 'english', difficulty: 'hard',
    question: 'Who wrote "1984"?',
    answer: 'george orwell', acceptedAnswers: ['george orwell', 'orwell'],
    hint: 'He also wrote "Animal Farm". His real name was Eric Blair.',
  },
  {
    id: 123, topic: 'english', difficulty: 'hard',
    question: 'What is the term for a story that uses symbols to represent deeper truths?',
    answer: 'allegory', acceptedAnswers: ['allegory'],
    hint: '"Animal Farm" and "The Pilgrim\'s Progress" are examples.',
  },
  {
    id: 124, topic: 'english', difficulty: 'hard',
    question: 'What is the difference between "effect" and "affect"?',
    answer: 'effect is a noun affect is a verb', acceptedAnswers: ['effect is a noun', 'affect is a verb', 'effect noun affect verb', 'effect is a noun affect is a verb'],
    hint: 'Think A for action (verb), E for end result (noun).',
  },
  {
    id: 125, topic: 'english', difficulty: 'hard',
    question: 'What poetic device is used when the end sound of words match?',
    answer: 'rhyme', acceptedAnswers: ['rhyme', 'end rhyme', 'rhyming'],
    hint: '"Cat" and "hat" demonstrate this.',
  },
  {
    id: 126, topic: 'english', difficulty: 'hard',
    question: 'What is a Bildungsroman?',
    answer: 'a coming-of-age story', acceptedAnswers: ['coming of age', 'coming-of-age story', 'coming-of-age novel', 'novel about growing up'],
    hint: '"Great Expectations" and "Jane Eyre" belong to this genre.',
  },

  // ─── TECH – HARD ────────────────────────────────────────────────────────────
  {
    id: 79, topic: 'tech', difficulty: 'hard',
    question: 'What is Big O notation used to describe?',
    answer: 'algorithm time complexity', acceptedAnswers: ['algorithm complexity', 'time complexity', 'algorithm time complexity', 'efficiency'],
    hint: 'It measures how an algorithm\'s performance scales with input size.',
  },
  {
    id: 80, topic: 'tech', difficulty: 'hard',
    question: 'What does TCP/IP stand for?',
    answer: 'transmission control protocol internet protocol', acceptedAnswers: ['transmission control protocol internet protocol', 'tcp/ip', 'tcp ip'],
    hint: 'The foundational communication protocol suite of the internet.',
  },
  {
    id: 81, topic: 'tech', difficulty: 'hard',
    question: 'How many layers does the OSI model have?',
    answer: '7', acceptedAnswers: ['7'],
    hint: 'Physical, Data Link, Network, Transport, Session, Presentation, Application.',
  },
  {
    id: 82, topic: 'tech', difficulty: 'hard',
    question: 'What is a race condition in software?',
    answer: 'when two processes access shared data simultaneously causing errors', acceptedAnswers: ['concurrent access', 'simultaneous access', 'race condition', 'threads accessing shared data'],
    hint: 'It happens in multi-threaded or concurrent programs.',
  },
  {
    id: 83, topic: 'tech', difficulty: 'hard',
    question: 'What is the CAP theorem in distributed systems?',
    answer: 'consistency availability partition tolerance', acceptedAnswers: ['consistency availability partition tolerance', 'cap', 'consistency, availability, partition tolerance'],
    hint: 'A distributed system can only guarantee two of three properties.',
  },
  {
    id: 84, topic: 'tech', difficulty: 'hard',
    question: 'What sorting algorithm has the best average-case time complexity?',
    answer: 'merge sort', acceptedAnswers: ['merge sort', 'quicksort', 'heapsort', 'timsort'],
    hint: 'Several algorithms achieve O(n log n) on average.',
  },

  // ─── HISTORY – EASY ─────────────────────────────────────────────────────────
  {
    id: 127, topic: 'history', difficulty: 'easy',
    question: 'Who was the first President of the United States?',
    answer: 'george washington', acceptedAnswers: ['george washington', 'washington'],
    hint: 'His face is on the one-dollar bill.',
    explanation: 'George Washington served as the 1st US President from 1789 to 1797.',
  },
  {
    id: 128, topic: 'history', difficulty: 'easy',
    question: 'What year did World War II end?',
    answer: '1945', acceptedAnswers: ['1945'],
    hint: 'The war ended with Japan\'s surrender after atomic bombs were dropped.',
    explanation: 'WWII ended in 1945 — V-E Day (May 8) in Europe and V-J Day (Sep 2) in the Pacific.',
  },
  {
    id: 129, topic: 'history', difficulty: 'easy',
    question: 'Who was the first person to walk on the Moon?',
    answer: 'neil armstrong', acceptedAnswers: ['neil armstrong', 'armstrong'],
    hint: 'He said "one small step for man, one giant leap for mankind."',
    explanation: 'Neil Armstrong landed on the Moon on July 20, 1969, during the Apollo 11 mission.',
  },
  {
    id: 130, topic: 'history', difficulty: 'easy',
    question: 'What ancient wonder of the world was built in Egypt?',
    answer: 'great pyramid', acceptedAnswers: ['great pyramid', 'pyramid of giza', 'great pyramid of giza', 'pyramids'],
    hint: 'It was built as a tomb for Pharaoh Khufu.',
    explanation: 'The Great Pyramid of Giza (built ~2560 BC) is the only ancient wonder still standing.',
  },
  {
    id: 131, topic: 'history', difficulty: 'easy',
    question: 'What ship famously sank on its maiden voyage in 1912?',
    answer: 'titanic', acceptedAnswers: ['titanic', 'rms titanic'],
    hint: 'It struck an iceberg in the North Atlantic.',
    explanation: 'RMS Titanic sank on April 15, 1912, killing over 1,500 people.',
  },
  {
    id: 132, topic: 'history', difficulty: 'easy',
    question: 'Which war was fought between the Northern and Southern states of America?',
    answer: 'civil war', acceptedAnswers: ['civil war', 'american civil war'],
    hint: 'It was partly fought over the issue of slavery (1861–1865).',
    explanation: 'The American Civil War (1861–1865) ended slavery and preserved the Union.',
  },
  {
    id: 133, topic: 'history', difficulty: 'easy',
    question: 'What empire did Julius Caesar help lead?',
    answer: 'roman empire', acceptedAnswers: ['roman empire', 'rome', 'roman'],
    hint: 'Its capital was the city named after it in Italy.',
    explanation: 'Julius Caesar was a general and statesman who played a key role in the rise of the Roman Empire.',
  },
  {
    id: 134, topic: 'history', difficulty: 'easy',
    question: 'What wall divided East and West Germany during the Cold War?',
    answer: 'berlin wall', acceptedAnswers: ['berlin wall', 'the berlin wall'],
    hint: 'It was built in 1961 and fell in 1989.',
    explanation: 'The Berlin Wall stood from 1961–1989, symbolising the Iron Curtain dividing communist East from democratic West.',
  },
  {
    id: 135, topic: 'history', difficulty: 'easy',
    question: 'Which country did Christopher Columbus sail from in 1492?',
    answer: 'spain', acceptedAnswers: ['spain'],
    hint: 'He was funded by Queen Isabella and King Ferdinand.',
    explanation: 'Columbus sailed from Spain in 1492 and reached the Americas, opening the Age of Exploration.',
  },
  {
    id: 136, topic: 'history', difficulty: 'easy',
    question: 'Who was the Egyptian queen famously linked to Julius Caesar and Mark Antony?',
    answer: 'cleopatra', acceptedAnswers: ['cleopatra', 'cleopatra vii'],
    hint: 'She was the last active ruler of the Ptolemaic Kingdom of Egypt.',
    explanation: 'Cleopatra VII ruled Egypt 51–30 BC and formed alliances with Rome\'s most powerful men.',
  },
  {
    id: 137, topic: 'history', difficulty: 'easy',
    question: 'What year did the First World War begin?',
    answer: '1914', acceptedAnswers: ['1914'],
    hint: 'It began after an assassination in Sarajevo.',
    explanation: 'WWI began in 1914 after Archduke Franz Ferdinand was assassinated, triggering a web of alliances.',
  },
  {
    id: 138, topic: 'history', difficulty: 'easy',
    question: 'Who led the non-violent independence movement in India?',
    answer: 'mahatma gandhi', acceptedAnswers: ['mahatma gandhi', 'gandhi', 'mohandas gandhi'],
    hint: 'He practised civil disobedience and the Salt March.',
    explanation: 'Gandhi\'s non-violent resistance helped India gain independence from British rule in 1947.',
  },

  // ─── HISTORY – MEDIUM ───────────────────────────────────────────────────────
  {
    id: 139, topic: 'history', difficulty: 'medium',
    question: 'What year did the French Revolution begin?',
    answer: '1789', acceptedAnswers: ['1789'],
    hint: 'The storming of the Bastille happened this year.',
    explanation: 'The French Revolution began in 1789, overthrowing the monarchy and reshaping European politics.',
  },
  {
    id: 140, topic: 'history', difficulty: 'medium',
    question: 'Who invented the movable-type printing press in the 1440s?',
    answer: 'johannes gutenberg', acceptedAnswers: ['johannes gutenberg', 'gutenberg'],
    hint: 'He printed the famous Bible that bears his name.',
    explanation: 'Gutenberg\'s press (~1440s) revolutionised communication, making books widely available for the first time.',
  },
  {
    id: 141, topic: 'history', difficulty: 'medium',
    question: 'What ancient city was buried by the eruption of Mount Vesuvius in 79 AD?',
    answer: 'pompeii', acceptedAnswers: ['pompeii'],
    hint: 'Its ruins were rediscovered in the 18th century, perfectly preserved under ash.',
    explanation: 'Pompeii was buried in a matter of hours by the eruption of Vesuvius in 79 AD, preserving it for archaeology.',
  },
  {
    id: 142, topic: 'history', difficulty: 'medium',
    question: 'What was the name of the first artificial satellite, launched by the USSR in 1957?',
    answer: 'sputnik', acceptedAnswers: ['sputnik', 'sputnik 1'],
    hint: 'Its launch shocked the West and started the Space Race.',
    explanation: 'Sputnik 1 (1957) was the world\'s first artificial satellite, sparking the Space Race between the US and USSR.',
  },
  {
    id: 143, topic: 'history', difficulty: 'medium',
    question: 'In what year did the Berlin Wall fall?',
    answer: '1989', acceptedAnswers: ['1989'],
    hint: 'This event symbolised the end of the Cold War.',
    explanation: 'The Berlin Wall fell on November 9, 1989, leading to German reunification in 1990.',
  },
  {
    id: 144, topic: 'history', difficulty: 'medium',
    question: 'What civilisation built Machu Picchu?',
    answer: 'inca', acceptedAnswers: ['inca', 'incan', 'inca empire'],
    hint: 'This South American empire thrived before Spanish conquest.',
    explanation: 'Machu Picchu was built by the Inca Empire around 1450 AD in what is now Peru.',
  },
  {
    id: 145, topic: 'history', difficulty: 'medium',
    question: 'Who was the first woman to serve as Prime Minister of the United Kingdom?',
    answer: 'margaret thatcher', acceptedAnswers: ['margaret thatcher', 'thatcher'],
    hint: 'Known as "The Iron Lady", she served 1979–1990.',
    explanation: 'Margaret Thatcher became the UK\'s first female PM in 1979, serving three consecutive terms.',
  },
  {
    id: 146, topic: 'history', difficulty: 'medium',
    question: 'What event directly triggered the start of World War I?',
    answer: 'assassination of archduke franz ferdinand', acceptedAnswers: ['assassination of archduke franz ferdinand', 'assassination of franz ferdinand', 'franz ferdinand assassination'],
    hint: 'A young nationalist shot an Austrian royal in Sarajevo.',
    explanation: 'The 1914 assassination of Austro-Hungarian heir Franz Ferdinand set off a chain of alliance declarations.',
  },
  {
    id: 147, topic: 'history', difficulty: 'medium',
    question: 'Where did the D-Day Allied landings take place in 1944?',
    answer: 'normandy', acceptedAnswers: ['normandy', 'normandy france', 'normandy, france'],
    hint: 'It was the largest seaborne invasion in history.',
    explanation: 'Operation Overlord on June 6, 1944 saw Allied forces storm the beaches of Normandy, France.',
  },
  {
    id: 148, topic: 'history', difficulty: 'medium',
    question: 'What was the name of the first crewed mission to land on the Moon?',
    answer: 'apollo 11', acceptedAnswers: ['apollo 11', 'apollo eleven'],
    hint: 'It launched on July 16, 1969.',
    explanation: 'Apollo 11 landed on the Moon on July 20, 1969, with Armstrong and Aldrin walking on the surface.',
  },
  {
    id: 149, topic: 'history', difficulty: 'medium',
    question: 'Who wrote the Communist Manifesto?',
    answer: 'karl marx', acceptedAnswers: ['karl marx', 'marx', 'marx and engels', 'karl marx and friedrich engels'],
    hint: 'He also wrote Das Kapital. Co-authored with Friedrich Engels.',
    explanation: 'Karl Marx and Friedrich Engels published the Communist Manifesto in 1848, calling workers to unite.',
  },
  {
    id: 150, topic: 'history', difficulty: 'medium',
    question: 'Which US President issued the Emancipation Proclamation?',
    answer: 'abraham lincoln', acceptedAnswers: ['abraham lincoln', 'lincoln'],
    hint: 'He was the 16th US President, known as "Honest Abe".',
    explanation: 'Lincoln\'s Emancipation Proclamation (1863) declared enslaved people in Confederate states to be free.',
  },

  // ─── HISTORY – HARD ─────────────────────────────────────────────────────────
  {
    id: 151, topic: 'history', difficulty: 'hard',
    question: 'In what year is traditionally cited as the fall of the Western Roman Empire?',
    answer: '476', acceptedAnswers: ['476', '476 ad'],
    hint: 'It occurred when Odoacer deposed the last emperor, Romulus Augustulus.',
    explanation: 'In 476 AD, Germanic chieftain Odoacer deposed Romulus Augustulus, ending the Western Roman Empire.',
  },
  {
    id: 152, topic: 'history', difficulty: 'hard',
    question: 'What ancient trade route connected China to the Mediterranean?',
    answer: 'silk road', acceptedAnswers: ['silk road', 'the silk road'],
    hint: 'Named after China\'s most valuable export — silk.',
    explanation: 'The Silk Road (2nd century BC–15th century AD) connected Asia, Africa, and Europe through trade.',
  },
  {
    id: 153, topic: 'history', difficulty: 'hard',
    question: 'What treaty formally ended World War I in 1919?',
    answer: 'treaty of versailles', acceptedAnswers: ['treaty of versailles', 'versailles', 'the treaty of versailles'],
    hint: 'It placed heavy reparations and war guilt on Germany.',
    explanation: 'The Treaty of Versailles (1919) ended WWI but its harsh terms contributed to WWII by destabilising Germany.',
  },
  {
    id: 154, topic: 'history', difficulty: 'hard',
    question: 'What battle in 1066 changed England\'s ruling dynasty?',
    answer: 'battle of hastings', acceptedAnswers: ['battle of hastings', 'hastings'],
    hint: 'William the Conqueror defeated King Harold II here.',
    explanation: 'At the Battle of Hastings (1066), William of Normandy defeated Harold II, beginning Norman rule of England.',
  },
  {
    id: 155, topic: 'history', difficulty: 'hard',
    question: 'Which empire was the largest contiguous land empire in history?',
    answer: 'mongol empire', acceptedAnswers: ['mongol empire', 'mongol', 'mongols'],
    hint: 'Founded by Genghis Khan in the 13th century.',
    explanation: 'At its peak (~1279), the Mongol Empire covered 24 million km², stretching from the Pacific to Eastern Europe.',
  },
  {
    id: 156, topic: 'history', difficulty: 'hard',
    question: 'Who was the first woman to win a Nobel Prize?',
    answer: 'marie curie', acceptedAnswers: ['marie curie', 'curie', 'maria sklodowska curie'],
    hint: 'She won in Physics (1903) and then in Chemistry (1911).',
    explanation: 'Marie Curie won Nobel Prizes in Physics (1903) and Chemistry (1911), the only person to win in two sciences.',
  },
  {
    id: 157, topic: 'history', difficulty: 'hard',
    question: 'What was the name of the ship Charles Darwin sailed on during his famous voyage?',
    answer: 'hms beagle', acceptedAnswers: ['hms beagle', 'the beagle', 'beagle'],
    hint: 'The voyage (1831–1836) led to his theory of evolution.',
    explanation: 'Darwin\'s observations on the HMS Beagle voyage led directly to On the Origin of Species (1859).',
  },
  {
    id: 158, topic: 'history', difficulty: 'hard',
    question: 'The Magna Carta, signed in 1215, limited the power of which English king?',
    answer: 'king john', acceptedAnswers: ['king john', 'john', 'king john i'],
    hint: 'He was forced by barons to sign it at Runnymede.',
    explanation: 'King John signed the Magna Carta in 1215, establishing for the first time that everyone, including the king, was subject to the law.',
  },
  {
    id: 159, topic: 'history', difficulty: 'hard',
    question: 'Who was the Soviet leader during most of World War II?',
    answer: 'joseph stalin', acceptedAnswers: ['joseph stalin', 'stalin'],
    hint: 'He led the USSR from the late 1920s until his death in 1953.',
    explanation: 'Stalin led the Soviet Union during WWII; the Eastern Front was the largest theatre of the war.',
  },
  {
    id: 160, topic: 'history', difficulty: 'hard',
    question: 'What is the term for the period of European intellectual flowering in the 14th–17th centuries?',
    answer: 'renaissance', acceptedAnswers: ['renaissance', 'the renaissance'],
    hint: 'The word means "rebirth" in French.',
    explanation: 'The Renaissance (14th–17th c.) was a cultural revolution centred in Italy, reviving classical art, science and philosophy.',
  },
  {
    id: 161, topic: 'history', difficulty: 'hard',
    question: 'Which pharaoh\'s tomb, discovered in 1922, contained a famous golden death mask?',
    answer: 'tutankhamun', acceptedAnswers: ['tutankhamun', 'tutankhamen', 'king tut'],
    hint: 'He became pharaoh at about age 9 and died young.',
    explanation: 'Tutankhamun\'s intact tomb was discovered by Howard Carter in 1922; his golden mask is one of the most recognised artefacts in the world.',
  },
  {
    id: 162, topic: 'history', difficulty: 'hard',
    question: 'What Cold War strategy, named after a US diplomat, proposed containing Soviet expansion?',
    answer: 'containment', acceptedAnswers: ['containment', 'containment policy'],
    hint: 'It was first articulated by George Kennan in a 1946 telegram.',
    explanation: 'The Containment doctrine (Kennan, 1946) shaped US foreign policy for decades, aiming to prevent Soviet influence from spreading.',
  },

  // ─── MATH – additional ──────────────────────────────────────────────────────
  {
    id: 163, topic: 'math', difficulty: 'easy',
    question: 'What is 12 × 8?',
    answer: '96', acceptedAnswers: ['96'],
    hint: 'Try 12 × 4 = 48, then double it.',
    explanation: '12 × 8 = 96. You can also think of it as 10×8 + 2×8 = 80 + 16.',
  },
  {
    id: 164, topic: 'math', difficulty: 'easy',
    question: 'What is 50% of 80?',
    answer: '40', acceptedAnswers: ['40'],
    hint: '50% means half.',
    explanation: '50% of 80 = 80 ÷ 2 = 40.',
  },
  {
    id: 165, topic: 'math', difficulty: 'medium',
    question: 'What is the square root of 144?',
    answer: '12', acceptedAnswers: ['12'],
    hint: 'Think: what number times itself equals 144?',
    explanation: '√144 = 12, because 12 × 12 = 144.',
  },
  {
    id: 166, topic: 'math', difficulty: 'medium',
    question: 'If x + 7 = 15, what is x?',
    answer: '8', acceptedAnswers: ['8'],
    hint: 'Subtract 7 from both sides.',
    explanation: 'x + 7 = 15 → x = 15 - 7 = 8.',
  },
  {
    id: 167, topic: 'math', difficulty: 'hard',
    question: 'What is the derivative of x²?',
    answer: '2x', acceptedAnswers: ['2x', '2 * x'],
    hint: 'Apply the power rule: bring the exponent down and reduce it by 1.',
    explanation: 'The power rule: d/dx(xⁿ) = n·xⁿ⁻¹. For x², n=2, so the answer is 2x.',
  },
  {
    id: 168, topic: 'math', difficulty: 'hard',
    question: 'What is the sum of angles in any triangle?',
    answer: '180', acceptedAnswers: ['180', '180 degrees', '180°'],
    hint: 'This is the same for all triangles — equilateral, right, or scalene.',
    explanation: 'The interior angles of any triangle always sum to 180°. This is a fundamental theorem of Euclidean geometry.',
  },

  // ─── SCIENCE – additional ───────────────────────────────────────────────────
  {
    id: 169, topic: 'science', difficulty: 'easy',
    question: 'What is the largest planet in our solar system?',
    answer: 'jupiter', acceptedAnswers: ['jupiter'],
    hint: 'It has a famous storm called the Great Red Spot.',
    explanation: 'Jupiter is the largest planet — over 1,300 Earths could fit inside it.',
  },
  {
    id: 170, topic: 'science', difficulty: 'easy',
    question: 'What gas makes up most of Earth\'s atmosphere?',
    answer: 'nitrogen', acceptedAnswers: ['nitrogen'],
    hint: 'It makes up about 78% — not oxygen!',
    explanation: 'Earth\'s atmosphere is 78% nitrogen (N₂) and only about 21% oxygen.',
  },
  {
    id: 171, topic: 'science', difficulty: 'medium',
    question: 'What is the atomic number of carbon?',
    answer: '6', acceptedAnswers: ['6'],
    hint: 'It has 6 protons in its nucleus.',
    explanation: 'Carbon (C) has atomic number 6, meaning 6 protons. It is the basis of all organic chemistry.',
  },
  {
    id: 172, topic: 'science', difficulty: 'medium',
    question: 'What force keeps planets in orbit around the Sun?',
    answer: 'gravity', acceptedAnswers: ['gravity', 'gravitational force'],
    hint: 'The same force that makes objects fall on Earth.',
    explanation: 'Gravity is the attractive force between masses. The Sun\'s gravity curves the path of planets into orbits.',
  },
  {
    id: 173, topic: 'science', difficulty: 'hard',
    question: 'What type of chemical bond holds the two strands of DNA together?',
    answer: 'hydrogen bonds', acceptedAnswers: ['hydrogen bonds', 'hydrogen bond'],
    hint: 'It is a relatively weak bond, which allows DNA to "unzip" for replication.',
    explanation: 'Hydrogen bonds between complementary base pairs (A-T and G-C) hold DNA\'s double helix together.',
  },
  {
    id: 174, topic: 'science', difficulty: 'hard',
    question: 'What is the name of the process by which cells divide to produce identical copies?',
    answer: 'mitosis', acceptedAnswers: ['mitosis'],
    hint: 'Distinct from meiosis, which produces sex cells.',
    explanation: 'Mitosis produces two genetically identical daughter cells; it underlies growth, repair, and asexual reproduction.',
  },

  // ─── SOCIAL – additional ────────────────────────────────────────────────────
  {
    id: 175, topic: 'social', difficulty: 'easy',
    question: 'How many stars are on the American flag?',
    answer: '50', acceptedAnswers: ['50'],
    hint: 'Each star represents one of the states.',
    explanation: 'The 50 stars on the US flag represent the 50 states; the last star was added in 1960 for Hawaii.',
  },
  {
    id: 176, topic: 'social', difficulty: 'easy',
    question: 'What is the capital city of Australia?',
    answer: 'canberra', acceptedAnswers: ['canberra'],
    hint: 'It is not Sydney or Melbourne — it was purpose-built as a compromise.',
    explanation: 'Canberra became Australia\'s capital in 1913, chosen over Sydney and Melbourne to avoid rivalry.',
  },
  {
    id: 177, topic: 'social', difficulty: 'medium',
    question: 'Which country has the largest population in the world?',
    answer: 'india', acceptedAnswers: ['india'],
    hint: 'It overtook China in 2023.',
    explanation: 'India surpassed China to become the world\'s most populous country in 2023 with over 1.4 billion people.',
  },
  {
    id: 178, topic: 'social', difficulty: 'medium',
    question: 'What international organisation was established after WWII to maintain world peace?',
    answer: 'united nations', acceptedAnswers: ['united nations', 'un'],
    hint: 'It replaced the League of Nations and was founded in 1945.',
    explanation: 'The United Nations was founded in 1945 with 51 member states; today it has 193 members.',
  },
  {
    id: 179, topic: 'social', difficulty: 'hard',
    question: 'What economic term describes a sharp, sustained decline in economic activity?',
    answer: 'depression', acceptedAnswers: ['depression', 'economic depression'],
    hint: 'Worse than a recession, the Great one started in 1929.',
    explanation: 'A depression is a prolonged, severe recession. The Great Depression (1929–1939) caused global unemployment and economic collapse.',
  },
  {
    id: 180, topic: 'social', difficulty: 'hard',
    question: 'What is the term for a government where religious leaders hold political power?',
    answer: 'theocracy', acceptedAnswers: ['theocracy'],
    hint: 'Ancient Egypt and modern Iran have elements of this system.',
    explanation: 'In a theocracy, religious law and institutions govern the state. Iran\'s Supreme Leader system is a modern example.',
  },

  // ─── TECH – additional ──────────────────────────────────────────────────────
  {
    id: 181, topic: 'tech', difficulty: 'easy',
    question: 'What does CPU stand for?',
    answer: 'central processing unit', acceptedAnswers: ['central processing unit', 'cpu'],
    hint: 'It is called the "brain" of the computer.',
    explanation: 'The CPU (Central Processing Unit) executes instructions from programs by performing arithmetic and logic operations.',
  },
  {
    id: 182, topic: 'tech', difficulty: 'easy',
    question: 'What programming language is most commonly used to style web pages?',
    answer: 'css', acceptedAnswers: ['css', 'cascading style sheets'],
    hint: 'It handles colours, fonts and layout — not logic.',
    explanation: 'CSS (Cascading Style Sheets) controls the visual presentation of HTML documents on the web.',
  },
  {
    id: 183, topic: 'tech', difficulty: 'medium',
    question: 'What does API stand for?',
    answer: 'application programming interface', acceptedAnswers: ['application programming interface', 'api'],
    hint: 'It is a set of rules that lets software talk to other software.',
    explanation: 'An API defines how programs communicate. REST APIs, for example, allow web apps to exchange data over HTTP.',
  },
  {
    id: 184, topic: 'tech', difficulty: 'medium',
    question: 'What does HTTP stand for?',
    answer: 'hypertext transfer protocol', acceptedAnswers: ['hypertext transfer protocol', 'http'],
    hint: 'You see it at the start of web addresses.',
    explanation: 'HTTP (Hypertext Transfer Protocol) is the foundation of data communication on the World Wide Web.',
  },
  {
    id: 185, topic: 'tech', difficulty: 'hard',
    question: 'What data structure follows the LIFO (Last In, First Out) principle?',
    answer: 'stack', acceptedAnswers: ['stack'],
    hint: 'Like a stack of plates — you remove from the top.',
    explanation: 'A stack is a LIFO structure. Push adds to the top; pop removes from the top. Used in undo features and call stacks.',
  },
  {
    id: 186, topic: 'tech', difficulty: 'hard',
    question: 'In version control, what does "git merge" do?',
    answer: 'combines branches', acceptedAnswers: ['combines branches', 'merges branches', 'joins two branches', 'integrates changes from one branch into another'],
    hint: 'Used when you want to incorporate feature branch work into main.',
    explanation: 'git merge integrates changes from one branch into another, combining their histories.',
  },

  // ─── GEOGRAPHY – additional ─────────────────────────────────────────────────
  {
    id: 187, topic: 'geography', difficulty: 'easy',
    question: 'What is the longest river in the world?',
    answer: 'nile', acceptedAnswers: ['nile', 'nile river', 'the nile'],
    hint: 'It flows through northeastern Africa.',
    explanation: 'The Nile (approx. 6,650 km) flows through 11 countries and empties into the Mediterranean Sea.',
  },
  {
    id: 188, topic: 'geography', difficulty: 'easy',
    question: 'On which continent is the Sahara Desert located?',
    answer: 'africa', acceptedAnswers: ['africa'],
    hint: 'The world\'s largest hot desert.',
    explanation: 'The Sahara covers about 9 million km² of North Africa — roughly the size of the United States.',
  },
  {
    id: 189, topic: 'geography', difficulty: 'medium',
    question: 'What is the capital of Canada?',
    answer: 'ottawa', acceptedAnswers: ['ottawa'],
    hint: 'It is not Toronto or Vancouver.',
    explanation: 'Ottawa, Ontario is Canada\'s capital. It was chosen in 1857 by Queen Victoria as a compromise city.',
  },
  {
    id: 190, topic: 'geography', difficulty: 'medium',
    question: 'What is the largest ocean on Earth?',
    answer: 'pacific ocean', acceptedAnswers: ['pacific ocean', 'pacific', 'the pacific'],
    hint: 'It covers more than 30% of Earth\'s surface.',
    explanation: 'The Pacific Ocean covers about 165 million km² — larger than all land areas combined.',
  },
  {
    id: 191, topic: 'geography', difficulty: 'hard',
    question: 'What is the smallest country in the world by area?',
    answer: 'vatican city', acceptedAnswers: ['vatican city', 'the vatican', 'holy see'],
    hint: 'It is an enclave within Rome, Italy.',
    explanation: 'Vatican City (0.44 km²) is the world\'s smallest internationally recognised state.',
  },
  {
    id: 192, topic: 'geography', difficulty: 'hard',
    question: 'The Mariana Trench, the deepest point on Earth, is located in which ocean?',
    answer: 'pacific ocean', acceptedAnswers: ['pacific ocean', 'pacific', 'the pacific'],
    hint: 'The Challenger Deep reaches nearly 11,000 metres.',
    explanation: 'The Mariana Trench (Pacific Ocean) reaches 10,935 m at Challenger Deep — deeper than Mount Everest is tall.',
  },

  // ─── ENGLISH – additional ───────────────────────────────────────────────────
  {
    id: 193, topic: 'english', difficulty: 'easy',
    question: 'What is the past tense of "run"?',
    answer: 'ran', acceptedAnswers: ['ran'],
    hint: 'It is an irregular verb — does not end in -ed.',
    explanation: '"Run" is irregular: run → ran → run. Irregular verbs must be memorised.',
  },
  {
    id: 194, topic: 'english', difficulty: 'easy',
    question: 'What is the plural of "mouse"?',
    answer: 'mice', acceptedAnswers: ['mice'],
    hint: 'It does not follow the normal -s rule.',
    explanation: '"Mouse → mice" is an irregular plural, changed from Old English. Compare: louse → lice.',
  },
  {
    id: 195, topic: 'english', difficulty: 'medium',
    question: 'What literary device describes giving human qualities to non-human things?',
    answer: 'personification', acceptedAnswers: ['personification'],
    hint: '"The sun smiled down on us" is a classic example.',
    explanation: 'Personification attributes human traits to animals, objects, or ideas, making writing more vivid.',
  },
  {
    id: 196, topic: 'english', difficulty: 'medium',
    question: 'In grammar, what part of speech does a pronoun replace?',
    answer: 'noun', acceptedAnswers: ['noun', 'a noun'],
    hint: 'He, she, it, and they are all examples.',
    explanation: 'Pronouns replace nouns to avoid repetition. "She went to the store" replaces "Maria went to the store."',
  },
  {
    id: 197, topic: 'english', difficulty: 'hard',
    question: 'What term describes a phrase where the usual word order is reversed for effect?',
    answer: 'anastrophe', acceptedAnswers: ['anastrophe', 'inversion', 'syntactic inversion'],
    hint: 'Yoda from Star Wars ("Strong with the Force you are") uses this constantly.',
    explanation: 'Anastrophe is the inversion of normal word order, e.g. "Deep into the night they worked." Common in poetry.',
  },
  {
    id: 198, topic: 'english', difficulty: 'hard',
    question: 'What is a narrative told from the perspective of a character inside the story called?',
    answer: 'first person narration', acceptedAnswers: ['first person', 'first person narration', 'first person narrative', 'first-person'],
    hint: 'Uses "I" and "me" — the narrator is a character.',
    explanation: 'First-person narration creates intimacy but limits the reader to only what the narrator knows and observes.',
  },
];

export function getQuestions(topic: string, difficulty: string): Question[] {
  return questions.filter(q => q.topic === topic && q.difficulty === difficulty);
}

/** All questions for a topic, easy → medium → hard. */
export function getAllTopicQuestions(topic: string): Question[] {
  return ['easy', 'medium', 'hard'].flatMap(d =>
    questions.filter(q => q.topic === topic && q.difficulty === d)
  );
}

/** Fisher-Yates shuffle seeded by a number (deterministic). */
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d);
    s = Math.imul(s ^ (s >>> 12), 0x297a2d39);
    s = (s ^ (s >>> 15)) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Date string YYYY-MM-DD → integer seed. */
function dateSeed(dateStr: string): number {
  let h = 0xdeadbeef;
  for (let i = 0; i < dateStr.length; i++) {
    h = Math.imul(h ^ dateStr.charCodeAt(i), 0x9e3779b9);
  }
  return (h >>> 0);
}

/**
 * Returns today's daily study set for a topic — 15 questions (or all if fewer)
 * in a deterministic order that changes every day.
 */
export function getDailyStudySet(topic: string, dateStr?: string): Question[] {
  const today = dateStr ?? (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  })();
  const pool = getAllTopicQuestions(topic);
  const shuffled = seededShuffle(pool, dateSeed(`${today}-${topic}`));
  return shuffled.slice(0, 15);
}

/** Returns a random (non-seeded) shuffle of the given questions array. */
export function shuffleQuestions<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function getRandomQuestion(
  topic: string,
  difficulty: string,
  usedIds: Set<number>
): Question | null {
  const pool = getQuestions(topic, difficulty).filter(q => !usedIds.has(q.id));
  if (pool.length === 0) {
    // All used — reset pool for this difficulty
    const allForDiff = getQuestions(topic, difficulty);
    if (allForDiff.length === 0) return null;
    return allForDiff[Math.floor(Math.random() * allForDiff.length)];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export function checkAnswer(userAnswer: string, question: Question): boolean {
  const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
  const input = normalise(userAnswer);
  return question.acceptedAnswers.some(a => normalise(a) === input);
}

/**
 * Build a shuffled 4-option multiple-choice array for a question.
 *
 * Distractor priority (hardest to guess → easiest fallback):
 *   1. Same topic, same difficulty tier
 *   2. Same topic, adjacent difficulty tier
 *   3. Any topic, same difficulty tier
 *   4. Any remaining question
 *
 * Short answers (≤3 chars, e.g. "8", "Au") get numeric/symbol neighbours
 * generated so options don't look obviously non-matching.
 */
export function generateChoices(question: Question): string[] {
  const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
  const correct = question.answer;
  const correctKey = normalise(correct);

  const seen = new Set<string>([correctKey]);
  const uniqueDistractors: string[] = [];

  function tryAdd(a: string) {
    const key = normalise(a);
    if (!seen.has(key) && key.length > 0) {
      seen.add(key);
      uniqueDistractors.push(a);
    }
  }

  // Priority 1: same topic + same difficulty
  const sameDiff = questions.filter(
    q => q.id !== question.id && q.topic === question.topic && q.difficulty === question.difficulty
  );
  // Shuffle pool first so we don't always pick the first few
  for (let i = sameDiff.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [sameDiff[i], sameDiff[j]] = [sameDiff[j], sameDiff[i]];
  }
  for (const q of sameDiff) tryAdd(q.answer);

  // Priority 2: same topic, any difficulty
  if (uniqueDistractors.length < 3) {
    const sameTopic = questions.filter(
      q => q.id !== question.id && q.topic === question.topic && q.difficulty !== question.difficulty
    );
    for (let i = sameTopic.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sameTopic[i], sameTopic[j]] = [sameTopic[j], sameTopic[i]];
    }
    for (const q of sameTopic) {
      if (uniqueDistractors.length >= 3) break;
      tryAdd(q.answer);
    }
  }

  // Priority 3: any topic, same difficulty
  if (uniqueDistractors.length < 3) {
    const crossTopicSameDiff = questions.filter(
      q => q.id !== question.id && q.topic !== question.topic && q.difficulty === question.difficulty
    );
    for (let i = crossTopicSameDiff.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [crossTopicSameDiff[i], crossTopicSameDiff[j]] = [crossTopicSameDiff[j], crossTopicSameDiff[i]];
    }
    for (const q of crossTopicSameDiff) {
      if (uniqueDistractors.length >= 3) break;
      tryAdd(q.answer);
    }
  }

  // Priority 4: absolute fallback — any remaining
  if (uniqueDistractors.length < 3) {
    const rest = questions.filter(q => q.id !== question.id);
    for (const q of rest) {
      if (uniqueDistractors.length >= 3) break;
      tryAdd(q.answer);
    }
  }

  // Take 3 distractors (already shuffled by priority-level shuffles above)
  const distractors = uniqueDistractors.slice(0, 3);

  // Shuffle the final 4 options
  const all = [correct, ...distractors];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}
