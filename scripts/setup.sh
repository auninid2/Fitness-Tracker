# Navigate to the backend directory and set up the Go module
cd backend
go mod tidy

# Navigate to the frontend directory and install dependencies
cd ../frontend
npm install

# Run database migrations
cd ../backend
psql -U postgres -f migrations/0001_init.sql

# Seed the database with initial data
psql -U postgres -f ../scripts/seed.sql

# Start the backend server
go run cmd/server/main.go &

# Start the frontend application
cd ../frontend
npm start

echo "environment setup complete"