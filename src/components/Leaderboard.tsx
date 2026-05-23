import React from 'react';
interface LeaderboardEntry {
  rank: number;
  username: string;
  teamName: string;
  points: number;
  weeklyPoints: number;
  avatar: string;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, username: 'FootballKing', teamName: 'Les Champions', points: 2450, weeklyPoints: 185, avatar: '👑' },
  { rank: 2, username: 'TacticalGenius', teamName: 'Dream Team FC', points: 2398, weeklyPoints: 172, avatar: '🧠' },
  { rank: 3, username: 'GoalMachine', teamName: 'Score Masters', points: 2367, weeklyPoints: 168, avatar: '⚽' },
  { rank: 4, username: 'DefenseFirst', teamName: 'Wall United', points: 2345, weeklyPoints: 156, avatar: '🛡️' },
  { rank: 5, username: 'MidMaestro', teamName: 'Control FC', points: 2289, weeklyPoints: 163, avatar: '🎯' },
  { rank: 6, username: 'SpeedDemon', teamName: 'Lightning Squad', points: 2267, weeklyPoints: 158, avatar: '⚡' },
  { rank: 7, username: 'StrategyPro', teamName: 'Tactique Total', points: 2234, weeklyPoints: 149, avatar: '📊' },
  { rank: 8, username: 'GoldenBoot', teamName: 'Strikers Elite', points: 2198, weeklyPoints: 171, avatar: '👟' },
  { rank: 9, username: 'CleanSheet', teamName: 'Zero Conceded', points: 2176, weeklyPoints: 142, avatar: '🧤' },
  { rank: 10, username: 'Playmaker', teamName: 'Assist Kings', points: 2145, weeklyPoints: 155, avatar: '🎨' },
  { rank: 11, username: 'PowerPlayer', teamName: 'Force FC', points: 2123, weeklyPoints: 147, avatar: '💪' },
  { rank: 12, username: 'SkillMaster', teamName: 'Tech United', points: 2098, weeklyPoints: 151, avatar: '✨' },
  { rank: 13, username: 'YouPlayer', teamName: 'Votre Équipe', points: 2067, weeklyPoints: 144, avatar: '🌟' },
];

export default function Leaderboard() {
  const yourRank = mockLeaderboard.find(entry => entry.username === 'YouPlayer');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-orange-500 rounded-xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <span className="text-4xl">🏆</span>
              Classement Général
            </h2>
            <p className="text-yellow-100">
              Comparez vos performances avec les meilleurs managers
            </p>
          </div>
          <div className="text-right">
            <div className="text-yellow-100 text-sm">Votre position</div>
            <div className="text-5xl font-bold">#{yourRank?.rank}</div>
          </div>
        </div>
      </div>

      {/* Your Stats */}
      {yourRank && (
        <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-6 text-white shadow-xl border-2 border-yellow-400">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl border-2 border-white/30">
                {yourRank.avatar}
              </div>
              <div>
                <div className="text-sm opacity-75">Votre équipe</div>
                <div className="text-2xl font-bold">{yourRank.teamName}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 text-right">
              <div>
                <div className="text-sm opacity-75">Total</div>
                <div className="text-2xl font-bold">{yourRank.points} pts</div>
              </div>
              <div>
                <div className="text-sm opacity-75">Cette semaine</div>
                <div className="text-2xl font-bold text-yellow-300">+{yourRank.weeklyPoints}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 items-end">
        {/* 2nd Place */}
        <div className="bg-gradient-to-b from-gray-400 to-gray-500 rounded-xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
          <div className="text-center mb-3">
            <div className="text-6xl mb-2">🥈</div>
            <div className="text-4xl font-bold">2</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">{mockLeaderboard[1].avatar}</div>
            <div className="font-bold text-lg">{mockLeaderboard[1].username}</div>
            <div className="text-sm opacity-75 mb-2">{mockLeaderboard[1].teamName}</div>
            <div className="text-2xl font-bold">{mockLeaderboard[1].points}</div>
            <div className="text-sm opacity-75">points</div>
          </div>
        </div>

        {/* 1st Place */}
        <div className="bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-xl p-6 text-white shadow-2xl transform hover:scale-105 transition-transform scale-110">
          <div className="text-center mb-3">
            <div className="text-7xl mb-2">👑</div>
            <div className="text-5xl font-bold">1</div>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">{mockLeaderboard[0].avatar}</div>
            <div className="font-bold text-xl">{mockLeaderboard[0].username}</div>
            <div className="text-sm opacity-75 mb-2">{mockLeaderboard[0].teamName}</div>
            <div className="text-3xl font-bold">{mockLeaderboard[0].points}</div>
            <div className="text-sm opacity-75">points</div>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="bg-gradient-to-b from-orange-600 to-orange-700 rounded-xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
          <div className="text-center mb-3">
            <div className="text-6xl mb-2">🥉</div>
            <div className="text-4xl font-bold">3</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">{mockLeaderboard[2].avatar}</div>
            <div className="font-bold text-lg">{mockLeaderboard[2].username}</div>
            <div className="text-sm opacity-75 mb-2">{mockLeaderboard[2].teamName}</div>
            <div className="text-2xl font-bold">{mockLeaderboard[2].points}</div>
            <div className="text-sm opacity-75">points</div>
          </div>
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
        <div className="bg-white/5 px-6 py-4 border-b border-white/10">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span>📊</span>
            Classement complet
          </h3>
        </div>
        <div className="divide-y divide-white/10">
          {mockLeaderboard.map((entry, index) => (
            <div
              key={entry.rank}
              className={`flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-all ${
                entry.username === 'YouPlayer' ? 'bg-green-500/20 border-l-4 border-green-500' : ''
              }`}
            >
              {/* Rank */}
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  entry.rank === 1 ? 'bg-yellow-500 text-white' :
                  entry.rank === 2 ? 'bg-gray-400 text-white' :
                  entry.rank === 3 ? 'bg-orange-600 text-white' :
                  'bg-white/10 text-white/60'
                }`}>
                  #{entry.rank}
                </div>

                {/* Avatar & Info */}
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl">
                    {entry.avatar}
                  </div>
                  <div>
                    <div className="text-white font-bold">
                      {entry.username}
                      {entry.username === 'YouPlayer' && (
                        <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">Vous</span>
                      )}
                    </div>
                    <div className="text-white/60 text-sm">{entry.teamName}</div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <div className="text-white/60 text-xs">Total</div>
                  <div className="text-white font-bold text-lg">{entry.points}</div>
                </div>
                <div className="text-right">
                  <div className="text-white/60 text-xs">Semaine</div>
                  <div className="text-green-400 font-bold">+{entry.weeklyPoints}</div>
                </div>
                {index < 3 && (
                  <div className="text-2xl">
                    {index === 0 ? '👑' : index === 1 ? '🥈' : '🥉'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">📈</span>
            <div className="text-white font-bold">Performance</div>
          </div>
          <div className="text-white/60 text-sm">
            Vous êtes dans le top {yourRank ? Math.round((yourRank.rank / mockLeaderboard.length) * 100) : 0}% des joueurs
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🎯</span>
            <div className="text-white font-bold">Objectif</div>
          </div>
          <div className="text-white/60 text-sm">
            {yourRank && yourRank.rank > 3 ? `Encore ${mockLeaderboard[2].points - yourRank.points} points pour le podium` : 'Vous êtes sur le podium!'}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">⚡</span>
            <div className="text-white font-bold">Tendance</div>
          </div>
          <div className="text-green-400 text-sm font-medium">
            ↗ En progression
          </div>
        </div>
      </div>
    </div>
  );
}
