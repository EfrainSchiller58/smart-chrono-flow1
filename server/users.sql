-- Users table to store both teachers and students
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('teacher', 'student') NOT NULL,
    student_class VARCHAR(10),  -- Only for students (dev101 or dev102)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample teacher
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('teacher@university.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Doe', 'teacher');

-- Insert sample students for dev101
INSERT INTO users (email, password, first_name, last_name, role, student_class) VALUES
('student1@university.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Alice', 'Smith', 'student', 'dev101'),
('student2@university.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Bob', 'Johnson', 'student', 'dev101');

-- Insert sample students for dev102
INSERT INTO users (email, password, first_name, last_name, role, student_class) VALUES
('student3@university.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Charlie', 'Brown', 'student', 'dev102'),
('student4@university.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Diana', 'Wilson', 'student', 'dev102');

-- Note: The password hash above is for 'password123' - you should change these in production