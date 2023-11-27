import Image from "next/image";
import summonLogo from "../../public/Summon.png";

export default function SummonSplashScreen() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Image src={summonLogo} alt="Summon Logo" />
    </div>
  );
}
