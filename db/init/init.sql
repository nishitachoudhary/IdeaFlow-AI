-- Create ideas table
CREATE TABLE IF NOT EXISTS ideas (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(280) NOT NULL,
    votes INT DEFAULT 0
);

-- Insert some sample ideas
INSERT INTO ideas (title, description, votes) VALUES
('AI-powered Todo App', 'An app that predicts and schedules your daily tasks using AI', 3),
('Smart Grocery List', 'Automatically creates grocery lists based on your meal plans', 5),
('Eco Tracker', 'Track your carbon footprint and get suggestions to reduce it', 2);
