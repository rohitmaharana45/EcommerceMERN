// Simple test to check if server can start
import dotenv from 'dotenv';
dotenv.config();

console.log('Testing server configuration...');
console.log('PORT:', process.env.PORT || 5000);
console.log('MONGO_URI:', process.env.MONGO_URI ? 'Set ✓' : 'Not set ✗');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Set ✓' : 'Not set ✗');

// Try to import server
try {
  console.log('\nTesting imports...');
  const express = await import('express');
  const mongoose = await import('mongoose');
  console.log('✓ Express imported');
  console.log('✓ Mongoose imported');
  console.log('\n✅ All imports successful!');
  console.log('\nYou can now run: npm run dev');
} catch (error) {
  console.error('\n❌ Import error:', error.message);
  console.log('\nTry running: npm install');
}
