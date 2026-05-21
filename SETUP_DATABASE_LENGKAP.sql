-- =============================================
-- SETUP DATABASE LENGKAP - COPY PASTE SEMUA!
-- File ini akan membuat database dari awal
-- =============================================

-- Hapus database lama jika ada
DROP DATABASE IF EXISTS basicskill_db;

-- Buat database baru
CREATE DATABASE basicskill_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Gunakan database
USE basicskill_db;

-- =============================================
-- BUAT SEMUA TABEL
-- =============================================

-- Tabel users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel skills
CREATE TABLE skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  category VARCHAR(50) DEFAULT 'Umum',
  image VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel quizzes
CREATE TABLE quizzes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  skill_id INT NOT NULL,
  question TEXT NOT NULL,
  option_a VARCHAR(255) NOT NULL,
  option_b VARCHAR(255) NOT NULL,
  option_c VARCHAR(255) NOT NULL,
  option_d VARCHAR(255) NOT NULL,
  answer ENUM('a','b','c','d') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel quiz_results
CREATE TABLE quiz_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  skill_id INT NOT NULL,
  score INT NOT NULL DEFAULT 0,
  total INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel badges
CREATE TABLE badges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  type ENUM('basic','advance') DEFAULT 'basic',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel advance_classes
CREATE TABLE advance_classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  skill_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  level ENUM('beginner','intermediate','advanced') DEFAULT 'advanced',
  is_premium BOOLEAN DEFAULT TRUE,
  price INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel advance_videos
CREATE TABLE advance_videos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  advance_class_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  youtube_url VARCHAR(255) NOT NULL,
  duration VARCHAR(20),
  order_number INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (advance_class_id) REFERENCES advance_classes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel advance_quizzes
CREATE TABLE advance_quizzes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  advance_class_id INT NOT NULL,
  question TEXT NOT NULL,
  option_a VARCHAR(255) NOT NULL,
  option_b VARCHAR(255) NOT NULL,
  option_c VARCHAR(255) NOT NULL,
  option_d VARCHAR(255) NOT NULL,
  answer ENUM('a','b','c','d') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (advance_class_id) REFERENCES advance_classes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel user_badges
CREATE TABLE user_badges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  badge_id INT NOT NULL,
  earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel user_progress
CREATE TABLE user_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  advance_class_id INT NOT NULL,
  score INT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (advance_class_id) REFERENCES advance_classes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- INSERT DATA USERS
-- Password: admin123 (hashed dengan bcrypt)
-- =============================================
INSERT INTO users (name, email, password, role) VALUES
('Admin BasicSkill', 'admin@basicskill.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('Budi Santoso', 'budi@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Siti Rahayu', 'siti@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- =============================================
-- INSERT DATA SKILLS
-- =============================================
INSERT INTO skills (title, description, category, image) VALUES
('Belajar HTML & CSS Dasar', 'Pelajari dasar-dasar pembuatan website menggunakan HTML untuk struktur dan CSS untuk tampilan.', 'Teknologi', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/512px-HTML5_logo_and_wordmark.svg.png'),
('JavaScript untuk Pemula', 'Kuasai bahasa pemrograman JavaScript dari nol.', 'Teknologi', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/512px-Unofficial_JavaScript_logo_2.svg.png'),
('Desain UI/UX dengan Figma', 'Pelajari cara membuat desain antarmuka yang menarik.', 'Desain', 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg'),
('Microsoft Excel Mahir', 'Tingkatkan produktivitas kerja dengan menguasai Excel.', 'Bisnis', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg/512px-Microsoft_Office_Excel_%282019%E2%80%93present%29.svg.png'),
('Bahasa Inggris Percakapan', 'Tingkatkan kemampuan berbicara bahasa Inggris sehari-hari.', 'Bahasa', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/512px-Flag_of_the_United_Kingdom_%281-2%29.svg.png'),
('Digital Marketing Dasar', 'Pelajari strategi pemasaran digital.', 'Bisnis', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/512px-Google_2015_logo.svg.png'),
('Python Programming', 'Belajar bahasa pemrograman Python.', 'Teknologi', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/512px-Python-logo-notext.svg.png'),
('Desain Grafis dengan Canva', 'Buat desain profesional dengan Canva.', 'Desain', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Canva_Logo.svg/512px-Canva_Logo.svg.png');

-- =============================================
-- VERIFIKASI
-- =============================================
SELECT '✅ DATABASE BERHASIL DIBUAT!' as status;
SELECT '' as '';

SELECT 'TABEL YANG DIBUAT:' as info;
SHOW TABLES;

SELECT '' as '';
SELECT 'DATA USERS:' as info;
SELECT id, name, email, role FROM users;

SELECT '' as '';
SELECT 'DATA SKILLS:' as info;
SELECT id, title, category FROM skills;

SELECT '' as '';
SELECT '📝 NEXT STEP:' as info;
SELECT '1. Import file: FIX_QUIZ_LENGKAP.sql' as step
UNION ALL
SELECT '2. Import file: IMPORT_INI_SEKARANG.sql'
UNION ALL
SELECT '3. Login dengan: budi@gmail.com / admin123';

