import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    id: Principal;
    name: string;
    score: bigint;
}
export interface Question {
    id: bigint;
    subject: Subject;
    correctAnswer: bigint;
    questionText: string;
    options: Array<string>;
}
export enum Subject {
    math = "math",
    history = "history",
    generalKnowledge = "generalKnowledge",
    english = "english",
    science = "science"
}
export interface backendInterface {
    addQuestionInternal(subject: Subject, questionText: string, options: Array<string>, correctAnswer: bigint): Promise<void>;
    getLeaderboard(): Promise<Array<Player>>;
    getQuestionsBySubject(subject: Subject): Promise<Array<Question>>;
    startGame(playerNames: Array<string>, subject: Subject): Promise<void>;
    submitAnswer(answer: bigint): Promise<boolean>;
}
