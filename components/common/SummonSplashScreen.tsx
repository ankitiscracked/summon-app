import Image from "next/image";
import summonLogo from "../../public/Summon.png";

export default function SummonSplashScreen() {
  return (
    <div className="grid place-items-center">
      <Image src={summonLogo} alt="Summon Logo" />
    </div>
  );
}
