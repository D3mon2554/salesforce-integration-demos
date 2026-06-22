module.exports = {
  siteUrl: 'https://sandboxlogic.com',
  generateRobotsTxt: true, // Automatically generate robots.txt
  changefreq: 'weekly', // Default update frequency for pages
  priority: 0.7, // Default priority for all pages
  sitemapSize: 5000, // Max URLs per sitemap file
  exclude: ['/admin/blogs', '/login', '/project'], // Exclude these paths from sitemap
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://sandboxlogic.com/sitemap-0.xml',
    ],
  },
};
