import type { Question } from "../backend.d";
import { Subject } from "../backend.d";

export { Subject };
export type { Question };

export interface Player {
  name: string;
  score: number;
  color: string;
  emoji: string;
  bgClass: string;
}

export type Screen = "home" | "setup" | "subject" | "game" | "scoreboard";

export type AnswerState = "answering" | "correct" | "wrong" | "timeout";

export const PLAYER_COLORS: Array<{
  color: string;
  bgClass: string;
  emoji: string;
}> = [
  { color: "#FF8A1F", bgClass: "bg-orange-500", emoji: "🦁" },
  { color: "#2F8FEA", bgClass: "bg-blue-500", emoji: "🐯" },
  { color: "#43AA8B", bgClass: "bg-emerald-500", emoji: "🐻" },
  { color: "#F94144", bgClass: "bg-red-500", emoji: "🦊" },
];

export const SUBJECT_INFO: Record<
  string,
  { label: string; emoji: string; color: string; bg: string }
> = {
  math: {
    label: "Math",
    emoji: "🧮",
    color: "text-orange-600",
    bg: "bg-orange-50 hover:bg-orange-100",
  },
  science: {
    label: "Science",
    emoji: "🔬",
    color: "text-blue-600",
    bg: "bg-blue-50 hover:bg-blue-100",
  },
  history: {
    label: "History",
    emoji: "🏛️",
    color: "text-amber-700",
    bg: "bg-amber-50 hover:bg-amber-100",
  },
  english: {
    label: "English",
    emoji: "📚",
    color: "text-purple-600",
    bg: "bg-purple-50 hover:bg-purple-100",
  },
  generalKnowledge: {
    label: "General Knowledge",
    emoji: "🌍",
    color: "text-teal-600",
    bg: "bg-teal-50 hover:bg-teal-100",
  },
};

export const TOTAL_QUESTIONS = 10;

export const FALLBACK_QUESTIONS: Record<string, Question[]> = {
  math: [
    {
      id: 1n,
      subject: "math" as any,
      questionText: "What is 12 × 12?",
      options: ["124", "144", "132", "156"],
      correctAnswer: 1n,
    },
    {
      id: 2n,
      subject: "math" as any,
      questionText: "What is the square root of 81?",
      options: ["7", "8", "9", "10"],
      correctAnswer: 2n,
    },
    {
      id: 3n,
      subject: "math" as any,
      questionText:
        "If a triangle has angles 60°, 60°, what is the third angle?",
      options: ["60°", "70°", "80°", "90°"],
      correctAnswer: 0n,
    },
    {
      id: 4n,
      subject: "math" as any,
      questionText: "What is 25% of 200?",
      options: ["40", "50", "60", "25"],
      correctAnswer: 1n,
    },
    {
      id: 5n,
      subject: "math" as any,
      questionText: "What is 7³ (7 cubed)?",
      options: ["49", "343", "21", "147"],
      correctAnswer: 1n,
    },
    {
      id: 6n,
      subject: "math" as any,
      questionText: "How many sides does a hexagon have?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 1n,
    },
    {
      id: 7n,
      subject: "math" as any,
      questionText: "What is the LCM of 4 and 6?",
      options: ["8", "12", "24", "6"],
      correctAnswer: 1n,
    },
    {
      id: 8n,
      subject: "math" as any,
      questionText: "What is 15% of 300?",
      options: ["30", "45", "60", "15"],
      correctAnswer: 1n,
    },
    {
      id: 9n,
      subject: "math" as any,
      questionText: "What is the perimeter of a square with side 7cm?",
      options: ["28cm", "49cm", "14cm", "21cm"],
      correctAnswer: 0n,
    },
    {
      id: 10n,
      subject: "math" as any,
      questionText: "Solve: 3x = 18, what is x?",
      options: ["4", "5", "6", "7"],
      correctAnswer: 2n,
    },
  ],
  science: [
    {
      id: 1n,
      subject: "science" as any,
      questionText: "What planet is closest to the Sun?",
      options: ["Venus", "Earth", "Mercury", "Mars"],
      correctAnswer: 2n,
    },
    {
      id: 2n,
      subject: "science" as any,
      questionText: "What gas do plants absorb from the air?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      correctAnswer: 2n,
    },
    {
      id: 3n,
      subject: "science" as any,
      questionText: "How many bones are in the adult human body?",
      options: ["186", "206", "216", "226"],
      correctAnswer: 1n,
    },
    {
      id: 4n,
      subject: "science" as any,
      questionText: "What is the chemical symbol for water?",
      options: ["WA", "H2O", "HO2", "W2O"],
      correctAnswer: 1n,
    },
    {
      id: 5n,
      subject: "science" as any,
      questionText: "Which organ pumps blood in the human body?",
      options: ["Liver", "Kidney", "Lungs", "Heart"],
      correctAnswer: 3n,
    },
    {
      id: 6n,
      subject: "science" as any,
      questionText: "What is the speed of light (approx)?",
      options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁴ m/s", "3×10¹⁰ m/s"],
      correctAnswer: 0n,
    },
    {
      id: 7n,
      subject: "science" as any,
      questionText: "Which planet has the most moons?",
      options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
      correctAnswer: 1n,
    },
    {
      id: 8n,
      subject: "science" as any,
      questionText: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Vacuole"],
      correctAnswer: 2n,
    },
    {
      id: 9n,
      subject: "science" as any,
      questionText: "What is the hardest natural substance?",
      options: ["Gold", "Iron", "Diamond", "Quartz"],
      correctAnswer: 2n,
    },
    {
      id: 10n,
      subject: "science" as any,
      questionText: "How many chromosomes do humans normally have?",
      options: ["23", "46", "44", "48"],
      correctAnswer: 1n,
    },
  ],
  history: [
    {
      id: 1n,
      subject: "history" as any,
      questionText: "Who was the first President of India?",
      options: [
        "Jawaharlal Nehru",
        "Dr. Rajendra Prasad",
        "Sardar Patel",
        "B.R. Ambedkar",
      ],
      correctAnswer: 1n,
    },
    {
      id: 2n,
      subject: "history" as any,
      questionText: "In which year did India gain independence?",
      options: ["1945", "1946", "1947", "1948"],
      correctAnswer: 2n,
    },
    {
      id: 3n,
      subject: "history" as any,
      questionText: "Who built the Taj Mahal?",
      options: ["Akbar", "Shah Jahan", "Aurangzeb", "Humayun"],
      correctAnswer: 1n,
    },
    {
      id: 4n,
      subject: "history" as any,
      questionText: "Which ancient wonder was in Egypt?",
      options: [
        "Colosseum",
        "Great Wall",
        "Great Pyramid of Giza",
        "Machu Picchu",
      ],
      correctAnswer: 2n,
    },
    {
      id: 5n,
      subject: "history" as any,
      questionText: "Who gave the 'Quit India' movement in 1942?",
      options: ["Nehru", "Subhas Bose", "Mahatma Gandhi", "Bhagat Singh"],
      correctAnswer: 2n,
    },
    {
      id: 6n,
      subject: "history" as any,
      questionText: "Which city was the capital of the Mughal Empire?",
      options: ["Delhi", "Agra", "Lahore", "Fatehpur Sikri"],
      correctAnswer: 1n,
    },
    {
      id: 7n,
      subject: "history" as any,
      questionText: "Who discovered America?",
      options: [
        "Vasco da Gama",
        "Christopher Columbus",
        "Marco Polo",
        "Ferdinand Magellan",
      ],
      correctAnswer: 1n,
    },
    {
      id: 8n,
      subject: "history" as any,
      questionText: "The French Revolution began in which year?",
      options: ["1776", "1789", "1799", "1804"],
      correctAnswer: 1n,
    },
    {
      id: 9n,
      subject: "history" as any,
      questionText: "Who was the first woman Prime Minister of India?",
      options: [
        "Sonia Gandhi",
        "Indira Gandhi",
        "Sarojini Naidu",
        "Pratibha Patil",
      ],
      correctAnswer: 1n,
    },
    {
      id: 10n,
      subject: "history" as any,
      questionText: "Which empire was ruled by Julius Caesar?",
      options: [
        "Greek Empire",
        "Roman Empire",
        "Ottoman Empire",
        "British Empire",
      ],
      correctAnswer: 1n,
    },
  ],
  english: [
    {
      id: 1n,
      subject: "english" as any,
      questionText: "What is the plural of 'child'?",
      options: ["Childs", "Childes", "Children", "Child's"],
      correctAnswer: 2n,
    },
    {
      id: 2n,
      subject: "english" as any,
      questionText: "Which is a synonym for 'Happy'?",
      options: ["Sad", "Joyful", "Angry", "Tired"],
      correctAnswer: 1n,
    },
    {
      id: 3n,
      subject: "english" as any,
      questionText: "'She runs every day.' — What tense is this?",
      options: ["Past", "Future", "Present", "Perfect"],
      correctAnswer: 2n,
    },
    {
      id: 4n,
      subject: "english" as any,
      questionText: "What is the opposite of 'ancient'?",
      options: ["Old", "Big", "Modern", "Slow"],
      correctAnswer: 2n,
    },
    {
      id: 5n,
      subject: "english" as any,
      questionText: "Which author wrote 'Harry Potter'?",
      options: ["Roald Dahl", "J.K. Rowling", "J.R.R. Tolkien", "C.S. Lewis"],
      correctAnswer: 1n,
    },
    {
      id: 6n,
      subject: "english" as any,
      questionText: "What part of speech is 'quickly'?",
      options: ["Noun", "Adjective", "Verb", "Adverb"],
      correctAnswer: 3n,
    },
    {
      id: 7n,
      subject: "english" as any,
      questionText: "Which sentence is correct?",
      options: [
        "He go to school",
        "He goes to school",
        "He going school",
        "He gone school",
      ],
      correctAnswer: 1n,
    },
    {
      id: 8n,
      subject: "english" as any,
      questionText: "What is a word that imitates a sound called?",
      options: ["Metaphor", "Simile", "Onomatopoeia", "Alliteration"],
      correctAnswer: 2n,
    },
    {
      id: 9n,
      subject: "english" as any,
      questionText: "The antonym of 'brave' is?",
      options: ["Bold", "Coward", "Strong", "Smart"],
      correctAnswer: 1n,
    },
    {
      id: 10n,
      subject: "english" as any,
      questionText: "How many vowels are in the English alphabet?",
      options: ["4", "5", "6", "7"],
      correctAnswer: 1n,
    },
  ],
  generalKnowledge: [
    {
      id: 1n,
      subject: "generalKnowledge" as any,
      questionText: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Rome"],
      correctAnswer: 2n,
    },
    {
      id: 2n,
      subject: "generalKnowledge" as any,
      questionText: "How many continents are there on Earth?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 2n,
    },
    {
      id: 3n,
      subject: "generalKnowledge" as any,
      questionText: "Which is the largest ocean?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correctAnswer: 3n,
    },
    {
      id: 4n,
      subject: "generalKnowledge" as any,
      questionText: "What is the national animal of India?",
      options: ["Elephant", "Lion", "Tiger", "Peacock"],
      correctAnswer: 2n,
    },
    {
      id: 5n,
      subject: "generalKnowledge" as any,
      questionText: "Who invented the telephone?",
      options: [
        "Thomas Edison",
        "Nikola Tesla",
        "Alexander Graham Bell",
        "James Watt",
      ],
      correctAnswer: 2n,
    },
    {
      id: 6n,
      subject: "generalKnowledge" as any,
      questionText: "Which is the largest country by area?",
      options: ["China", "USA", "Canada", "Russia"],
      correctAnswer: 3n,
    },
    {
      id: 7n,
      subject: "generalKnowledge" as any,
      questionText: "What does UNESCO stand for?",
      options: [
        "United Nations Education Scientific Cultural Org.",
        "United Nations Environment Scientific Council Org.",
        "Union Nations Education Social Cultural Org.",
        "United Nations Energy Science Cultural Org.",
      ],
      correctAnswer: 0n,
    },
    {
      id: 8n,
      subject: "generalKnowledge" as any,
      questionText: "Which sport uses a shuttlecock?",
      options: ["Tennis", "Badminton", "Squash", "Volleyball"],
      correctAnswer: 1n,
    },
    {
      id: 9n,
      subject: "generalKnowledge" as any,
      questionText: "How many colors are in a rainbow?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 2n,
    },
    {
      id: 10n,
      subject: "generalKnowledge" as any,
      questionText: "Which gas is most abundant in Earth's atmosphere?",
      options: ["Oxygen", "Carbon Dioxide", "Argon", "Nitrogen"],
      correctAnswer: 3n,
    },
  ],
};
