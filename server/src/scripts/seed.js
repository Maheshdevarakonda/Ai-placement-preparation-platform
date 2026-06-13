require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Company = require('../models/Company');
const DSAProgress = require('../models/DSAProgress');

const companies = [
  {
    name: 'Google', slug: 'google', logo: '🔵', difficulty: 'very-hard', avgPackage: '₹45-60 LPA',
    description: 'Google interviews focus heavily on algorithms, system design, and Googleyness.',
    interviewRounds: ['Online Assessment', 'Phone Screen', 'Onsite (4-5 rounds)'],
    frequentlyAskedTopics: ['Dynamic Programming', 'Graphs', 'System Design', 'Behavioral'],
    questions: [
      { title: 'Two Sum Variant', type: 'dsa', difficulty: 'medium', frequency: 'very-high', description: 'Find pairs with given sum in sorted array', tags: ['arrays', 'two-pointers'] },
      { title: 'Design Google Search Autocomplete', type: 'system-design', difficulty: 'hard', frequency: 'high', description: 'Design a search autocomplete system', tags: ['system-design'] },
      { title: 'Tell me about a challenging project', type: 'behavioral', difficulty: 'medium', frequency: 'very-high', description: 'Behavioral question about projects', tags: ['behavioral'] },
      { title: 'LRU Cache Implementation', type: 'dsa', difficulty: 'medium', frequency: 'very-high', description: 'Design and implement LRU cache', tags: ['design', 'hash-map'] },
      { title: 'Merge K Sorted Lists', type: 'dsa', difficulty: 'hard', frequency: 'high', description: 'Merge k sorted linked lists', tags: ['heap', 'linked-list'] },
    ],
    experiences: [
      { role: 'SDE-1', year: 2025, rounds: 5, outcome: 'Selected', experience: 'OA had 2 medium-hard problems. Onsite had 2 coding, 1 system design, 1 behavioral.', rating: 5, tips: ['Practice Google-style problems', 'Know your projects deeply'] },
    ],
  },
  {
    name: 'Microsoft', slug: 'microsoft', logo: '🟦', difficulty: 'hard', avgPackage: '₹40-55 LPA',
    description: 'Microsoft focuses on problem-solving, OOP design, and collaboration skills.',
    interviewRounds: ['Online Assessment', 'Phone Screen', 'Virtual Onsite (4 rounds)'],
    frequentlyAskedTopics: ['Arrays', 'Trees', 'OOP Design', 'Behavioral'],
    questions: [
      { title: 'Reverse Linked List', type: 'dsa', difficulty: 'easy', frequency: 'very-high', description: 'Reverse a singly linked list', tags: ['linked-list'] },
      { title: 'Design Excel Spreadsheet', type: 'system-design', difficulty: 'hard', frequency: 'medium', description: 'Design spreadsheet with formulas', tags: ['design'] },
      { title: 'Why Microsoft?', type: 'hr', difficulty: 'easy', frequency: 'very-high', description: 'Motivation and culture fit', tags: ['hr'] },
      { title: 'Binary Tree Level Order', type: 'dsa', difficulty: 'medium', frequency: 'high', description: 'Level order traversal', tags: ['trees', 'bfs'] },
    ],
    experiences: [{ role: 'SDE', year: 2025, rounds: 4, outcome: 'Selected', experience: 'Friendly interviewers. Focus on clean code and communication.', rating: 4, tips: ['Explain your thought process clearly'] }],
  },
  {
    name: 'Amazon', slug: 'amazon', logo: '🟠', difficulty: 'hard', avgPackage: '₹35-50 LPA',
    description: 'Amazon uses Leadership Principles heavily alongside technical rounds.',
    interviewRounds: ['Online Assessment', 'Phone Screen', 'Loop (4-5 rounds)'],
    frequentlyAskedTopics: ['Leadership Principles', 'Arrays', 'Trees', 'System Design'],
    questions: [
      { title: 'Number of Islands', type: 'dsa', difficulty: 'medium', frequency: 'very-high', description: 'Count islands in 2D grid', tags: ['graphs', 'dfs'] },
      { title: 'Design Parking Lot', type: 'system-design', difficulty: 'medium', frequency: 'high', description: 'OOP design question', tags: ['design', 'oop'] },
      { title: 'Customer Obsession Example', type: 'behavioral', difficulty: 'medium', frequency: 'very-high', description: 'LP-based behavioral question', tags: ['leadership-principles'] },
    ],
    experiences: [{ role: 'SDE-1', year: 2025, rounds: 5, outcome: 'Selected', experience: 'Every round had LP questions. Prepare STAR format stories.', rating: 4, tips: ['Memorize all 16 Leadership Principles'] }],
  },
  {
    name: 'Adobe', slug: 'adobe', logo: '🔴', difficulty: 'medium', avgPackage: '₹30-42 LPA',
    description: 'Adobe interviews blend DSA, CS fundamentals, and project discussions.',
    interviewRounds: ['Online Test', 'Technical Round 1', 'Technical Round 2', 'HR Round'],
    frequentlyAskedTopics: ['Arrays', 'Strings', 'OS', 'DBMS'],
    questions: [
      { title: 'Longest Substring Without Repeating', type: 'dsa', difficulty: 'medium', frequency: 'high', description: 'Sliding window problem', tags: ['strings', 'sliding-window'] },
      { title: 'Explain Virtual Memory', type: 'technical', difficulty: 'medium', frequency: 'high', description: 'OS fundamentals', tags: ['os'] },
    ],
    experiences: [{ role: 'MTS', year: 2024, rounds: 4, outcome: 'Selected', experience: 'Good focus on CS fundamentals alongside coding.', rating: 4, tips: ['Revise OS and DBMS'] }],
  },
  {
    name: 'Atlassian', slug: 'atlassian', logo: '🔷', difficulty: 'hard', avgPackage: '₹38-52 LPA',
    description: 'Atlassian values craft, collaboration, and values-based hiring.',
    interviewRounds: ['Coding Challenge', 'Values Interview', 'Technical Deep Dive', 'Craft Interview'],
    frequentlyAskedTopics: ['System Design', 'DSA', 'Values', 'Collaboration'],
    questions: [
      { title: 'Design Jira Board', type: 'system-design', difficulty: 'hard', frequency: 'high', description: 'Design project management tool', tags: ['system-design'] },
      { title: 'Valid Parentheses', type: 'dsa', difficulty: 'easy', frequency: 'high', description: 'Stack-based validation', tags: ['stack'] },
    ],
    experiences: [{ role: 'Graduate SWE', year: 2025, rounds: 4, outcome: 'Selected', experience: 'Values round is unique. Be authentic about teamwork.', rating: 5, tips: ['Research Atlassian values'] }],
  },
  {
    name: 'Walmart', slug: 'walmart', logo: '🟡', difficulty: 'medium', avgPackage: '₹28-38 LPA',
    description: 'Walmart Global Tech focuses on scalable systems and practical problem solving.',
    interviewRounds: ['Online Assessment', 'Technical Round', 'Manager Round', 'HR Round'],
    frequentlyAskedTopics: ['Arrays', 'Hash Maps', 'System Design', 'SQL'],
    questions: [
      { title: 'Top K Frequent Elements', type: 'dsa', difficulty: 'medium', frequency: 'high', description: 'Find k most frequent elements', tags: ['heap', 'hash-map'] },
      { title: 'Design Inventory System', type: 'system-design', difficulty: 'medium', frequency: 'medium', description: 'Retail inventory management', tags: ['system-design'] },
    ],
    experiences: [{ role: 'Software Engineer', year: 2024, rounds: 4, outcome: 'Selected', experience: 'Practical problems related to e-commerce scale.', rating: 4, tips: ['Know basic system design patterns'] }],
  },
  {
    name: 'Goldman Sachs', slug: 'goldman-sachs', logo: '🟤', difficulty: 'hard', avgPackage: '₹35-48 LPA',
    description: 'GS interviews test quantitative skills, coding, and financial domain knowledge.',
    interviewRounds: ['HackerRank Test', 'CoderPad Round', 'Superday (3-4 rounds)'],
    frequentlyAskedTopics: ['Math', 'Probability', 'DSA', 'System Design'],
    questions: [
      { title: 'Best Time to Buy and Sell Stock', type: 'dsa', difficulty: 'easy', frequency: 'very-high', description: 'Classic trading problem', tags: ['arrays', 'dp'] },
      { title: 'Design Trading System', type: 'system-design', difficulty: 'hard', frequency: 'high', description: 'Low-latency trading platform', tags: ['system-design', 'finance'] },
      { title: 'Probability of Dice Rolls', type: 'technical', difficulty: 'medium', frequency: 'high', description: 'Quantitative reasoning', tags: ['math', 'probability'] },
    ],
    experiences: [{ role: 'Analyst/Engineer', year: 2025, rounds: 4, outcome: 'Selected', experience: 'Heavy on math and probability. Practice quant questions.', rating: 4, tips: ['Brush up probability and statistics'] }],
  },
];

const generateSheetProblems = (prefix, count, topics) => {
  const difficulties = ['easy', 'medium', 'hard'];
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    title: `${prefix} Problem ${i + 1}`,
    topic: topics[i % topics.length],
    difficulty: difficulties[i % 3],
    completed: false,
  }));
};

const seed = async () => {
  await connectDB();
  console.log('Seeding database...');

  await Company.deleteMany({});
  await Company.insertMany(companies);
  console.log(`Seeded ${companies.length} companies`);

  let admin = await User.findOne({ email: 'admin@placementprep.com' });
  if (!admin) {
    admin = await User.create({
      name: 'Admin User',
      email: 'admin@placementprep.com',
      password: 'admin123',
      role: 'admin',
      isVerified: true,
    });
    console.log('Created admin user: admin@placementprep.com / admin123');
  }

  let demo = await User.findOne({ email: 'demo@placementprep.com' });
  if (!demo) {
    demo = await User.create({
      name: 'Demo Student',
      email: 'demo@placementprep.com',
      password: 'demo123',
      isVerified: true,
      gamification: { xp: 1250, level: 3, streak: 5 },
      stats: { atsScore: 78, dsaProgress: 35, interviewReadiness: 72, resumeStrength: 80, weeklyGoalsCompleted: 4 },
    });

    await DSAProgress.create({
      user: demo._id,
      sheets: {
        striverSDE: { completed: 45, total: 191, problems: generateSheetProblems('striver', 30, ['arrays', 'strings', 'trees', 'graphs', 'dp']) },
        blind75: { completed: 28, total: 75, problems: generateSheetProblems('blind', 25, ['arrays', 'strings', 'linkedLists', 'trees']) },
        leetcode: { completed: 60, total: 150, problems: generateSheetProblems('lc', 25, ['arrays', 'strings', 'trees', 'graphs']) },
      },
      topics: {
        arrays: { solved: 12, total: 25, easy: 5, medium: 5, hard: 2 },
        strings: { solved: 8, total: 20, easy: 4, medium: 3, hard: 1 },
        linkedLists: { solved: 5, total: 15, easy: 3, medium: 2, hard: 0 },
        trees: { solved: 7, total: 20, easy: 3, medium: 3, hard: 1 },
        graphs: { solved: 4, total: 18, easy: 1, medium: 2, hard: 1 },
        dynamicProgramming: { solved: 3, total: 22, easy: 1, medium: 1, hard: 1 },
      },
      dailyStreak: 5,
      longestStreak: 12,
    });
    console.log('Created demo user: demo@placementprep.com / demo123');
  }

  console.log('Seeding complete!');
  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
