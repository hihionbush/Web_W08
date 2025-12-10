// scripts/hash-passwords.js
// Script để generate hashed passwords cho Supabase
import bcrypt from 'bcryptjs';

const password = '123';
const saltRounds = 10;

const hash1 = bcrypt.hashSync(password, saltRounds);
const hash2 = bcrypt.hashSync(password, saltRounds);

console.log('=== HASHED PASSWORDS FOR SUPABASE ===\n');
console.log('User 1 (un01) password hash:');
console.log(hash1);
console.log('\nUser 2 (un02) password hash:');
console.log(hash2);
console.log('\n=== UPDATE SQL ===');
console.log(`UPDATE users SET password = '${hash1}' WHERE username = 'un01';`);
console.log(`UPDATE users SET password = '${hash2}' WHERE username = 'un02';`);
