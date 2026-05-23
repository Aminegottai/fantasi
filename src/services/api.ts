// Service API pour communiquer avec le backend Spring Boot
// Ce fichier contient les fonctions pour appeler votre API REST

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  teamName: string;
  selectedLeague?: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    username: string;
    email: string;
    teamName: string;
    selectedLeague?: string;
    budget?: number;
    totalPoints?: number;
  };
}

export interface LeagueSelectionRequest {
  league: string;
}

export interface ApiError {
  message: string;
  status: number;
}

// Helper pour les requêtes HTTP
async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error: ApiError = {
      message: await response.text(),
      status: response.status,
    };
    throw error;
  }

  return response.json();
}

// ============================================
// API d'Authentification
// ============================================

export const authAPI = {
  // Inscription
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await fetchAPI<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    return response;
  },

  // Connexion
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await fetchAPI<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    return response;
  },

  // Déconnexion
  async logout(): Promise<void> {
    // No-op since we don't have tokens anymore
  },

  // Récupérer l'utilisateur actuel
  async getCurrentUser(): Promise<AuthResponse['user']> {
    return fetchAPI('/auth/me');
  },
};

// ============================================
// API des Joueurs
// ============================================

export interface Player {
  id: number;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'ATT';
  team: string;
  price: number;
  points: number;
  form: number;
  image?: string;
}

export const playersAPI = {
  // Récupérer tous les joueurs
  async getAll(league?: string): Promise<Player[]> {
    const query = league ? `?league=${encodeURIComponent(league)}` : '';
    return fetchAPI(`/players${query}`);
  },

  // Récupérer un joueur par ID
  async getById(id: number): Promise<Player> {
    return fetchAPI(`/players/${id}`);
  },

  // Filtrer les joueurs par position
  async getByPosition(position: string): Promise<Player[]> {
    return fetchAPI(`/players?position=${position}`);
  },
};

// ============================================
// API des Équipes
// ============================================

export interface UserTeam {
  userId: number;
  players: Player[];
  budget: number;
  totalValue: number;
  totalPoints: number;
}

export const teamsAPI = {
  // Récupérer l'équipe d'un utilisateur
  async getUserTeam(userId: number): Promise<UserTeam> {
    return fetchAPI(`/teams/${userId}`);
  },

  // Ajouter un joueur à l'équipe
  async addPlayer(userId: number, playerId: number): Promise<UserTeam> {
    return fetchAPI(`/teams/${userId}/players`, {
      method: 'POST',
      body: JSON.stringify({ playerId }),
    });
  },

  // Retirer un joueur de l'équipe
  async removePlayer(userId: number, playerId: number): Promise<UserTeam> {
    return fetchAPI(`/teams/${userId}/players/${playerId}`, {
      method: 'DELETE',
    });
  },

  // Mettre à jour l'équipe complète
  async updateTeam(userId: number, playerIds: number[]): Promise<UserTeam> {
    return fetchAPI(`/teams/${userId}`, {
      method: 'PUT',
      body: JSON.stringify({ playerIds }),
    });
  },
};

// ============================================
// API du Classement
// ============================================

export interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  teamName: string;
  points: number;
  weeklyPoints: number;
}

export const leaderboardAPI = {
  // Récupérer le classement général
  async getLeaderboard(limit: number = 50): Promise<LeaderboardEntry[]> {
    return fetchAPI(`/leaderboard?limit=${limit}`);
  },

  // Récupérer le classement de la semaine
  async getWeeklyLeaderboard(limit: number = 50): Promise<LeaderboardEntry[]> {
    return fetchAPI(`/leaderboard/weekly?limit=${limit}`);
  },

  // Récupérer la position d'un utilisateur
  async getUserRank(userId: number): Promise<LeaderboardEntry> {
    return fetchAPI(`/leaderboard/user/${userId}`);
  },
};

// ============================================
// API Fantasy / Ligue
// ============================================

export const fantasyAPI = {
  async chooseLeague(userId: number, league: string): Promise<AuthResponse['user']> {
    return fetchAPI<AuthResponse['user']>(`/fantasy/users/${userId}/league`, {
      method: 'PUT',
      body: JSON.stringify({ league } satisfies LeagueSelectionRequest),
    });
  },
};

// ============================================
// Exemple d'utilisation
// ============================================

/*
// Dans un composant React:

import { authAPI, playersAPI, teamsAPI } from './services/api';

// Connexion
try {
  const response = await authAPI.login({
    username: 'john_doe',
    password: 'password123'
  });
  console.log('Connecté:', response.user);
} catch (error) {
  console.error('Erreur de connexion:', error);
}

// Récupérer les joueurs
try {
  const players = await playersAPI.getAll();
  console.log('Joueurs:', players);
} catch (error) {
  console.error('Erreur:', error);
}

// Ajouter un joueur à l'équipe
try {
  const team = await teamsAPI.addPlayer(userId, playerId);
  console.log('Équipe mise à jour:', team);
} catch (error) {
  console.error('Erreur:', error);
}
*/

export default {
  auth: authAPI,
  players: playersAPI,
  teams: teamsAPI,
  leaderboard: leaderboardAPI,
};
