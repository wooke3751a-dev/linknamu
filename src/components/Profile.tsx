import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 사진을 반투명 흰 테두리로 한 번 감싸 배경 위에 살짝 떠 보이게 합니다 */}
      <div className="rounded-full bg-white/60 p-1.5 shadow-[0_10px_30px_-12px_rgb(120_70_40/0.35)] ring-1 ring-white/80 backdrop-blur-md dark:bg-white/10 dark:ring-white/10">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={96}
          height={96}
          priority
          unoptimized={image.endsWith(".svg")}
          className="h-24 w-24 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-[1.375rem] font-semibold tracking-[-0.02em]">{name}</h1>
      <p className="mt-1.5 text-[0.9375rem] tracking-[-0.01em] text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </section>
  );
}
