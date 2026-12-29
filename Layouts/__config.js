module.exports = {
  SBM_App: { "*.docs": false, "*.blogs": false, "whatsapp-chat-viewer": false, "games": false },  // Hide-SideBar-APP
  SBM_Full: {
    "docs/main": true, "docs/*": false,
    "blogs/main": true, "blogs/*": false,
  }, // Hide-SideBar-Page
  NBM_App: { "*.tools": false, "*.games": false, /*"whatsapp-chat-viewer": true*/ }, // Hide-NavBar-APP
  NBM_Full: { "games/*": false }, // Hide-NavBar-Page
  ValidApps: ['main', 'docs', "blogs", 'love', 'tools', 'tube', 'dashboard', "whatsapp-chat-viewer", 'games'],
};
