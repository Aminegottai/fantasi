import React from 'react';
import { Player } from '../App';

interface MyTeamProps {
  myTeam: Player[];
  removeFromTeam: (playerId: number) => void;
  budget: number;
}

export default function MyTeam({ myTeam, removeFromTeam, budget }: MyTeamProps) {
  const totalValue = myTeam.reduce((sum, p) => sum + p.price, 0);
  const totalPoints = myTeam.reduce((sum, p) => sum + p.points, 0);

  const playersByPosition = {
    GK: myTeam.filter(p => p.position === 'GK'),
    DEF: myTeam.filter(p => p.position === 'DEF'),
    MID: myTeam.filter(p => p.position === 'MID'),
    ATT: myTeam.filter(p => p.position === 'ATT'),
  };

  const getPositionStyle = (position: string) => {
    switch (position) {
      case 'GK': return 'from-blue-600 to-blue-700';
      case 'DEF': return 'from-green-600 to-green-700';
      case 'MID': return 'from-yellow-600 to-yellow-700';
      case 'ATT': return 'from-red-600 to-red-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  if (myTeam.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-12 border border-white/20 text-center">
        <div className="text-6xl mb-4">⚽</div>
        <h2 className="text-2xl font-bold text-white mb-2">Votre équipe est vide</h2>
        <p className="text-white/60 mb-6">Commencez à recruter des joueurs pour construire votre équipe de rêve!</p>
        <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors">
          🔍 Voir les joueurs disponibles
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium opacity-90">Valeur totale</span>
            <span className="text-2xl">💰</span>
          </div>
          <div className="text-3xl font-bold">{totalValue.toFixed(1)}M €</div>
          <div className="text-sm opacity-75 mt-1">Budget restant: {budget.toFixed(1)}M €</div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium opacity-90">Points totaux</span>
            <span className="text-2xl">🎯</span>
          </div>
          <div className="text-3xl font-bold">{totalPoints}</div>
          <div className="text-sm opacity-75 mt-1">Moyenne: {(totalPoints / myTeam.length).toFixed(1)}/joueur</div>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium opacity-90">Joueurs</span>
            <span className="text-2xl">👥</span>
          </div>
          <div className="text-3xl font-bold">{myTeam.length}/11</div>
          <div className="text-sm opacity-75 mt-1">
            {myTeam.length === 11 ? 'Équipe complète ✓' : `${11 - myTeam.length} places restantes`}
          </div>
        </div>
      </div>

      {/* Football Field */}
      <div className="bg-gradient-to-b from-green-700 via-green-600 to-green-700 rounded-xl p-8 border-4 border-white/20 shadow-2xl relative overflow-hidden">
        {/* Field lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/2 w-px h-full bg-white"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="relative space-y-8">
          {/* Attackers */}
          {playersByPosition.ATT.length > 0 && (
            <div className="flex justify-center gap-4">
              {playersByPosition.ATT.map(player => (
                <PlayerCard key={player.id} player={player} removeFromTeam={removeFromTeam} position="ATT" />
              ))}
            </div>
          )}

          {/* Midfielders */}
          {playersByPosition.MID.length > 0 && (
            <div className="flex justify-center gap-4 flex-wrap">
              {playersByPosition.MID.map(player => (
                <PlayerCard key={player.id} player={player} removeFromTeam={removeFromTeam} position="MID" />
              ))}
            </div>
          )}

          {/* Defenders */}
          {playersByPosition.DEF.length > 0 && (
            <div className="flex justify-center gap-4 flex-wrap">
              {playersByPosition.DEF.map(player => (
                <PlayerCard key={player.id} player={player} removeFromTeam={removeFromTeam} position="DEF" />
              ))}
            </div>
          )}

          {/* Goalkeeper */}
          {playersByPosition.GK.length > 0 && (
            <div className="flex justify-center gap-4">
              {playersByPosition.GK.map(player => (
                <PlayerCard key={player.id} player={player} removeFromTeam={removeFromTeam} position="GK" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Players List */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>📋</span>
          Liste complète de l'équipe
        </h3>
        <div className="space-y-2">
          {myTeam.map(player => (
            <div
              key={player.id}
              className="flex items-center justify-between bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${getPositionStyle(player.position)} rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                  {player.image}
                </div>
                <div>
                  <div className="text-white font-bold">{player.name}</div>
                  <div className="text-white/60 text-sm">{player.team} • {player.position}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-yellow-400 font-bold">{player.price}M €</div>
                  <div className="text-green-400 text-sm">{player.points} pts</div>
                </div>
                <button
                  onClick={() => removeFromTeam(player.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Retirer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlayerCard({ player, removeFromTeam, position }: { player: Player; removeFromTeam: (id: number) => void; position: string }) {
  const getPositionStyle = (pos: string) => {
    switch (pos) {
      case 'GK': return 'from-blue-600 to-blue-700';
      case 'DEF': return 'from-green-600 to-green-700';
      case 'MID': return 'from-yellow-600 to-yellow-700';
      case 'ATT': return 'from-red-600 to-red-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  return (
    <div className="group relative">
      <div className={`w-20 h-20 bg-gradient-to-br ${getPositionStyle(position)} rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-2xl border-4 border-white/30 cursor-pointer hover:scale-110 transition-transform`}>
        {player.image}
      </div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <div className="bg-black/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
          {player.name.split(' ').pop()}
        </div>
      </div>
      <button
        onClick={() => removeFromTeam(player.id)}
        className="absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
      >
        ×
      </button>
    </div>
  );
}
