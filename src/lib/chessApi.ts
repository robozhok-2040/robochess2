import { StudentActivity } from "@/types/studentActivity";

async function fetchChessComData(nickname: string, daysBack: number = 7): Promise<StudentActivity> {
  const now = Date.now();
  const last24h = now - 24 * 60 * 60 * 1000;
  const last7d = now - 7 * 24 * 60 * 60 * 1000;
  const last100d = now - 100 * 24 * 60 * 60 * 1000;

  // Fetch player profile and stats
  const [profile, stats] = await Promise.all([
    fetch(`https://api.chess.com/pub/player/${nickname}`).then((r) => r.json()),
    fetch(`https://api.chess.com/pub/player/${nickname}/stats`).then((r) => r.json()),
  ]);

  if (profile.error) {
    throw new Error(`Player not found: ${nickname}`);
  }

  // Get current ratings
  const blitzRating = stats?.chess_blitz?.last?.rating || 0;
  const rapidRating = stats?.chess_rapid?.last?.rating || 0;

  // Fetch recent games (last 100 days)
  const currentDate = new Date();
  const games: any[] = [];
  
  // Fetch last 4 months to cover 100 days
  for (let i = 0; i < 4; i++) {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() - i);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    
    try {
      const monthGames = await fetch(
        `https://api.chess.com/pub/player/${nickname}/games/${year}/${month}`
      ).then((r) => {
        if (r.ok) return r.json();
        return { games: [] };
      });
      
      if (monthGames?.games) {
        games.push(...monthGames.games);
      }
    } catch (e) {
      // Continue if month archive doesn't exist or times out
    }
  }

  // Filter and count games
  const blitzLast24h = games.filter(
    (g) =>
      g.time_class === "blitz" &&
      g.end_time * 1000 >= last24h
  ).length;

  const blitzLast7d = games.filter(
    (g) =>
      g.time_class === "blitz" &&
      g.end_time * 1000 >= last7d
  ).length;

  const blitzLast100d = games.filter(
    (g) =>
      g.time_class === "blitz" &&
      g.end_time * 1000 >= last100d
  ).length;

  const rapidLast24h = games.filter(
    (g) =>
      g.time_class === "rapid" &&
      g.end_time * 1000 >= last24h
  ).length;

  const rapidLast7d = games.filter(
    (g) =>
      g.time_class === "rapid" &&
      g.end_time * 1000 >= last7d
  ).length;

  const rapidLast100d = games.filter(
    (g) =>
      g.time_class === "rapid" &&
      g.end_time * 1000 >= last100d
  ).length;

  // Fetch puzzle stats (Chess.com doesn't have direct puzzle API, use daily puzzle count estimate)
  const puzzleRating = 0; // Chess.com doesn't expose puzzle rating easily
  const puzzlesSolved = stats?.tactics?.highest?.rating ? 1 : 0; // Placeholder

  return {
    platform: "chess.com",
    nickname,
    games: {
      blitz: {
        rating: blitzRating,
        last24h: blitzLast24h,
        last7d: blitzLast7d,
      },
      rapid: {
        rating: rapidRating,
        last24h: rapidLast24h,
        last7d: rapidLast7d,
      },
    },
    puzzles: {
      solved: puzzlesSolved,
      rating: puzzleRating,
    },
    lastUpdated: new Date().toISOString(),
  };
}

async function fetchLichessData(nickname: string, daysBack: number = 7): Promise<StudentActivity> {
  const now = Date.now();
  const last24h = now - 24 * 60 * 60 * 1000;
  const last7d = now - 7 * 24 * 60 * 60 * 1000;
  const last100d = now - 100 * 24 * 60 * 60 * 1000;

  // Fetch user profile
  const profile = await fetch(`https://lichess.org/api/user/${nickname}`).then((r) => {
    if (!r.ok) throw new Error(`Player not found: ${nickname}`);
    return r.json();
  });

  // Get current ratings
  const blitzRating = profile.perfs?.blitz?.rating || 0;
  const rapidRating = profile.perfs?.rapid?.rating || 0;
  const puzzleRating = profile.perfs?.puzzle?.rating || 0;

  // Fetch games since last 100 days
  const since = Math.floor(last100d / 1000);
  let games: any[] = [];
  
  try {
    const gamesResponse = await fetch(
      `https://lichess.org/api/games/user/${nickname}?since=${since}&max=1000&perfType=blitz,rapid`,
      {
        headers: {
          Accept: "application/x-ndjson",
        },
      }
    );

    if (gamesResponse.ok) {
      const gamesText = await gamesResponse.text();
      games = gamesText
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => {
          try {
            return JSON.parse(line);
          } catch {
            return null;
          }
        })
        .filter((g) => g !== null);
    }
  } catch (e) {
    // If games fetch fails, continue with empty array
  }

  // Count games by time control and time period
  let blitzLast24h = 0;
  let blitzLast7d = 0;
  let blitzLast100d = 0;
  let rapidLast24h = 0;
  let rapidLast7d = 0;
  let rapidLast100d = 0;

  games.forEach((game) => {
    const gameTime = game.createdAt || game.lastMoveAt;
    if (!gameTime) return;

    const gameTimestamp = new Date(gameTime).getTime();
    const isBlitz = game.speed === "blitz";
    const isRapid = game.speed === "rapid";

    if (isBlitz) {
      if (gameTimestamp >= last24h) blitzLast24h++;
      if (gameTimestamp >= last7d) blitzLast7d++;
      if (gameTimestamp >= last100d) blitzLast100d++;
    }

    if (isRapid) {
      if (gameTimestamp >= last24h) rapidLast24h++;
      if (gameTimestamp >= last7d) rapidLast7d++;
      if (gameTimestamp >= last100d) rapidLast100d++;
    }
  });

  // Fetch puzzle stats
  const puzzleStats = await fetch(`https://lichess.org/api/user/${nickname}/perf/puzzle`).then(
    (r) => (r.ok ? r.json() : { nb: 0 })
  );

  return {
    platform: "lichess",
    nickname,
    games: {
      blitz: {
        rating: blitzRating,
        last24h: blitzLast24h,
        last7d: blitzLast7d,
      },
      rapid: {
        rating: rapidRating,
        last24h: rapidLast24h,
        last7d: rapidLast7d,
      },
    },
    puzzles: {
      solved: puzzleStats.nb || 0,
      rating: puzzleRating,
    },
    lastUpdated: new Date().toISOString(),
  };
}

export async function fetchStudentData(
  nickname: string,
  platform: "chess.com" | "lichess"
): Promise<StudentActivity> {
  if (platform === "chess.com") {
    return fetchChessComData(nickname);
  } else {
    return fetchLichessData(nickname);
  }
}

export async function detectActivePlatform(nickname: string): Promise<{
  activePlatforms: StudentActivity[];
  chessCom: StudentActivity | null;
  lichess: StudentActivity | null;
}> {
  let chessCom: StudentActivity | null = null;
  let lichess: StudentActivity | null = null;

  // Try both platforms in parallel
  const [chessComResult, lichessResult] = await Promise.allSettled([
    fetchChessComData(nickname).catch(() => null),
    fetchLichessData(nickname).catch(() => null),
  ]);

  if (chessComResult.status === "fulfilled") {
    chessCom = chessComResult.value;
  }
  if (lichessResult.status === "fulfilled") {
    lichess = lichessResult.value;
  }

  // Determine if account is active (has games or puzzles in last 100 days)
  // Since we fetch games for last 100 days, we use 7d data as indicator of activity
  const isActive = (data: StudentActivity | null): boolean => {
    if (!data) return false;
    // Has games in last 7 days OR has puzzles solved
    const hasRecentGames = data.games.blitz.last7d > 0 || data.games.rapid.last7d > 0;
    const hasPuzzles = data.puzzles.solved > 0;
    return hasRecentGames || hasPuzzles;
  };

  // Collect all active platforms independently
  const activePlatforms: StudentActivity[] = [];
  
  if (isActive(chessCom)) {
    activePlatforms.push(chessCom!);
  }
  
  if (isActive(lichess)) {
    activePlatforms.push(lichess!);
  }

  return { activePlatforms, chessCom, lichess };
}

