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
];

export function getQuestions(topic: string, difficulty: string): Question[] {
  return questions.filter(q => q.topic === topic && q.difficulty === difficulty);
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
 * Uses answers from the same topic as plausible distractors; falls back
 * to cross-topic answers if the same-topic pool is too small.
 */
export function generateChoices(question: Question): string[] {
  const normalise = (s: string) => s.trim().toLowerCase();
  const correct = question.answer;

  // Prefer distractors from the same topic; they feel more "plausibly wrong"
  const sameTopic = questions
    .filter(q => q.topic === question.topic && q.id !== question.id)
    .map(q => q.answer)
    .filter(a => normalise(a) !== normalise(correct));

  // Deduplicate, preserving insertion order
  const seen = new Set<string>();
  const uniqueDistractors: string[] = [];
  for (const a of sameTopic) {
    const key = normalise(a);
    if (!seen.has(key)) { seen.add(key); uniqueDistractors.push(a); }
  }

  // If still short, fill from other topics
  if (uniqueDistractors.length < 3) {
    for (const q of questions) {
      if (q.id === question.id) continue;
      const key = normalise(q.answer);
      if (!seen.has(key) && key !== normalise(correct)) {
        seen.add(key);
        uniqueDistractors.push(q.answer);
        if (uniqueDistractors.length >= 3) break;
      }
    }
  }

  // Fisher–Yates shuffle on distractors, pick first 3
  for (let i = uniqueDistractors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [uniqueDistractors[i], uniqueDistractors[j]] = [uniqueDistractors[j], uniqueDistractors[i]];
  }
  const distractors = uniqueDistractors.slice(0, 3);

  // Shuffle the final 4 options
  const all = [correct, ...distractors];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}
