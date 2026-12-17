import { getCollection } from 'astro:content';

export const SITE = {
  name: 'minwunnn',
  author: 'Minh Quân',
  email: 'minhquanvo06@gmail.com',
  tiktok: 'https://www.tiktok.com/@minwunnn',
  tiktokHandle: '@minwunnn',
  tagline: 'Slide động, mô phỏng tương tác và video ngắn về kiến thức Dược.',
};

export const TYPE_LABEL = { slide: 'Slide', video: 'Video', web: 'Web' };

// Bỏ dấu tiếng Việt để làm đường dẫn: "Thuốc chẹn beta" -> "thuoc-chen-beta"
export function vnSlug(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(d) {
  if (!d) return '';
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
}

// Tất cả bài (kể cả nháp), dùng để kiểm tra trùng mã và tính mã kế tiếp.
export async function getAllPosts() {
  const all = await getCollection('posts');
  const items = all.map((p) => ({
    ...p,
    slug: vnSlug(p.data.slug || p.id),
  }));

  // Chặn build nếu trùng mã số hoặc trùng đường dẫn, để không bao giờ dùng lại mã.
  const seenCode = new Map();
  const seenSlug = new Map();
  for (const p of items) {
    if (seenCode.has(p.data.code)) {
      throw new Error(`Trùng mã ${p.data.code}: "${p.data.title}" và "${seenCode.get(p.data.code)}". Mỗi bài cần một mã riêng.`);
    }
    if (seenSlug.has(p.slug)) {
      throw new Error(`Trùng đường dẫn "${p.slug}": "${p.data.title}" và "${seenSlug.get(p.slug)}".`);
    }
    seenCode.set(p.data.code, p.data.title);
    seenSlug.set(p.slug, p.data.title);
  }
  return items;
}

// Bài đang hiện trên site, mới nhất trước.
export async function getPosts() {
  const items = (await getAllPosts()).filter((p) => !p.data.hidden);
  return items.sort((a, b) => {
    const da = a.data.date ? a.data.date.getTime() : 0;
    const db = b.data.date ? b.data.date.getTime() : 0;
    return db - da || b.data.code - a.data.code;
  });
}

export async function getNextCode() {
  const all = await getAllPosts();
  return all.reduce((m, p) => Math.max(m, p.data.code), 0) + 1;
}

export function lastUpdated(posts) {
  let best = null;
  for (const p of posts) {
    const d = p.data.updated || p.data.date;
    if (d && (!best || d > best)) best = d;
  }
  return best;
}
