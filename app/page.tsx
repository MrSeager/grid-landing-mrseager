//Components
import HeaderNav from "@/components/HeaderNav";
import MainComponent from "@/components/MainComponent";
import FooterComponent from "@/components/FooterComponent";

export default function Home() {
  return (
    <div className="select-none bg-[#2a54fe] flex flex-col flex-1 items-center justify-center font-sans text-white">
      <div className="relative w-full max-w-[120rem] overflow-hidden">
        <HeaderNav />
        <MainComponent />
        <FooterComponent />
      </div>
    </div>
  );
}
