CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user'),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (username, password_hash, role, status)
VALUES (
  'ArjoshCruz',
  '$2y$10$NzYHCzrH0BmjcgxngXR02er/T51X/HdxAPoOVRUi3ByZxxPzRgwRq',
  'admin',
  'active'
);

-- Skills Table --
-- Table for skill categories 
CREATE TABLE skill_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table for individual skills
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    proficiency TINYINT NOT NULL DEFAULT 0, -- 0 to 10 scale
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES skill_categories(id) ON DELETE CASCADE
);

-- Example inserts
INSERT INTO skill_categories (name, description) VALUES
('Front End', 'Skills related to front-end development'),
('Styling & Design', 'Skills for CSS, design tools, and styling frameworks'),
('Back End', 'Skills related to back-end development'),
('Others', 'Other technical skills');

INSERT INTO skills (category_id, name, proficiency) VALUES
(1, 'HTML', 8),
(1, 'JavaScript', 8),
(1, 'TypeScript', 8),
(2, 'CSS', 9),
(2, 'Tailwind CSS', 9),
(2, 'Bootstrap', 9),
(2, 'Canva', 9),
(2, 'Figma', 9),
(3, 'PHP', 7),
(3, 'MySQL', 7),
(3, 'Python', 7),
(4, 'Git', 6),
(4, 'GitHub', 6),
(4, 'Linux', 6);

-- Certifications Table --
CREATE TABLE certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,           
    institution VARCHAR(255) NOT NULL,      
    issue_year YEAR NOT NULL,               
    credential_url VARCHAR(500) DEFAULT NULL, 
    description TEXT DEFAULT NULL           
);