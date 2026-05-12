CREATE DATABASE IF NOT EXISTS teacher_portal;
USE teacher_portal;

-- Teachers Table
CREATE TABLE IF NOT EXISTS teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    school VARCHAR(255),
    subject VARCHAR(255),
    years_experience INT DEFAULT 0,
    total_credits INT DEFAULT 0,
    profile_photo VARCHAR(255)
);

-- Workshops Table
CREATE TABLE IF NOT EXISTS workshops (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE,
    image_url VARCHAR(255),
    is_upcoming BOOLEAN DEFAULT TRUE
);

-- Messages Table
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender VARCHAR(255) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- News Table
CREATE TABLE IF NOT EXISTS news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seeds (Initial Data)
INSERT INTO teachers (name, school, subject, years_experience, total_credits, profile_photo) 
VALUES ('Jane Doe', 'ABC High School', 'Math Teacher', 12, 20, './images/Teacher photo.jpg');

INSERT INTO workshops (title, description, date, image_url, is_upcoming) 
VALUES ('German School Teacher Workshop', 'Topics: Geometry, Algebra, Trigonometry.', '2024-05-15', './images/upcoming workshop.jpg', TRUE),
       ('Italy School Teacher Workshop', 'Topics: Psychology, Biology, Zoology.', '2024-06-10', './images/upcoming workshop.jpg', TRUE),
       ('Algorithm Strategies', 'Deep dive into computational thinking.', '2023-12-15', '', FALSE),
       ('Geometry Techniques', 'Mobile app for classroom geometry.', '2024-01-10', '', FALSE);

INSERT INTO messages (sender, content) 
VALUES ('Workshop Coordinator', 'Feedback for Algebra Strategies due tomorrow.'),
       ('Admin Office', 'The new curriculum resources have been uploaded to your drive.');

INSERT INTO news (title) 
VALUES ('AI in Education Workshop Announced'),
       ('Job Opening: STEM Teacher at XYZ Scheme'),
       ('New Science Standards published for 2024');
