export interface Rider {
  number: number;
  name: string;
  pref: string;
  age: number;
  rank: string; // S1, S2, A1, A2, B1
  score: number; // 競走得点
  style: string; // 脚質
  sRate: number; // S率
  bRate: number; // B率
  escape: number; // 逃
  capture: number; // 捲
  diff: number; // 差
  mark: number; // マーク
  recentResults: string; // 直近成績 e.g. "1-2-1-3-2"
  lineNumber: number; // ライン番号 (1,2,3...)
}

export interface Line {
  lineNumber: number;
  riders: number[]; // 車番
  description: string;
  region: string;
}

export interface OddsEntry {
  combination: string; // e.g. "1-2-3"
  odds: number;
}

export interface RaceInfo {
  raceName: string;
  venue: string;
  raceNumber: number;
  grade: string;
  distance: number;
  riders: Rider[];
  lines: Line[];
  odds: OddsEntry[];
}

export interface Prediction {
  flowAnalysis: string; // 展開予想
  leader: string; // 逃げ
  catcher: string; // 捲り
  bankFighter: string; // 番手
  lineResult: string; // ライン決着予想

  honmei: { number: number; name: string; reason: string }; // ◎
  taikou: { number: number; name: string; reason: string }; // ○
  sankaku: { number: number; name: string; reason: string }; // ▲
  delta: { number: number; name: string; reason: string }; // △
  star: { number: number; name: string; reason: string }; // ☆

  honsen: string[]; // 本線6点
  taikouBets: string[]; // 対抗4点
  穴: string[]; // 穴2点

  dangerousPopular: { number: number; name: string; reason: string }[];
  valuePick: { combination: string; reason: string; estimatedOdds: number }[];

  comment: string;
  bettingAdvice: string;
}

export interface PredictionResponse {
  raceInfo: RaceInfo;
  prediction: Prediction;
}
