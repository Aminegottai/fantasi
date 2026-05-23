import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import '../../ultra-style.css';
import { authAPI, fantasyAPI } from '../../services/api';

interface AuthPageProps {
  onAuth: (user: { id: number; username: string; email?: string; teamName?: string; selectedLeague?: string; budget?: number; totalPoints?: number }) => void;
}

export default function AuthPage({ onAuth }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (username: string, password: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await authAPI.login({ username, password });
      onAuth(response.user);
    } catch (err: any) {
      setError(err?.message || 'Connexion impossible');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (username: string, email: string, password: string, teamName: string, selectedLeague: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await authAPI.register({ username, email, password, teamName, selectedLeague });
      const updatedUser = response.user.selectedLeague
        ? response.user
        : await fantasyAPI.chooseLeague(response.user.id, selectedLeague);
      onAuth(updatedUser);
    } catch (err: any) {
      setError(err?.message || 'Création du compte impossible');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page min-h-screen relative overflow-hidden flex items-center justify-center p-4" style={{ background: '#060d1a' }}>
      {/* Stadium Field Background */}
      <div className="fixed inset-0 pitch-pattern opacity-20"></div>
      <div className="fixed inset-0 bg-gradient-to-br from-green-950/30 via-black to-emerald-950/30"></div>
      
      {/* Stadium Lights */}
      <div className="fixed inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Animated Field Lines */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
        <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>
      </div>

      {/* Floating Balls */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl opacity-5 animate-bounce">⚽</div>
        <div className="absolute top-40 right-20 text-7xl opacity-5 animate-bounce delay-300">⚽</div>
        <div className="absolute bottom-32 left-1/4 text-5xl opacity-5 animate-bounce delay-700">⚽</div>
        <div className="absolute bottom-20 right-1/3 text-6xl opacity-5 animate-bounce delay-500">⚽</div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Stadium Info */}
          <div className="hidden lg:block space-y-8">
            {/* Main Title */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-5">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-yellow-500 rounded-3xl blur-2xl opacity-75 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-green-600 via-green-500 to-emerald-500 p-5 rounded-3xl glow-green">
                    <span className="text-7xl">⚽</span>
                  </div>
                </div>
                <div>
                  <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-green-400 mb-2 text-glow-green">
                    FANTASY
                  </h1>
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 text-glow-yellow">
                    LEAGUE
                  </p>
                </div>
              </div>
              <p className="text-2xl text-green-400 font-bold uppercase tracking-wider">
                🏆 Gérez votre équipe de champions
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {[
                {
                  icon: '⚡',
                  title: 'RECRUTEZ LES STARS',
                  description: 'Budget de 100M € pour construire votre dream team',
                  gradient: 'from-green-500 to-emerald-500'
                },
                {
                  icon: '📊',
                  title: 'STATS EN TEMPS RÉEL',
                  description: 'Suivez les performances de vos joueurs minute par minute',
                  gradient: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: '🏆',
                  title: 'DOMINEZ LE CLASSEMENT',
                  description: 'Affrontez des milliers de managers et grimpez au sommet',
                  gradient: 'from-yellow-500 to-orange-500'
                }
              ].map((feature, index) => (
                <div key={index} className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-5 rounded-2xl blur-xl group-hover:opacity-10 transition-opacity`}></div>
                  <div className="relative football-card p-6 hover:border-green-400/50 transition-all">
                    <div className="flex items-start gap-5">
                      <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-4xl glow-green`}>
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide">{feature.title}</h3>
                        <p className="text-green-400/70 font-semibold leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Stats */}
            <div className="stadium-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">📡</span>
                <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400 uppercase">
                  En Direct
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="score-display text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                    125K+
                  </div>
                  <p className="text-green-500/70 font-bold uppercase tracking-wider text-sm mt-2">Joueurs Actifs</p>
                </div>
                <div className="text-center">
                  <div className="score-display text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                    89K+
                  </div>
                  <p className="text-yellow-500/70 font-bold uppercase tracking-wider text-sm mt-2">Équipes Créées</p>
                </div>
              </div>
              <div className="mt-6 h-2 bg-gradient-to-r from-green-600 via-yellow-500 to-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Right Side - Auth Form */}
          <div className="flex items-center justify-center">
            {mode === 'login' ? (
              <Login
                onLogin={handleLogin}
                onSwitchToSignup={() => setMode('signup')}
                isLoading={loading}
                externalError={error}
              />
            ) : (
              <Signup
                onSignup={handleSignup}
                onSwitchToLogin={() => setMode('login')}
                isLoading={loading}
                externalError={error}
              />
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-green-600 via-yellow-500 to-green-600 opacity-60"></div>
      <div className="absolute bottom-4 left-0 right-0 text-center text-green-600/40 text-sm font-bold z-10">
        <p>© 2024 FANTASY LEAGUE • TOUS DROITS RÉSERVÉS</p>
      </div>
    </div>
  );
}
