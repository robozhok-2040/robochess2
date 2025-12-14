export type StudentActivity = {
  platform: "chess.com" | "lichess";
  nickname: string;

  games: {
    blitz: {
      rating: number;
      last24h: number;
      last7d: number;
    };
    rapid: {
      rating: number;
      last24h: number;
      last7d: number;
    };
  };

  puzzles: {
    solved: number;
    rating: number;
  };

  lastUpdated: string;
};

