/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: string;
  chapter: '4.1' | '4.2' | '4.3';
  questionNum: number;
  questionText: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  conceptArabic: string; // Brief Arabic description of the concept
  arabicExplanation: string; // Inspiring Arabic explanation of why this answer is correct
}

export interface UserProgress {
  chapterProgress: {
    '4.1': { completed: boolean; score: number; totalQuestions: number; answeredCount: number };
    '4.2': { completed: boolean; score: number; totalQuestions: number; answeredCount: number };
    '4.3': { completed: boolean; score: number; totalQuestions: number; answeredCount: number };
  };
  totalExp: number; // Encouraging gamified experience points
  currentStreak: number;
  wrongAnswersList: Array<{ questionId: string; selectedAnswer: string }>;
}
