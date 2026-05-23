# Fantasy Football Backend - Spring Boot

Backend API REST pour l'application Fantasy Football.

## 🚀 Démarrage rapide

### Prérequis
- Java 17 ou supérieur
- Maven 3.6+
- (Optionnel) PostgreSQL pour la production

### Installation et lancement

```bash
# Naviguer vers le dossier backend
cd backend

# Installer les dépendances et lancer l'application
mvn spring-boot:run
```

L'API sera accessible sur `http://localhost:8080`

## 📊 Base de données

### Mode développement (H2)
Par défaut, l'application utilise H2 en mémoire pour le développement.

**Console H2**: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:fantasy_football`
- Username: `sa`
- Password: (vide)

### Mode production (PostgreSQL)

1. Créer la base de données:
```sql
CREATE DATABASE fantasy_football;
```

2. Modifier `application.properties`:
```properties
# Commenter la configuration H2
# Décommenter la configuration PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/fantasy_football
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
```

## 📚 API Endpoints

### Authentification

#### POST `/api/auth/register`
Inscription d'un nouvel utilisateur.

**Request:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "teamName": "Dream Team"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "teamName": "Dream Team",
    "budget": 100.0,
    "totalPoints": 0
  }
}
```

#### POST `/api/auth/login`
Connexion utilisateur.

**Request:**
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

**Response:** Même format que register

#### GET `/api/auth/me`
Récupérer l'utilisateur connecté (nécessite authentification).

**Headers:** `Authorization: Bearer <token>`

### Joueurs

#### GET `/api/players`
Récupérer tous les joueurs.

**Query Parameters:**
- `position` - Filtrer par position (GK, DEF, MID, ATT)
- `team` - Filtrer par équipe
- `sort` - Trier par (points, form)
- `search` - Recherche par nom ou équipe

**Examples:**
```
GET /api/players
GET /api/players?position=ATT
GET /api/players?sort=points
GET /api/players?search=mbappe
```

#### GET `/api/players/{id}`
Récupérer un joueur par ID.

### Équipes

#### GET `/api/teams/{userId}`
Récupérer l'équipe d'un utilisateur.

**Response:**
```json
{
  "userId": 1,
  "players": [...],
  "budget": 67.5,
  "totalValue": 32.5,
  "totalPoints": 145
}
```

#### POST `/api/teams/{userId}/players`
Ajouter un joueur à l'équipe.

**Request:**
```json
{
  "playerId": 18
}
```

#### DELETE `/api/teams/{userId}/players/{playerId}`
Retirer un joueur de l'équipe.

#### DELETE `/api/teams/{userId}/clear`
Vider l'équipe complète.

### Classement

#### GET `/api/leaderboard`
Classement général.

**Query Parameters:**
- `limit` - Nombre de résultats (default: 50)

#### GET `/api/leaderboard/weekly`
Classement hebdomadaire.

#### GET `/api/leaderboard/user/{userId}`
Position d'un utilisateur dans le classement.

## 🔐 Sécurité

### JWT Authentication

Toutes les routes sauf `/api/auth/**` et `/api/players/**` nécessitent un token JWT.

**Header:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### CORS

CORS configuré pour accepter les requêtes de:
- http://localhost:5173 (Vite dev)
- http://localhost:3000 (React dev)
- http://localhost:4173 (Vite preview)

Modifier dans `application.properties`:
```properties
cors.allowed-origins=http://localhost:5173,http://your-domain.com
```

## 🧪 Tests avec cURL

### Register
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "teamName": "Test Team"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo",
    "password": "demo123"
  }'
```

### Get Players
```bash
curl http://localhost:8080/api/players
```

### Add Player to Team
```bash
curl -X POST http://localhost:8080/api/teams/1/players \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"playerId": 18}'
```

## 🎮 Compte démo

Un compte de démonstration est créé automatiquement:
- **Username:** demo
- **Password:** demo123
- **Email:** demo@football.com

## 📦 Structure du projet

```
backend/
├── src/main/java/com/fantasy/football/
│   ├── FantasyFootballApplication.java
│   ├── config/
│   │   ├── CorsConfig.java
│   │   ├── SecurityConfig.java
│   │   └── DataInitializer.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── PlayerController.java
│   │   ├── TeamController.java
│   │   └── LeaderboardController.java
│   ├── dto/
│   │   ├── AuthResponse.java
│   │   ├── LoginRequest.java
│   │   ├── RegisterRequest.java
│   │   ├── UserTeamDTO.java
│   │   └── LeaderboardDTO.java
│   ├── model/
│   │   ├── User.java
│   │   └── Player.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   └── PlayerRepository.java
│   ├── security/
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── CustomUserDetailsService.java
│   └── service/
│       ├── AuthService.java
│       ├── PlayerService.java
│       ├── TeamService.java
│       └── LeaderboardService.java
└── src/main/resources/
    └── application.properties
```

## 🔧 Configuration

### Modifier le port
```properties
server.port=8080
```

### Modifier la durée du JWT
```properties
jwt.expiration=86400000  # 24 heures en millisecondes
```

### Changer la clé secrète JWT
```properties
jwt.secret=your-new-secret-key-minimum-256-bits
```

## 📝 Logging

Les logs sont configurés dans `application.properties`:
```properties
logging.level.com.fantasy.football=DEBUG
```

## 🚢 Déploiement

### Build JAR
```bash
mvn clean package
```

Le JAR sera dans `target/football-backend-1.0.0.jar`

### Lancer le JAR
```bash
java -jar target/football-backend-1.0.0.jar
```

### Variables d'environnement
```bash
export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/fantasy_football
export SPRING_DATASOURCE_USERNAME=postgres
export SPRING_DATASOURCE_PASSWORD=your_password
export JWT_SECRET=your-secret-key
```

## 🐛 Troubleshooting

### Port déjà utilisé
Modifier le port dans `application.properties` ou:
```bash
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8081
```

### Erreur de connexion PostgreSQL
Vérifier que PostgreSQL est lancé:
```bash
sudo service postgresql start
```

### JWT Invalid signature
Vérifier que la clé secrète est la même côté frontend et backend.

## 📚 Documentation supplémentaire

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security](https://spring.io/projects/spring-security)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)

---

Développé avec ☕ et ⚽
