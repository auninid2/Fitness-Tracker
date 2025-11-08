INSERT INTO users (username, password, email) VALUES
('john_doe', 'hashed_password_1', 'john@example.com'),
('jane_smith', 'hashed_password_2', 'jane@example.com');

INSERT INTO meals (name, calories, macros, user_id) VALUES
('Grilled Chicken Salad', 350, '{"protein": 30, "carbs": 10, "fat": 15}', 1),
('Pasta Primavera', 600, '{"protein": 15, "carbs": 80, "fat": 20}', 1),
('Protein Shake', 200, '{"protein": 25, "carbs": 5, "fat": 2}', 2),
('Avocado Toast', 300, '{"protein": 10, "carbs": 30, "fat": 15}', 2);