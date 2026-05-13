import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/', // যদি কোনো সিক্রেট ফোল্ডার থাকে যেটা গুগলে দেখাতে চান না
    },
    sitemap: 'https://susanta.bongobiz.com/sitemap.xml',
  };
}