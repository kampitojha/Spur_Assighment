# Spur AI Chat - Quick Start Script
# This script helps you get started quickly

Write-Host "🚀 Spur AI Chat - Setup Assistant" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (Test-Path ".env") {
    Write-Host "✅ .env file found" -ForegroundColor Green
} else {
    Write-Host "⚠️  .env file not found. Creating from template..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created .env file" -ForegroundColor Green
    Write-Host "⚠️  IMPORTANT: Edit .env and add your DATABASE_URL and OPENAI_API_KEY" -ForegroundColor Yellow
    Write-Host ""
}

# Check if node_modules exists
if (Test-Path "node_modules") {
    Write-Host "✅ Dependencies already installed" -ForegroundColor Green
} else {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
}

# Check if frontend dependencies are installed
if (Test-Path "frontend/node_modules") {
    Write-Host "✅ Frontend dependencies already installed" -ForegroundColor Green
} else {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env file and add your credentials:" -ForegroundColor White
Write-Host "   - DATABASE_URL (PostgreSQL connection string)" -ForegroundColor Gray
Write-Host "   - OPENAI_API_KEY (from https://platform.openai.com/)" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Initialize the database:" -ForegroundColor White
Write-Host "   npx prisma generate" -ForegroundColor Gray
Write-Host "   npx prisma migrate dev --name init" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start the application:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "📖 For detailed instructions, see SETUP.md" -ForegroundColor Cyan
Write-Host ""

# Ask if user wants to open .env for editing
$response = Read-Host "Would you like to open .env for editing now? (y/n)"
if ($response -eq "y" -or $response -eq "Y") {
    notepad .env
}
