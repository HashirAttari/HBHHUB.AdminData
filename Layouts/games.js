module.exports = (props) => {
  const { slugHelper } = props || {};
  const Layout = {
    siteName: "HBHGames", sidebarToggle: false, 
    SiteNameConfig: {
      icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="game" x1="3" y1="3" x2="21" y2="21"><stop stop-color="#38BDF8"/><stop offset="1" stop-color="#2563EB"/></linearGradient></defs><rect x="2" y="6" width="20" height="12" rx="6" fill="url(#game)" fill-opacity=".16" stroke="url(#game)" stroke-width="1.6"/><path d="M8 10v4M6 12h4" stroke="url(#game)" stroke-width="1.8" stroke-linecap="round"/><circle cx="15.5" cy="11" r="1.1" fill="url(#game)"/><circle cx="18" cy="13" r="1.1" fill="url(#game)"/></svg>`,
    }
  };

  const Sidebar = ((LucideIcons) => {
    const returner = [
      {
        items: [
          { icon: "🧩", label: "Bracket Match", href: "bracket-match" },
          { icon: "🎲", label: "Ludo", href: "ludo" },
          { icon: "🐍", label: "Snake & Ladder", href: "snake-ladder" },
          { icon: "⚫", label: "Draughts", href: "draughts" },
          { icon: "🏦", label: "Monopoly Light", href: "monopoly-light" },
          { icon: "🪙", label: "Carrom Board", href: "carrom-board" },
          { icon: "🔴", label: "Snooker", href: "snooker" },
          { icon: "🎱", label: "8-Ball Pool", href: "8-ball-pool" },
        ],
      },
    ];
    if (typeof slugHelper === "function") {
      slugHelper(returner, (name, label) => `/games/?type=${name}&name=${label}`);
    }
    return returner;
  });

  const configs = {
    heading: "Welcome to HBHGames",
    heading2: "Our Games",
    gridId: "games-grid",
    storageName: "hbhgames-favourite",
    basePath: "/",
    paragraph: "Play instant browser games in one place — lightweight, fast, and fun.",
  };

  return { Layout, Sidebar, configs };
};