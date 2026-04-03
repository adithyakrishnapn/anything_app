import { writeFile } from 'fs/promises';

const TARGET_PATH = 'public/sitemap.xml';
const sitemapCandidates = [
  process.env.SITEMAP_SOURCE_URL,
  'https://anything-server.onrender.com/sitemap.xml',
  'https://anythingapi.onrender.com/sitemap.xml'
].filter(Boolean);

async function downloadSitemap() {
  let lastError = null;

  for (const url of sitemapCandidates) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const xml = await response.text();
      if (!xml.includes('<urlset') && !xml.includes('<sitemapindex')) {
        throw new Error('Response is not a valid sitemap XML');
      }

      await writeFile(TARGET_PATH, xml, 'utf8');
      console.log(`✅ Synced sitemap from ${url} -> ${TARGET_PATH}`);
      return;
    } catch (err) {
      lastError = err;
      console.warn(`⚠️ Failed to sync sitemap from ${url}: ${err.message}`);
    }
  }

  throw lastError || new Error('No sitemap source URL succeeded');
}

await downloadSitemap();
