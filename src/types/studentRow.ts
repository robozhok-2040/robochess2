export type StudentRow = {
  nickname: string;
  platform: "chess.com" | "lichess";

  games: {
    blitz7d: number;
    rapid7d: number;
    blitzRating: number;
    rapidRating: number;
  };

  puzzles: {
    solved: number;
    rating: number;
  };

  homework: null;
};

