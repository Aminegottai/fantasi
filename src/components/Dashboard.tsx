import React from 'react';
import { Player } from '../App';

interface DashboardProps {
  myTeam: Player[];
  budget: number;
}

export default function Dashboard({ myTeam, budget }: DashboardProps) {
  const totalPoints = myTeam.reduce((sum, player) => sum + player.points, 0);
  const teamValue = myTeam.reduce((sum, player) => sum + player.price, 0);
  const avgForm = myTeam.length > 0 
    ? myTeam.reduce((sum, player) => sum + player.form, 0) / myTeam.length 
    : 0;

  const positionCount = {
    GK: myTeam.filter(p => p.position === 'GK').length,
    DEF: myTeam.filter(p => p.position === 'DEF').length,
    MID: myTeam.filter(p => p.position === 'MID').length,
    ATT: myTeam.filter(p => p.position === 'ATT').length,
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-2xl">
        <h2 className="text-3xl font-bold mb-2">Bienvenue dans votre Fantasy League! 🎮</h2>
        <p className="text-green-100">
          Gérez votre équipe, suivez les performances et dominez le classement.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm font-medium">Points Totaux</span>
            <span className="text-2xl">🎯</span>
          </div>
          <div className="text-3xl font-bold text-white">{totalPoints}</div>
          <div className="text-green-300 text-sm mt-1">+{Math.floor(totalPoints * 0.12)} cette semaine</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm font-medium">Joueurs</span>
            <span className="text-2xl">👥</span>
          </div>
          <div className="text-3xl font-bold text-white">{myTeam.length}/11</div>
          <div className="text-yellow-300 text-sm mt-1">
            {11 - myTeam.length} places restantes
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm font-medium">Valeur Équipe</span>
            <span className="text-2xl">💰</span>
          </div>
          <div className="text-3xl font-bold text-white">{teamValue.toFixed(1)}M €</div>
          <div className="text-blue-300 text-sm mt-1">Budget: {budget.toFixed(1)}M €</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm font-medium">Forme Moyenne</span>
            <span className="text-2xl">📈</span>
          </div>
          <div className="text-3xl font-bold text-white">{avgForm.toFixed(1)}</div>
          <div className="text-purple-300 text-sm mt-1">
            {avgForm >= 7 ? 'Excellente' : avgForm >= 5 ? 'Bonne' : 'À améliorer'}
          </div>
        </div>
      </div>

      {/* Team Composition */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>📋</span>
          Composition de l'équipe
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
            <div className="text-blue-300 text-sm font-medium">Gardiens</div>
            <div className="text-2xl font-bold text-white mt-1">{positionCount.GK}</div>
            <div className="text-xs text-white/60 mt-1">Recommandé: 1</div>
          </div>
          <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/30">
            <div className="text-green-300 text-sm font-medium">Défenseurs</div>
            <div className="text-2xl font-bold text-white mt-1">{positionCount.DEF}</div>
            <div className="text-xs text-white/60 mt-1">Recommandé: 4</div>
          </div>
          <div className="bg-yellow-500/20 rounded-lg p-4 border border-yellow-500/30">
            <div className="text-yellow-300 text-sm font-medium">Milieux</div>
            <div className="text-2xl font-bold text-white mt-1">{positionCount.MID}</div>
            <div className="text-xs text-white/60 mt-1">Recommandé: 4</div>
          </div>
          <div className="bg-red-500/20 rounded-lg p-4 border border-red-500/30">
            <div className="text-red-300 text-sm font-medium">Attaquants</div>
            <div className="text-2xl font-bold text-white mt-1">{positionCount.ATT}</div>
            <div className="text-xs text-white/60 mt-1">Recommandé: 2</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>⚡</span>
          Actions rapides
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
            🔍 Rechercher des joueurs
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
            🔄 Transferts
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
            📊 Statistiques détaillées
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      {myTeam.length > 0 && (
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span>📰</span>
            Dernières performances
          </h3>
          <div className="space-y-3">
            {myTeam.slice(0, 5).map((player) => (
              <div key={player.id} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    {player.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-medium">{player.name}</div>
                    <div className="text-white/60 text-sm">{player.team} • {player.position}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold">{player.points} pts</div>
                  <div className="text-white/60 text-sm">Forme: {player.form}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
