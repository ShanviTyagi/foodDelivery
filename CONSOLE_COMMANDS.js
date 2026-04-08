// 🎯 CONSOLE COMMANDS FOR LOG CAPTURE
// 
// Use these commands directly in the browser DevTools Console (F12)
// while viewing http://localhost:3000

// ============================================
// START CAPTURING LOGS
// ============================================
startCapture()
// This starts collecting all console output

// ============================================
// STOP CAPTURING LOGS  
// ============================================
stopCapture()
// This stops collecting logs

// ============================================
// PRINT ALL CAPTURED LOGS TO CONSOLE
// ============================================
printLogs()
// Shows all captured logs formatted nicely in console

// ============================================
// DOWNLOAD LOGS AS MARKDOWN FILE
// ============================================
saveLogs()
// Automatically downloads: frontend-logs-[timestamp].md

// ============================================
// GET LOGS AS ARRAY (FOR PROGRAMMATIC USE)
// ============================================
getLogs()
// Returns: Array of {timestamp, type, message} objects

// ============================================
// VIEW LOG CAPTURE STATUS
// ============================================
window.logCapturing
// true = currently capturing, false = not capturing

window.capturedLogs
// Array of all captured log entries

// ============================================
// EXAMPLE WORKFLOW
// ============================================

// 1. Start capture
startCapture()

// 2. Reload the page
location.reload()

// 3. Wait for page to load completely...

// 4. Stop capture
stopCapture()

// 5. View what was captured
printLogs()

// 6. Download as file
saveLogs()

// ============================================
// CHECKING CAPTURED DATA
// ============================================

// Count total logs
window.capturedLogs.length
// Example output: 47

// Filter logs by type
window.capturedLogs.filter(log => log.type === 'LOG')
// Shows only console.log() messages

window.capturedLogs.filter(log => log.type === 'ERROR')
// Shows only errors

// Find image-related logs
window.capturedLogs.filter(log => log.message.includes('IMAGE'))
// Shows all logs mentioning "IMAGE"

// Check first 5 logs
window.capturedLogs.slice(0, 5)
// Shows first 5 captured logs

// ============================================
// ADVANCED: CUSTOM ANALYSIS
// ============================================

// Count logs by type
const counts = {};
window.capturedLogs.forEach(log => {
  counts[log.type] = (counts[log.type] || 0) + 1;
});
console.table(counts)

// Find all URLs in logs
const urls = new Set();
window.capturedLogs.forEach(log => {
  const urlRegex = /https?:\/\/[^\s]+/g;
  (log.message.match(urlRegex) || []).forEach(url => urls.add(url));
});
console.log('Found URLs:', Array.from(urls))

// Check if images loaded
const imageLogsPresent = window.capturedLogs.some(log => 
  log.message.includes('IMAGE RESOLUTION')
);
console.log('Image resolution logs found:', imageLogsPresent)

// ============================================
// SHORTHAND COMMANDS
// ============================================

// Start → Wait → Stop → Download (all in one go)
// Just run these in sequence with waits:
startCapture(); // Step 1
// [Wait for page to load]
stopCapture(); saveLogs(); // Step 2-3
