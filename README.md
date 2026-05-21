# BasicSkill App

Aplikasi pembelajaran skill dasar dengan fitur learning modules dan quiz interaktif.

## 🚀 Fitur Utama

### Authentication
- ✅ Login dengan email & password
- ✅ Register akun baru
- ✅ Password hashing untuk keamanan
- ✅ Onboarding - Pilih minat setelah login

### Dashboard
- ✅ Home - Daftar skill dengan filter kategori
- ✅ Search - Cari skill berdasarkan keyword
- ✅ Learn - Filter skill berdasarkan kategori
- ✅ Profile - Info user dan logout

### Learning & Quiz
- ✅ Learning Modules - 3 modul pembelajaran terstruktur
- ✅ Progress Tracking - Visual progress bar
- ✅ Quiz - Soal pilihan ganda setelah pembelajaran
- ✅ Quiz Result - Review jawaban dengan grade

## 📋 Prerequisites

- Node.js (v16 atau lebih baru)
- npm atau yarn
- Expo CLI
- XAMPP (untuk backend PHP)
- Android Studio / Emulator (untuk testing Android)

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd basicskill-app
npm install
```

### 2. Setup Backend

1. Copy folder `api` dan `config` ke `C:\xampp\htdocs\BasicSkill-app\`
2. Start XAMPP (Apache & MySQL)
3. Import database:
   - Buka phpMyAdmin (http://localhost/phpmyadmin)
   - Import `database.sql`
   - Import `add_quiz_questions.sql`

### 3. Configure API URL

Edit `src/services/axios.js`:

```javascript
const BASE_URL = 'http://YOUR_IP_ADDRESS/BasicSkill-app/api';
```

Cari IP address kamu:
```bash
ipconfig
# Cari "IPv4 Address" di WiFi/Ethernet adapter
```

### 4. Run Application

```bash
# Start Expo
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## 📱 User Flow

```
Login → Onboarding (Pilih Minat) → Dashboard → 
Pilih Skill → Detail Skill → Mulai Belajar → 
Learning Modules (3 modul) → Quiz → Hasil Quiz
```

## 🎨 Tech Stack

### Frontend
- React Native (Expo)
- React Navigation
- Axios
- AsyncStorage

### Backend
- PHP 8.x
- MySQL
- XAMPP

## 📂 Project Structure

```
basicskill-app/
├── src/
│   ├── components/        # Reusable components
│   │   ├── CustomeButton.js
│   │   ├── Header.js
│   │   ├── Loading.js
│   │   ├── MenuCard.js
│   │   └── SkillCard.js
│   ├── navigation/        # Navigation configuration
│   │   └── AppNavigation.js
│   ├── screens/           # Screen components
│   │   ├── auth/
│   │   │   ├── LoginScreen.js
│   │   │   └── RegisterScreen.js
│   │   ├── DetailScreen.js
│   │   ├── HomeScreen.js
│   │   ├── LearnScreen.js
│   │   ├── OnboardingScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── QuizResultScreen.js
│   │   ├── QuizScreen.js
│   │   └── SearchScreen.js
│   ├── services/          # API services
│   │   └── axios.js
│   └── utils/             # Utilities
│       ├── colors.js
│       └── styles.js
├── App.js
└── package.json

api/
├── login.php
├── register.php
├── getSkill.php
├── getQuiz.php
├── saveResult.php
└── getResults.php

config/
└── db.php
```

## 🔐 Security Features

- Password hashing dengan `password_hash()`
- SQL injection protection
- Input validation
- CORS configuration
- HTTP status codes yang proper

## 🎯 Default Login

```
Email: admin@basicskill.com
Password: password

Email: budi@gmail.com
Password: password
```

## 📝 API Endpoints

### Authentication
- `POST /login.php` - Login user
- `POST /register.php` - Register user baru

### Skills
- `GET /getSkill.php` - Get all skills
- `GET /getSkill.php?id=1` - Get single skill

### Quiz
- `GET /getQuiz.php?skill_id=1` - Get quiz questions
- `POST /saveResult.php` - Save quiz result
- `GET /getResults.php?user_id=1` - Get user quiz results

### Users
- `GET /getUsers.php` - Get all users
- `GET /getUsers.php?id=1` - Get single user

## 🐛 Troubleshooting

### Network Error
- Pastikan XAMPP Apache sudah running
- Cek IP address di `axios.js` sudah benar
- Pastikan HP dan laptop di network WiFi yang sama
- Disable firewall jika perlu

### Database Error
- Pastikan MySQL sudah running
- Cek password database di `config/db.php`
- Import ulang `database.sql` dan `add_quiz_questions.sql`

### Module Not Found
```bash
npm install
# atau
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

MIT License - Free to use for learning purposes

## 👨‍💻 Developer

BasicSkill Team - 2024
