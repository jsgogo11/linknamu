export type LinkItem = {
  id: string;
  title: string;
  emoji: string;
  // 주소가 아직 없으면 비워두세요. 클릭되지 않는 빈 칸으로 보입니다.
  url?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.svg",
  links: [
    { id: "github", title: "깃허브", emoji: "🎡", url: "https://github.com/jsgogo11" },
    { id: "blog", title: "블로그", emoji: "🎠" },
    { id: "email", title: "이메일", emoji: "🥽" },
    { id: "instagram", title: "인스타그램", emoji: "👑" },
  ],
};
