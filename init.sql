
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    description TEXT
);

CREATE TABLE announcements (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100),
    content TEXT
);

INSERT INTO departments (name, description) VALUES 
('Computer Science', 'Learn programming and algorithms.'),
('Engineering', 'Learn civil and mechanical engineering.');

INSERT INTO announcements (title, content) VALUES 
('Welcome', 'Welcome to the new academic year.'),
('Exam Schedule', 'Final exams start next month.');
