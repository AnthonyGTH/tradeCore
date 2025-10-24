# TradeCore Backend Setup Script
# This script will help you install and run the Rails backend

Write-Host "🚀 TradeCore Backend Setup" -ForegroundColor Green
Write-Host "=========================" -ForegroundColor Green

# Check if Ruby is installed
Write-Host "Checking Ruby installation..." -ForegroundColor Yellow
try {
    $rubyVersion = ruby --version
    Write-Host "✅ Ruby found: $rubyVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Ruby not found!" -ForegroundColor Red
    Write-Host "Please install Ruby from: https://rubyinstaller.org/" -ForegroundColor Yellow
    Write-Host "Then run this script again." -ForegroundColor Yellow
    exit 1
}

# Check if Rails is installed
Write-Host "Checking Rails installation..." -ForegroundColor Yellow
try {
    $railsVersion = rails --version
    Write-Host "✅ Rails found: $railsVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Rails not found! Installing Rails..." -ForegroundColor Yellow
    gem install rails
}

# Check if bundler is installed
Write-Host "Checking Bundler installation..." -ForegroundColor Yellow
try {
    $bundlerVersion = bundler --version
    Write-Host "✅ Bundler found: $bundlerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Bundler not found! Installing Bundler..." -ForegroundColor Yellow
    gem install bundler
}

# Navigate to backend directory
Write-Host "Navigating to backend directory..." -ForegroundColor Yellow
Set-Location backend

# Install gems
Write-Host "Installing gems..." -ForegroundColor Yellow
bundle install

# Create database
Write-Host "Creating database..." -ForegroundColor Yellow
rails db:create

# Run migrations
Write-Host "Running migrations..." -ForegroundColor Yellow
rails db:migrate

# Seed database
Write-Host "Seeding database..." -ForegroundColor Yellow
rails db:seed

# Start Rails server
Write-Host "Starting Rails server..." -ForegroundColor Yellow
Write-Host "Backend will be available at: http://localhost:3000" -ForegroundColor Green
Write-Host "GraphQL endpoint: http://localhost:3000/graphql" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow

rails server
