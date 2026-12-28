module.exports = (props) => {
  const { slugHelper } = props || {};
  const Layout = { siteName: "HBHBlogs", SiteNameConfig: { icon: "✍️" } };
  const Sidebar = ((LucideIcons) => {
    const returner = [
      {
        items: [
          { icon: "🎨", label: "CSS Relative Colors", href: "css-relative-colors", description: "Dynamically generate lighter, darker, vibrant, and transparent color variations using native CSS without JavaScript." }
        ],
      },
    ];
    slugHelper(returner, ((name, label) => { return `/${label.toLowerCase()}`; }));
    return returner;
  });
  const configs = {
    storageName: "hbhblogs-favourite", basePath: "",
    heading: "Welcome to HBHBlogs", heading2: "Our Blogs",
  };
  return { Layout, Sidebar, configs };
};