# Test PostgreSQL Connection Script
# This will help you test if your password works

Write-Host "Testing PostgreSQL Connection..." -ForegroundColor Cyan
Write-Host ""

# Read the password from .env file
$envContent = Get-Content .env
$dbUrl = ($envContent | Select-String "DATABASE_URL").ToString()
$password = $dbUrl -replace '.*postgres:(.*)@.*', '$1'

Write-Host "Password found in .env file (first 3 chars): $($password.Substring(0, [Math]::Min(3, $password.Length)))..." -ForegroundColor Yellow
Write-Host ""

Write-Host "Attempting to connect to PostgreSQL..." -ForegroundColor Cyan
Write-Host "Port: 5433" -ForegroundColor Yellow
Write-Host "User: postgres" -ForegroundColor Yellow
Write-Host ""

# Try to connect
$env:PGPASSWORD = $password
$result = & "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -p 5433 -d postgres -c "SELECT version();" 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "SUCCESS! Password is correct!" -ForegroundColor Green
    Write-Host ""
    Write-Host "The connection string in your .env file should work." -ForegroundColor Green
    Write-Host "Try running: npx prisma migrate dev --name init" -ForegroundColor Cyan
} else {
    Write-Host "FAILED! Password is incorrect." -ForegroundColor Red
    Write-Host ""
    Write-Host "Error details:" -ForegroundColor Yellow
    Write-Host $result
    Write-Host ""
    Write-Host "You need to:" -ForegroundColor Yellow
    Write-Host "1. Open pgAdmin 4 and test the password" -ForegroundColor White
    Write-Host "2. OR reset the password (see FIX_PASSWORD_STEPS.md)" -ForegroundColor White
    Write-Host "3. Update the .env file with the correct password" -ForegroundColor White
}

# Clean up
Remove-Item Env:\PGPASSWORD -ErrorAction SilentlyContinue
