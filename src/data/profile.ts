export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// TODO: 아래는 보여 주기용 더미 값입니다. 진짜 내용으로 바꿔 주세요.
// - image: public/ 폴더에 사진을 넣고 경로를 적으면 됩니다 (예: "/me.jpg").
// - links의 id는 클릭 수 집계 키로 쓰이니, 한 번 정하면 바꾸지 않는 게 좋습니다.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "instagram", title: "인스타그램", url: "https://www.instagram.com/" },
    { id: "youtube", title: "유튜브", url: "https://www.youtube.com/" },
  ],
};
