import React, { useState } from 'react';
import '../../ultra-style.css';

interface LoginProps {
  onLogin: (username: string, password: string) => void;
  onSwitchToSignup: () => void;
  isLoading?: boolean;
  externalError?: string;
}

export default function Login({ onLogin, onSwitchToSignup, isLoading = false, externalError = '' }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('⚠️ Veuillez remplir tous les champs');
      return;
    }

    onLogin(username, password);
  };

  return (
    <div className="w-full max-w-md">
      {/* Particles */}
      <div className="particles">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="auth-particle"></div>
        ))}
      </div>

      {/* Field Lines */}
      <div className="field-lines"></div>

      {/* Ball Background */}
      <div className="ball-bg">⚽</div>

      {/* Scan Line */}
      <div className="ultra-scan-line"></div>

      {/* Logo Section */}
      <div className="logo-section mb-8">
        <div className="logo-ring">
          <div className="logo-inner">
            <span className="logo-icon">⚽</span>
          </div>
        </div>
        <h1 className="brand-title">
          FANTASY <span className="highlight">LEAGUE</span>
        </h1>
        <p className="brand-sub">⚡ Manager Pro Edition ⚡</p>
      </div>

      {/* Glass Card */}
      <div className="glass-card">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-widest" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            CONNEXION
          </h2>
          <p className="text-green-400/70 text-sm uppercase tracking-wider">
            Accédez au terrain
          </p>
        </div>

        {/* Error Message */}
        {(error || externalError) && (
          <div className="mb-6 bg-red-500/10 border-2 border-red-500/30 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-red-400 text-center font-bold text-sm">{error || externalError}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username */}
          <div className="space-y-2">
            <label className="block text-green-400/80 text-xs font-bold uppercase tracking-widest">
              <i className="mr-2">👤</i>
              Identifiant
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-ultra"
                placeholder="votre@email.com"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="block text-green-400/80 text-xs font-bold uppercase tracking-widest">
              <i className="mr-2">🔒</i>
              Mot de passe
            </label>
            <div className="input-wrapper relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-ultra pr-12"
                placeholder="••••••••"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400/50 hover:text-green-400 transition-colors"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded bg-white/10 border-green-500/30 text-green-500 focus:ring-green-500 focus:ring-offset-0"
              />
              <span className="text-white/50 group-hover:text-white/80 transition-colors font-semibold">
                Se souvenir
              </span>
            </label>
            <button
              type="button"
              className="text-green-400 hover:text-green-300 font-bold transition-colors uppercase tracking-wider text-xs"
            >
              Mot de passe oublié ?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-ultra mt-8"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Connexion...</span>
              </>
            ) : (
              <>
                <span>🚀</span>
                <span>Entrer sur le terrain</span>
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-white/10"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-transparent text-green-500/50 font-black uppercase tracking-widest text-xs">
              Ou continuer avec
            </span>
          </div>
        </div>

        {/* Social */}
        <div className="grid grid-cols-2 gap-4">
          <button className="group relative overflow-hidden bg-white/5 hover:bg-white/10 border-2 border-white/10 hover:border-green-500/30 rounded-xl p-3 transition-all">
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-sm font-bold">Google</span>
            </div>
          </button>
          <button className="group relative overflow-hidden bg-white/5 hover:bg-white/10 border-2 border-white/10 hover:border-blue-500/30 rounded-xl p-3 transition-all">
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="text-sm font-bold">Facebook</span>
            </div>
          </button>
        </div>

        {/* Signup Link */}
        <p className="mt-8 text-center text-sm">
          <span className="text-white/50 font-semibold">Pas encore inscrit ?</span>{' '}
          <button
            onClick={onSwitchToSignup}
            className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 font-black hover:from-green-300 hover:to-blue-300 transition-all uppercase tracking-wider"
          >
            Créer un compte →
          </button>
        </p>
      </div>

      {/* Stats */}
      <div className="stats-ultra mt-8">
        <div className="stat-item">
          <span className="stat-value">125K+</span>
          <span className="stat-label">Joueurs</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-value">89K+</span>
          <span className="stat-label">Équipes</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-value">⚡ Live</span>
          <span className="stat-label">En direct</span>
        </div>
      </div>
    </div>
  );
}
