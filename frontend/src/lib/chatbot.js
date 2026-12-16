import { CATEGORIES, getCategory } from "../data/news";
import { sortPosts } from "./posts.js";

// A local, rule-based assistant. It only searches published posts,
// so it works without any backend or external AI service.

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "what", "whats", "about", "show", "tell",
  "me", "any", "are", "there", "give", "from", "this", "that", "have",
  "news", "story", "stories", "article", "articles", "please", "can", "you",
]);

const CATEGORY_KEYWORDS = {
  sports: ["sport", "football", "cricket", "match", "league", "athlete", "cup"],
  politics: ["politic", "election", "parliament", "government", "policy", "law", "vote"],
  economy: ["econom", "inflation", "bank", "business", "market", "jobs", "rates", "startup"],
  social: ["social", "community", "school", "education", "library", "health", "volunteer"],
};

function tokenize(text) {
  return text
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

function postLink(post) {
  return { to: `/article/${post.slug}`, label: post.title };
}

function listReply(intro, posts) {
  return { text: intro, links: posts.slice(0, 3).map(postLink) };
}

function scorePost(post, tokens) {
  const haystack = [post.title, post.summary, post.tags.join(" "), getCategory(post.category)?.name]
    .join(" ")
    .toLowerCase();
  return tokens.reduce((score, token) => (haystack.includes(token) ? score + 1 : score), 0);
}

// `posts` should be the published posts, newest first.
export function getBotReply(input, posts) {
  const text = input.trim().toLowerCase();

  if (!text) return { text: "Ask me about any story, or pick a topic below." };

  if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(text)) {
    return { text: "Hello! Ask about a topic, a story, or what's trending." };
  }

  if (/\b(help|what can you|how do you work)\b/.test(text)) {
    return {
      text: 'I can find stories by section (sports, politics, economy, social), show what\'s trending or latest, search by keyword such as "inflation", or explain how to submit your own story.',
    };
  }

  if (/\b(thanks|thank you|thx)\b/.test(text)) {
    return { text: "You're welcome! Anything else you'd like to read about?" };
  }

  if (/\b(write|submit|publish|upload|my story|my posts)\b/.test(text)) {
    return {
      text: "Open Write a story, fill in the form and publish. You can edit or delete any story under Manage stories.",
      links: [
        { to: "/write", label: "Write a story" },
        { to: "/manage", label: "Manage stories" },
      ],
    };
  }

  if (/\b(trending|popular|most read|top stories)\b/.test(text)) {
    const trending = posts.filter((p) => p.trending);
    return listReply("Here are the stories readers are talking about:", trending.length ? trending : posts);
  }

  if (/\b(latest|recent|newest|today)\b/.test(text)) {
    return listReply("Here's the latest:", posts);
  }

  for (const category of CATEGORIES) {
    const keywords = [category.slug, category.name.toLowerCase(), ...CATEGORY_KEYWORDS[category.slug]];
    if (keywords.some((k) => text.includes(k))) {
      const inSection = posts.filter((p) => p.category === category.slug);
      if (inSection.length === 0) {
        return { text: `There are no published ${category.name} stories yet.` };
      }
      return listReply(`Latest in ${category.name}:`, sortPosts(inSection));
    }
  }

  const tokens = tokenize(text);
  if (tokens.length > 0) {
    const ranked = posts
      .map((post) => ({ post, score: scorePost(post, tokens) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.post);

    if (ranked.length > 0) return listReply("I found these stories that match:", ranked);
  }

  return {
    text: "I couldn't find a story about that. Try a section like Sports, Politics, Economy or Social, or ask what's trending.",
  };
}

export const SUGGESTIONS = ["What's trending?", "Latest in Economy", "Show me Sports", "How do I submit a story?"];
