module.exports = (props) => {
  const { slugHelper } = props || {};
  const Layout = { siteName: "HBHDocs", SiteNameConfig: { icon: "📚" } };
  const Sidebar = ((LucideIcons) => {
    const returner = [
      {
        name: "HBH-NPM",
        items: [
          { icon: '🧩', label: "HBH-CCL" },
          { icon: '🌀', label: "HBH-CLI.S" },
          { icon: '📦', label: "HBH-DBMS" },
          { icon: '⚡', label: "HBH-DER" },
          { icon: '🚀', label: "HBH-DEVE" },
          { icon: '🗂️', label: "HBH-FS" },
          { icon: '♻️', label: "HBH-LogRotator" },
          { icon: '🌟', label: "HBH-Nodes" },
          { icon: '🪝', label: "HBH-Proxies" },
          { icon: '🏗️', label: "HBH-PSM" },
          { icon: '🖌️📟', label: "HBH-Terminal" },
          { icon_concept: '💻➡️📱', icon: '🌐➡️📱', label: "HBH-Web2App" },
        ],
      }, {
        name: "HBH-System",
        items: [
          { icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="tube" x1="3" y1="3" x2="21" y2="21"><stop stop-color="#FB7185"/><stop offset="1" stop-color="#DC2626"/></linearGradient></defs><rect x="2" y="4" width="20" height="16" rx="5" fill="url(#tube)" fill-opacity=".16" stroke="url(#tube)" stroke-width="1.6"/><path d="M10 8.5a1 1 0 0 0-1.5.87v5.26a1 1 0 0 0 1.5.87l5-2.63a1 1 0 0 0 0-1.74l-5-2.63Z" fill="url(#tube)"/><path d="M8 2.5h8" stroke="#FB7185" stroke-width="1.8" stroke-linecap="round"/></svg>`, label: "HBHTube", href: "hbhsystem-tube", description: "A unified content publishing platform with an automated timeline engine for videos, CodePen projects, and complete web experiences." },
          { icon: "💬", label: "WhatsApp Chat Viewer", href: "hbhsystem-whatsapp-chat-viewer", description: "A simple chat viewer that transforms exported WhatsApp conversations into an organized messaging interface with media support and message search." },
        ],
      },
    ];
    slugHelper(returner, ((name, label) => { return `/${label.toLowerCase()}`; }));
    return returner;
  });
  const configs = {
    storageName: "hbhdocs-favourite", basePath: "",
    heading: "Welcome to HBHDocs", heading2: "Our Documentations",
  };
  return { Layout, Sidebar, configs };
};