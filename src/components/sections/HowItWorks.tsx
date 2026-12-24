import Img from "../../assets/howItWorks.png";

export default function HowItWorks() {
  return (
    <div>
      <h1 className="text-5xl font-bold mt-16 pl-24 ">How It Works</h1>
      <img
        src={Img}
        width={2400}
        height={1350}
        className="mx-auto  mt-8 h-auto w-full max-w-2xl"
      />
    </div>
  );
}
