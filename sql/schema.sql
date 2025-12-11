-- Create Database
CREATE DATABASE IF NOT EXISTS arjoshtech;
USE arjoshtech;

-- Users Table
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

-- Projects Table
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500),
    live_demo_url VARCHAR(500),
    source_code_url VARCHAR(500),
    technologies VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description, image_url, live_demo_url, source_code_url, technologies) VALUES
('James Polymers Manufacturing Website', 'I helped create the front-end design and layout of the James Polymers Manufacturing Corporation website using HTML, CSS, and JavaScript with backend integration for database features during my OJT. The site showcases products and services with a modern, responsive design.', 'img/projects/jpmc.jpg', 'https://jamespolymers.com/index.php', '', 'HTML, CSS, Tailwind, JavaScript, PHP, MySQL'),
('Chick & Twirls', 'An e-commerce website for a fictional fried chicken restaurant. Features a responsive design, product catalog, shopping cart, and checkout process.', 'img/projects/chickAndTwirls.jpg', 'https://arjoshcruz.github.io/ChickAndTwirl/', 'https://github.com/ArjoshCruz/ChickAndTwirl', 'HTML, CSS, Tailwind, JavaScript'),
('Ikayokat Bistro', 'A fictional takoyaki restaurant website built with Bootstrap. Features a menu, about section, and contact form with a modern, responsive design.', 'img/projects/ikayokatBistro.jpg', 'https://arjoshcruz.github.io/IkayokatBistro/', 'https://github.com/ArjoshCruz/IkayokatBistro?tab=readme-ov-file', 'HTML, CSS, Tailwind, JavaScript'),
('Siquijor Wonders', 'A bootstrap made tourism website for Siquijor Island. Showcasing tourist spots, accommodations, and activities with a vibrant, user-friendly design.', 'img/projects/siquijorWonders.jpg', 'https://arjoshcruz.github.io/SiquijorWonders/', 'https://github.com/ArjoshCruz/SiquijorWonders?tab=readme-ov-file', 'HTML, CSS, Bootstrap');

-- Certifications Table
CREATE TABLE certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    institution VARCHAR(255) NOT NULL,
    issue_year INT NOT NULL,
    credential_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO certifications (title, institution, issue_year, credential_url) VALUES
('Introduction to Front-End Development', 'Meta', 2024, 'https://www.coursera.org/account/accomplishments/verify/1N4V4OWCPZGZ?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course'),
('Programming with JavaScript', 'Meta', 2025, 'https://www.coursera.org/account/accomplishments/verify/1N4V4OWCPZGZ?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course'),
('HTML, CSS, and Javascript for Web Developers', 'John Hopkins University', 2024, 'https://www.coursera.org/account/accomplishments/verify/A9W4T32L5LUK'),
('Introduction to CSS3', 'John Hopkins University', 2024, 'https://www.coursera.org/account/accomplishments/verify/SULNW47ATGNA'),
('Introduction to Javascript and Ajax: Building Web Apps', 'John Hopkins University', 2024, 'https://www.coursera.org/account/accomplishments/verify/9R5Z7ZFWVZM6'),
('Coding the Static Restaurant Site', 'John Hopkins University', 2024, 'https://www.coursera.org/account/accomplishments/records/45SWMWZFVCGP');

-- Skills Table
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    proficiency INT NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO skills (category, skill_name, proficiency, display_order) VALUES
('Front End', 'HTML', 8, 1),
('Front End', 'JavaScript', 8, 2),
('Front End', 'TypeScript', 8, 3),
('Styling & Design', 'CSS', 9, 1),
('Styling & Design', 'Tailwind CSS', 9, 2),
('Styling & Design', 'Bootstrap', 9, 3),
('Styling & Design', 'Canva', 9, 4),
('Styling & Design', 'Figma', 9, 5),
('Back End', 'PHP', 7, 1),
('Back End', 'MySQL', 7, 2),
('Back End', 'Python', 7, 3),
('Others', 'Git', 6, 1),
('Others', 'GitHub', 6, 2),
('Others', 'Linux', 6, 3);