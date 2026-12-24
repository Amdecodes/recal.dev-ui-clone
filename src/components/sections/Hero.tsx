import ButtonRounded from "../ui/ButtonRounded";
import CodeSnippet from "./CodeSnippet";

export default function Hero() {
  return (
    <section className="min-h-[80vh] text-center mt-16 px-6">
      <div className="text-6xl text-white font-medium">You Can Ship</div>
      <div className="text-7xl italic font-serif text-white font-semibold">
        Calendar & Scheduling
      </div>
      <div className="text-7xl text-white font-medium">in Seconds</div>
      <p className="text-white text-lg font-semibold mt-4">
        Skip 3 months of integration hell. <br /> Use our SDK. Ship today.
      </p>
      <ButtonRounded />
      <CodeSnippet />
    </section>
  );
}
