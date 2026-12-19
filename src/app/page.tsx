import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// wireframe.png 레이아웃: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[26rem] flex-col items-center px-7 pb-20 pt-24 sm:pt-28">
      <ThemeToggle />
      <div className="w-full motion-safe:animate-fade-up">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      </div>
      <div className="w-full motion-safe:animate-fade-up [animation-delay:120ms]">
        <LinkList links={profile.links} />
      </div>
    </main>
  );
}
