import { CATEGORIES, getCategory } from "../data/news";

// Real photos (originally from Unsplash), stored locally. Each post gets its own photo; the section photo is the fallback.
const SEED_PHOTOS = {
  1: "1529107386315-e1a2ed48a620",
  2: "1529107386315-e1a2ed48a620",
  3: "1529107386315-e1a2ed48a620",
  4: "1611974789855-9c2a0a7236a3",
  5: "1460925895917-afdab827c52f",
  6: "1460925895917-afdab827c52f",
  7: "1579952363873-27f3bade9f55",
  8: "1461896836934-ffe607ba8211",
  9: "1579952363873-27f3bade9f55",
  10: "1593113598332-cd288d649433",
  11: "1509062522246-3755977927d7",
  12: "1507842217343-583bb7270b66",
};

// Photos are saved in public/photos, so they load even when external sites are blocked.
// (width is kept so existing calls still work; the saved files are 1600px wide.)
export function photoUrl(photoId) {
  return `/photos/${photoId}.jpg`;
}

// Photo for a story: its own image if it has one, else its photo, else the section photo.
export function coverUrl(post, width = 800) {
  if (post.image) return post.image;
  const photo = SEED_PHOTOS[post.id] ?? getCategory(post.category)?.imageId;
  return photo ? photoUrl(photo, width) : undefined;
}

export function sectionImage(slug, width = 1600) {
  const category = getCategory(slug) ?? CATEGORIES[0];
  return photoUrl(category.imageId, width);
}
