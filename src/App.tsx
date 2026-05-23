import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Players from './components/Players';
import MyTeam from './components/MyTeam';
import Leaderboard from './components/Leaderboard';
import AuthPage from './components/Auth/AuthPage';

type Tab = 'dashboard' | 'players' | 'myteam' | 'leaderboard';

export interface Player {
  id: number;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'ATT';
  team: string;
  price: number;
  points: number;
  form: number;
  image: string;
}

interface User {
  id: number;
  username: string;
  email?: string;
  teamName?: string;
  selectedLeague?: string;
  budget?: number;
  totalPoints?: number;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [myTeam, setMyTeam] = useState<Player[]>([]);
  const [budget, setBudget] = useState(100);

  useEffect(() => {
    const savedUser = localStorage.getItem('fantasyUser');
    const savedTeam = localStorage.getItem('fantasyTeam');
    const savedBudget = localStorage.getItem('fantasyBudget');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedTeam) setMyTeam(JSON.parse(savedTeam));
    if (savedBudget) setBudget(parseFloat(savedBudget));
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('fantasyTeam', JSON.stringify(myTeam));
      localStorage.setItem('fantasyBudget', budget.toString());
    }
  }, [myTeam, budget, user]);

  const handleAuth = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    localStorage.setItem('fantasyUser', JSON.stringify(authenticatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    setMyTeam([]);
    setBudget(100);
    localStorage.removeItem('fantasyUser');
    localStorage.removeItem('fantasyTeam');
    localStorage.removeItem('fantasyBudget');
  };

  const addToTeam = (player: Player) => {
    if (myTeam.length >= 11) {
      alert('Votre équipe est complète (11 joueurs maximum)');
      return;
    }
    if (myTeam.find(p => p.id === player.id)) {
      alert('Ce joueur est déjà dans votre équipe');
      return;
    }
    if (budget < player.price) {
      alert('Budget insuffisant');
      return;
    }
    setMyTeam([...myTeam, player]);
    setBudget(budget - player.price);
  };

  const removeFromTeam = (playerId: number) => {
    const player = myTeam.find(p => p.id === playerId);
    if (player) {
      setMyTeam(myTeam.filter(p => p.id !== playerId));
      setBudget(budget + player.price);
    }
  };

  if (!user) {
    return <AuthPage onAuth={handleAuth} />;
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* BACKGROUNDS ULTRA STYLISÉS */}
      <div className="fixed inset-0 pitch-pattern opacity-30"></div>
      <div className="fixed inset-0 hexagon-pattern opacity-20"></div>
      <div className="fixed inset-0 bg-gradient-to-br from-green-950/20 via-black to-emerald-950/20"></div>
      <div className="stadium-lights"></div>
      <div className="fixed inset-0 stripe-animate opacity-20"></div>
      <div className="fixed inset-0 goal-net opacity-10"></div>
      
      {/* Particules flottantes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full particle opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Header ULTRA STYLISÉ */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-2xl border-b-2 border-green-500/30 scan-line spotlight-sweep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between h-20 border-b border-green-500/10">
            {/* Logo avec effets 3D */}
            <div className="flex items-center gap-4">
              <div className="relative float-3d">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-yellow-500 rounded-xl blur-xl opacity-75 neon-flicker"></div>
                <div className="relative bg-gradient-to-br from-green-600 via-green-500 to-emerald-500 p-2.5 rounded-xl glow-green trophy-shine ball-bounce">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" fill="currentColor"/>
                    <path d="M12 2L14 8L20 8L15 12L17 18L12 14L7 18L9 12L4 8L10 8Z" fill="black" opacity="0.3"/>
                  </svg>
                </div>
              </div>
              <div className="holographic p-2 rounded-lg">
                <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-green-400 text-glow-green tracking-wider neon-flicker">
                  FANTASY LEAGUE
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-700"></div>
                  </div>
                  <p className="text-xs text-green-400/80 font-bold uppercase tracking-widest">{user.teamName || 'Votre équipe'}</p>
                </div>
              </div>
            </div>

            {/* Right Section avec animations */}
            <div className="flex items-center gap-3">
              {/* Budget animé */}
              <div className="stadium-card px-6 py-3 hidden sm:block spotlight-sweep">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center glow-yellow ball-bounce">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div>
                    <p className="text-xs text-yellow-400/70 font-bold uppercase tracking-wider flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></span>
                      Budget Live
                    </p>
                    <p className="score-display text-2xl bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent count-animation">
                      {budget.toFixed(1)}M
                    </p>
                  </div>
                </div>
              </div>

              {/* User avec hologramme */}
              <div className="flex items-center gap-2 football-card px-4 py-2 holographic">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center font-black text-white text-lg glow-green pulse-ring">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-black text-green-400 uppercase flex items-center gap-1">
                    {user.username}
                    <span className="text-yellow-400 text-xs">⭐</span>
                  </p>
                  <p className="text-xs text-green-500/60 font-bold">Manager Pro</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-red-500/20 rounded-lg transition-all ml-2 vibrate"
                  title="Déconnexion"
                >
                  <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Navigation avec effets rainbow */}
          <div className="flex gap-1 -mb-px overflow-x-auto no-scrollbar py-2">
            {[
              { id: 'dashboard', label: 'DASHBOARD', icon: '📊', color: 'from-blue-500 to-cyan-500' },
              { id: 'players', label: 'JOUEURS', icon: '⚽', color: 'from-green-500 to-emerald-500' },
              { id: 'myteam', label: 'MON ÉQUIPE', icon: '🏆', color: 'from-yellow-500 to-orange-500', badge: myTeam.length },
              { id: 'leaderboard', label: 'CLASSEMENT', icon: '👑', color: 'from-purple-500 to-pink-500' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`relative flex items-center gap-2 px-6 py-3 font-black text-sm whitespace-nowrap transition-all rounded-t-xl uppercase tracking-wider group ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-lg zoom-celebration`
                    : 'text-green-500/60 hover:text-green-400 hover:bg-green-500/5'
                }`}
              >
                {activeTab === tab.id && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent spotlight-sweep"></div>
                    <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 via-yellow-500/20 to-green-500/20 rounded-t-xl blur opacity-50 rainbow-trail"></div>
                  </>
                )}
                <span className={`text-xl ${activeTab === tab.id ? 'stadium-wave' : ''}`}>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && tab.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-black w-6 h-6 rounded-full flex items-center justify-center pulse-green firework">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content avec scan line */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scan-line">
        {activeTab === 'dashboard' && <Dashboard myTeam={myTeam} budget={budget} />}
        {activeTab === 'players' && <Players addToTeam={addToTeam} myTeam={myTeam} league={user.selectedLeague} />}
        {activeTab === 'myteam' && <MyTeam myTeam={myTeam} removeFromTeam={removeFromTeam} budget={budget} />}
        {activeTab === 'leaderboard' && <Leaderboard />}
      </main>

      {/* Footer Stadium avec animation */}
      <div className="fixed bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-600 via-yellow-500 to-green-600 opacity-60 rainbow-trail"></div>
    </div>
  );
}

export default App;
