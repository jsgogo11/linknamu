import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 색의 겹 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-14px_rgba(50,90,150,0.45),0_4px_12px_-4px_rgba(50,90,150,0.2)] ring-1 ring-white/80">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          preload
          className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-slate-500">{bio}</p>
    </header>
  );
}
