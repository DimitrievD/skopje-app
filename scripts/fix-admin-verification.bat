@echo off
echo 🔧 Fixing Admin Account Email Verification...
echo.

cd /d "%~dp0backend"

echo ✅ Setting admin accounts as email verified...
node -e "const { query } = require('./dist/config/database'); query('UPDATE users SET is_email_verified = 1 WHERE email IN (?, ?) OR role IN (?, ?)', ['admin@yourskopje.com', 'creator@example.com', 'admin', 'creator']).then(() => { console.log('✅ Admin accounts verified!'); return query('SELECT email, role, is_email_verified FROM users WHERE role IN (?, ?)', ['admin', 'creator']); }).then(result => { console.log('\n📋 Admin account status:'); result.rows.forEach(user => console.log('   ' + user.email + ': ' + (user.is_email_verified ? '✅ Verified' : '❌ Not verified'))); process.exit(0); }).catch(err => { console.error('❌ Error:', err); process.exit(1); });"

echo.
echo 📋 Admin Login Credentials:
echo 📧 Email: admin@yourskopje.com
echo 🔐 Password: password123
echo 🎯 Role: creator (can create/edit events)
echo.
echo ✅ Admin account setup complete!
pause
