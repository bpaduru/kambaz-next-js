export type Question = {
    _id: string;
    quiz: string;
    type: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_BLANK";
    title: string;
    points: number;
    question: string;
    choices: { text: string; correct: boolean }[];
    trueFalseAnswer: boolean;
    possibleAnswers: string[];
    editing?: boolean;
};