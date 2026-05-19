-- =============================================
-- BasicSkill Database
-- Import file ini di phpMyAdmin
-- =============================================

CREATE DATABASE IF NOT EXISTS basicskill_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE basicskill_db;

-- =============================================
-- TABLE: users
-- =============================================
CREATE TABLE IF NOT EXISTS users (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(100)  NOT NULL,
  email    VARCHAR(100)  NOT NULL UNIQUE,
  password VARCHAR(255)  NOT NULL,
  role     ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- TABLE: skills
-- =============================================
CREATE TABLE IF NOT EXISTS skills (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(150)  NOT NULL,
  description TEXT,
  category    VARCHAR(50)   DEFAULT 'Umum',
  image       VARCHAR(255)  DEFAULT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- SAMPLE DATA: users
-- Password: admin123 (hashed)
-- =============================================
INSERT INTO users (name, email, password, role) VALUES
('Admin BasicSkill', 'admin@basicskill.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('Budi Santoso',     'budi@gmail.com',       '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Siti Rahayu',      'siti@gmail.com',       '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- =============================================
-- SAMPLE DATA: skills
-- =============================================
INSERT INTO skills (title, description, category, image) VALUES
(
  'Belajar HTML & CSS Dasar',
  'Pelajari dasar-dasar pembuatan website menggunakan HTML untuk struktur dan CSS untuk tampilan. Cocok untuk pemula yang ingin memulai karir di dunia web development.',
  'Teknologi',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/512px-HTML5_logo_and_wordmark.svg.png'
),
(
  'JavaScript untuk Pemula',
  'Kuasai bahasa pemrograman JavaScript dari nol. Mulai dari variabel, fungsi, hingga manipulasi DOM untuk membuat website interaktif.',
  'Teknologi',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/512px-Unofficial_JavaScript_logo_2.svg.png'
),
(
  'Desain UI/UX dengan Figma',
  'Pelajari cara membuat desain antarmuka yang menarik dan mudah digunakan menggunakan Figma. Dari wireframe hingga prototype interaktif.',
  'Desain',
  'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg'
),
(
  'Microsoft Excel Mahir',
  'Tingkatkan produktivitas kerja dengan menguasai Excel. Pelajari rumus, pivot table, chart, dan otomasi dengan macro.',
  'Bisnis',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg/512px-Microsoft_Office_Excel_%282019%E2%80%93present%29.svg.png'
),
(
  'Bahasa Inggris Percakapan',
  'Tingkatkan kemampuan berbicara bahasa Inggris sehari-hari. Fokus pada percakapan praktis untuk kebutuhan kerja dan kehidupan sosial.',
  'Bahasa',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/512px-Flag_of_the_United_Kingdom_%281-2%29.svg.png'
),
(
  'Digital Marketing Dasar',
  'Pelajari strategi pemasaran digital mulai dari social media marketing, SEO, email marketing, hingga Google Ads untuk mengembangkan bisnis.',
  'Bisnis',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/512px-Google_2015_logo.svg.png'
),
(
  'Python Programming',
  'Belajar bahasa pemrograman Python yang populer untuk data science, automation, dan web development. Mudah dipelajari oleh pemula.',
  'Teknologi',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/512px-Python-logo-notext.svg.png'
),
(
  'Desain Grafis dengan Canva',
  'Buat desain profesional untuk media sosial, poster, presentasi, dan konten digital lainnya menggunakan Canva secara mudah dan cepat.',
  'Desain',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Canva_Logo.svg/512px-Canva_Logo.svg.png'
);
