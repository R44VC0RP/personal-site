// Saved copies of posts from X. The videos and posters live in public/featured,
// because X's public embed endpoint no longer returns posts.
export type FeaturedVideo = {
  id: string;
  text: string;
  date: string;
  views: number;
  likes: number;
  replies: number;
  width: number;
  height: number;
};

export const featuredVideos: FeaturedVideo[] = [
  {
    id: "1883264567985504575",
    text: "i made a tool to make applying to a job application as easy as a few clicks",
    date: "2025-01-25",
    views: 222789,
    likes: 1722,
    replies: 75,
    width: 1674,
    height: 966
  },
  {
    id: "1920811957986214208",
    text: "i made the smartest (and fastest) todo app ever locally cached, sleek, and open source",
    date: "2025-05-09",
    views: 155326,
    likes: 1297,
    replies: 64,
    width: 1856,
    height: 1080
  },
  {
    id: "1930122145650356566",
    text: "i built the first ever email to webhook platform sub 300ms processing, beautiful UI and open source try it for free below",
    date: "2025-06-04",
    views: 100229,
    likes: 519,
    replies: 69,
    width: 3840,
    height: 2160
  },
  {
    id: "1987505818678493485",
    text: "Introducing: Replybound - your new way to handle email, without ever leaving Slack. Email inside Slack, natively.",
    date: "2025-11-09",
    views: 84537,
    likes: 305,
    replies: 50,
    width: 1920,
    height: 1080
  },
  {
    id: "1914694062122107386",
    text: "updates to the world's fastest todo app ✅ 10x smoother and less rerenders (thanks react scan) ✅ masonry like adjustments ✅ fully usable on mobile ✅ 10x faster builds on @vercel nextjs 15.3 🔄 enhanced !remindme system for emails 🔄 drag and drop capabilities (thanks @shawniewx)",
    date: "2025-04-22",
    views: 25115,
    likes: 210,
    replies: 19,
    width: 1234,
    height: 722
  }
];
