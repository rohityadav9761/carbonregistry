#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting India Carbon Registry (Both Frontend & Backend)...\n');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  bright: '\x1b[1m'
};

// Helper function to colorize output
const colorize = (color, text) => `${colors[color]}${text}${colors.reset}`;

// Start a process with colored output
const startProcess = (name, command, args, cwd, color) => {
  const process = spawn(command, args, {
    cwd,
    stdio: ['pipe', 'pipe', 'pipe'],
    shell: true
  });

  const prefix = colorize('bright', `[${name}] `);
  
  process.stdout.on('data', (data) => {
    const lines = data.toString().split('\n').filter(line => line.trim());
    lines.forEach(line => {
      console.log(prefix + colorize(color, line));
    });
  });

  process.stderr.on('data', (data) => {
    const lines = data.toString().split('\n').filter(line => line.trim());
    lines.forEach(line => {
      console.log(prefix + colorize('red', line));
    });
  });

  process.on('close', (code) => {
    console.log(prefix + colorize('red', `Process exited with code ${code}`));
  });

  return process;
};

// Main function
const main = () => {
  console.log(colorize('blue', '🔧 Starting Backend Server (Port 5000)...'));
  console.log(colorize('green', '🌐 Starting Frontend Server (Port 5173)...\n'));

  // Start backend server
  const backend = startProcess(
    'BACKEND',
    'npm',
    ['start'],
    path.join(__dirname, 'backend'),
    'blue'
  );

  // Start frontend server after a short delay
  setTimeout(() => {
    const frontend = startProcess(
      'FRONTEND',
      'npm',
      ['run', 'dev'],
      __dirname,
      'green'
    );

    // Handle process termination
    process.on('SIGINT', () => {
      console.log(colorize('yellow', '\n🛑 Shutting down both servers...'));
      backend.kill();
      frontend.kill();
      process.exit(0);
    });

  }, 2000);

  // Show helpful information
  setTimeout(() => {
    console.log('\n' + colorize('bright', '🎉 Both servers should be running!'));
    console.log(colorize('cyan', '📱 Frontend: http://localhost:5173'));
    console.log(colorize('cyan', '🔧 Backend:  http://localhost:5000'));
    console.log(colorize('cyan', '📋 API:      http://localhost:5000/api'));
    console.log('\n' + colorize('yellow', 'Press Ctrl+C to stop both servers'));
    console.log(colorize('magenta', '🚀 Happy coding!\n'));
  }, 5000);
};

// Run the script
main();
