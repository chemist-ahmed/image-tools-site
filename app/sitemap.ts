import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // سنغير هذا الرابط لرابط موقعك الحقيقي بعد الرفع، لكن حاليًا اتركه هكذا
  const baseUrl = 'https://example.com' 
  
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/compress-image`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/convert-image`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/crop-image`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]
}