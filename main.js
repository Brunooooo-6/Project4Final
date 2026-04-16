// main.js — shared data & home page

// Clear stale quiz if user is coming back to home
if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
  // Don't auto-clear — let them retake naturally
}
