# Fixing PostgreSQL Authentication Error

## Error Message
```
Authentication failed against database server, the provided database credentials for 'postgres' are not valid
```

This means the password in your `.env` file doesn't match your PostgreSQL password.

## Step 1: Find Your PostgreSQL Password

You have a few options:

### Option A: Check if You Remember It
- Did you write it down during installation?
- Did you save it in a password manager?
- Did you use a common password you might remember?

### Option B: Test with pgAdmin
1. Open **pgAdmin 4** (search for it in Start Menu)
2. When it opens, it will ask you to connect to your PostgreSQL server
3. It will prompt for the password - try entering what you think it is
4. If it works, that's your password!

### Option C: Reset the Password (If You Forgot It)

If you can't remember the password, you'll need to reset it:

#### Method 1: Using pgAdmin (If You Can Still Access It)
1. Open pgAdmin 4
2. Connect to your server
3. Right-click on "Login/Group Roles" → "Create" → "Login/Group Role"
4. But actually, you need to change the existing postgres user password:
   - Right-click on "postgres" under Login/Group Roles
   - Select "Properties"
   - Go to "Definition" tab
   - Enter new password
   - Click "Save"

#### Method 2: Using Command Line (More Direct)
1. Open PowerShell as Administrator
2. Navigate to PostgreSQL bin directory:
   ```powershell
   cd "C:\Program Files\PostgreSQL\18\bin"
   ```
3. Connect to PostgreSQL (this might work if you have Windows authentication):
   ```powershell
   .\psql.exe -U postgres -p 5433
   ```
4. If that doesn't work, try resetting via Windows authentication:
   ```powershell
   .\psql.exe -U postgres -p 5433 -d postgres
   ```
5. Once connected, change the password:
   ```sql
   ALTER USER postgres WITH PASSWORD 'your_new_password';
   ```
6. Exit: `\q`

## Step 2: Update .env File

Once you know your password:

1. Open the `.env` file in your project root
2. Find this line:
   ```
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5433/do402?schema=public"
   ```
3. Replace `YOUR_PASSWORD` with your actual password
4. **Important**: 
   - If your password contains special characters, you might need to URL-encode them
   - Common special characters:
     - `@` becomes `%40`
     - `#` becomes `%23`
     - `$` becomes `%24`
     - `%` becomes `%25`
     - `&` becomes `%26`
     - `+` becomes `%2B`
     - `=` becomes `%3D`
     - `?` becomes `%3F`
     - `/` becomes `%2F`
     - `:` becomes `%3A`
     - ` ` (space) becomes `%20`

### Example:
If your password is `MyP@ssw0rd#123`, the connection string should be:
```
DATABASE_URL="postgresql://postgres:MyP%40ssw0rd%23123@localhost:5433/do402?schema=public"
```

## Step 3: Test the Connection

Before running migrations, test if the connection works:

```powershell
# Test connection with Prisma
npx prisma db pull
```

If this works without errors, your password is correct!

## Step 4: Common Issues

### Issue: Password Has Special Characters
**Solution**: URL-encode special characters in the password (see Step 2 above)

### Issue: Password Has Spaces
**Solution**: Either:
- Remove spaces from password, OR
- Replace spaces with `%20` in the connection string

### Issue: Still Getting Authentication Failed
**Solution**: 
1. Double-check the password is correct (test in pgAdmin)
2. Make sure there are no extra spaces in the `.env` file
3. Make sure the port is `5433` (not 5432)
4. Try wrapping the password in quotes if it has special characters

### Issue: "Database does not exist"
**Solution**: This is actually OK! Prisma will create it. The authentication error means it can't even connect, so fix the password first.

## Step 5: Verify .env File Format

Make sure your `.env` file looks like this (with your actual password):

```env
DATABASE_URL="postgresql://postgres:your_actual_password_here@localhost:5433/do402?schema=public"
```

**Important Notes:**
- The entire connection string should be in quotes
- No spaces around the `=` sign
- Port is `5433` (not 5432)
- Username is `postgres`

## Quick Test Script

You can test your connection string directly:

```powershell
# In PowerShell, test the connection
$env:DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5433/do402?schema=public"
npx prisma db pull
```

Replace `YOUR_PASSWORD` with your actual password.

## Still Having Issues?

If you're still getting authentication errors:

1. **Verify PostgreSQL is running** (check Services)
2. **Try connecting via pgAdmin** - if pgAdmin works, the password is correct
3. **Check for typos** in the `.env` file
4. **Try resetting the password** using the methods above
5. **Check Windows Event Viewer** for PostgreSQL error messages
