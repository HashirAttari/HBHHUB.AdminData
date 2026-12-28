module.exports = (props) => {
  const Layout = {
    siteName: "Whatsapp Chat Viewer", sidebarToggle: false, SiteNameConfig: { icon: "💬" }, pages: [
      { label: "Docs", href: "{{websiteBase.protocol}}//docs.{{websiteBase.host}}/hbhsystem-{{siteName}}" },
    ]
  };
  const Sidebar = ((LucideIcons, { websiteBase } = {}) => {
    return [{ items: [] }];
  });
  return { Layout, Sidebar };
};
