#!/bin/bash

# Vue.js 2 + Express TypeScript Todo App Setup Script

echo "🚀 Setting up Vue.js 2 + Express TypeScript Todo App..."

# Create project structure
echo "📁 Creating project structure..."
mkdir -p vue-express-todo-app/backend/src/{controllers,models,routes}
mkdir -p vue-express-todo-app/frontend/src/{components,services,types}
mkdir -p vue-express-todo-app/frontend/public

cd vue-express-todo-app

echo "✅ Project structure created!"

# Backend setup
echo "⚙️ Setting up backend..."
cd backend

# Create package.json
cat > package.json << 'EOF'
{
  "name": "todo-backend",
  "version": "1.0.0",
  "description": "Express TypeScript backend for Todo app",
  "main": "dist/app.js",
  "scripts": {
    "start": "node dist/app.js",
    "dev": "nodemon src/app.ts",
    "build": "tsc"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "@types/express": "^4.17.17",
    "@types/cors": "^2.8.13",
    "@types/node": "^20.4.5",
    "typescript": "^5.1.6",
    "ts-node": "^10.9.1",
    "nodemon": "^3.0.1"
  }
}
EOF

echo "📦 Installing backend dependencies..."
npm install

# Create tsconfig.json
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF

# Create nodemon.json
cat > nodemon.json << 'EOF'
{
  "watch": ["src"],
  "ext": "ts",
  "ignore": ["src/**/*.test.ts"],
  "exec": "ts-node ./src/app.ts"
}
EOF

echo "✅ Backend setup complete!"

# Frontend setup
echo "⚙️ Setting up frontend..."
cd ../frontend

# Create package.json
cat > package.json << 'EOF'
{
  "name": "todo-frontend",
  "version": "1.0.0",
  "description": "Vue.js 2 TypeScript frontend for Todo app",
  "scripts": {
    "serve": "vue-cli-service serve",
    "build": "vue-cli-service build",
    "dev": "vue-cli-service serve"
  },
  "dependencies": {
    "vue": "^2.6.14",
    "axios": "^1.4.0"
  },
  "devDependencies": {
    "@vue/cli-service": "^5.0.8",
    "@vue/cli-plugin-typescript": "^5.0.8",
    "vue-template-compiler": "^2.6.14",
    "typescript": "^5.1.6"
  },
  "browserslist": [
    "> 1%",
    "last 2 versions",
    "not dead"
  ]
}
EOF

echo "📦 Installing frontend dependencies..."
npm install

# Create vue.config.js
cat > vue.config.js << 'EOF'
const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
})
EOF

# Create tsconfig.json
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "esnext",
    "lib": [
      "esnext",
      "dom",
      "dom.iterable"
    ],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "preserve"
  },
  "include": [
    "src/**/*",
    "src/**/*.vue"
  ],
  "exclude": [
    "node_modules"
  ]
}
EOF

echo "✅ Frontend setup complete!"

cd ..

echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Copy all the provided code files to their respective locations"
echo "2. Start the backend server:"
echo "   cd backend && npm run dev"
echo ""
echo "3. In a new terminal, start the frontend:"
echo "   cd frontend && npm run serve"
echo ""
echo "4. Open http://localhost:8080 in your browser"
echo ""
echo "📁 Project structure:"
echo "   vue-express-todo-app/"
echo "   ├── backend/ (Express + TypeScript)"
echo "   └── frontend/ (Vue.js 2 + TypeScript)"
echo ""
echo "Happy coding! 🚀"