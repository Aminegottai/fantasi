import React, { useEffect, useState } from 'react';
import { Player } from '../App';
import { playersAPI } from '../services/api';

interface PlayersProps {
  addToTeam: (player: Player) => void;
  myTeam: Player[];
  league?: string;
}

export default function Players({ addToTeam, myTeam, league }: PlayersProps) {
  const [selectedPosition, setSelectedPosition] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'points' | 'price' | 'form'>('points');
  const [searchTerm, setSearchTerm] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;

    const loadPlayers = async () => {
      setLoading(true);
      setLoadError('');

      try {
        const data = await playersAPI.getAll(league);
        if (!active) {
          return;
        }

        setPlayers(
          data.map((player) => ({
            ...player,
            image: player.image || '⚽',
          }))
        );
      } catch (error: any) {
        if (!active) {
          return;
        }

        setLoadError(error?.message || 'Impossible de charger les joueurs');
        setPlayers([]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPlayers();

    return () => {
      active = false;
    };
  }, [league]);

  const filteredPlayers = players
    .filter(player => {
      const matchesPosition = selectedPosition === 'ALL' || player.position === selectedPosition;
      const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           player.team.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesPosition && matchesSearch;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const positions = [
    { value: 'ALL', label: 'Tous', icon: '👥' },
    { value: 'GK', label: 'Gardiens', icon: '🧤' },
    { value: 'DEF', label: 'Défenseurs', icon: '🛡️' },
    { value: 'MID', label: 'Milieux', icon: '⚡' },
    { value: 'ATT', label: 'Attaquants', icon: '⚽' },
  ];

  const getPositionColor = (position: string) => {
    switch (position) {
      case 'GK': return 'bg-blue-500/20 border-blue-500/50 text-blue-300';
      case 'DEF': return 'bg-green-500/20 border-green-500/50 text-green-300';
      case 'MID': return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300';
      case 'ATT': return 'bg-red-500/20 border-red-500/50 text-red-300';
      default: return 'bg-white/20 border-white/50 text-white';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span>🌟</span>
          Recruter des joueurs
        </h2>
        
        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Rechercher un joueur ou une équipe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {positions.map(pos => (
            <button
              key={pos.value}
              onClick={() => setSelectedPosition(pos.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedPosition === pos.value
                  ? 'bg-green-500 text-white'
                  : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
              }`}
            >
              <span className="mr-2">{pos.icon}</span>
              {pos.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex gap-2">
          <span className="text-white/60 text-sm py-2">Trier par:</span>
          {[
            { value: 'points', label: 'Points' },
            { value: 'price', label: 'Prix' },
            { value: 'form', label: 'Forme' }
          ].map(sort => (
            <button
              key={sort.value}
              onClick={() => setSortBy(sort.value as 'points' | 'price' | 'form')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                sortBy === sort.value
                  ? 'bg-white text-green-900'
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              }`}
            >
              {sort.label}
            </button>
          ))}
        </div>
      </div>

      {/* Players Grid */}
      {loading && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4 animate-pulse">⏳</div>
          <h3 className="text-xl font-bold text-white mb-2">Chargement des joueurs</h3>
          <p className="text-white/60">Récupération des données de la ligue en cours...</p>
        </div>
      )}

      {!loading && loadError && (
        <div className="text-center py-12 bg-red-500/10 border border-red-500/30 rounded-xl">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-white mb-2">Erreur de chargement</h3>
          <p className="text-red-300">{loadError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {!loading && !loadError && filteredPlayers.map(player => {
          const isInTeam = myTeam.some(p => p.id === player.id);
          
          return (
            <div
              key={player.id}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 hover:border-green-500/50 transition-all group"
            >
              {/* Player Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl">
                    {player.image}
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{player.name}</h3>
                    <p className="text-white/60 text-sm">{player.team}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-bold border ${getPositionColor(player.position)}`}>
                  {player.position}
                </span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <div className="text-white/60 text-xs">Points</div>
                  <div className="text-white font-bold">{player.points}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <div className="text-white/60 text-xs">Prix</div>
                  <div className="text-yellow-400 font-bold">{player.price}M</div>
                </div>
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <div className="text-white/60 text-xs">Forme</div>
                  <div className="text-green-400 font-bold">{player.form}</div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => addToTeam(player)}
                disabled={isInTeam}
                className={`w-full py-2 rounded-lg font-medium transition-all ${
                  isInTeam
                    ? 'bg-white/5 text-white/40 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {isInTeam ? '✓ Dans l\'équipe' : '+ Ajouter à l\'équipe'}
              </button>
            </div>
          );
        })}
      </div>

      {!loading && !loadError && filteredPlayers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-white mb-2">Aucun joueur trouvé</h3>
          <p className="text-white/60">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
}
