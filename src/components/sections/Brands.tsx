import Awash from "../../assets/brands/Awash International Bank ( No text ) Logo.svg";
import Zemen from "../../assets/brands/Zemen Bank Logo.svg";
import Mice from "../../assets/brands/MICE Logo.svg";
import EthiTele from "../../assets/brands/Ethio Telecom Logo.svg";

export default function Brands() {
  return (
    <div className="mx-auto mt-3.5 flex max-w-4xl flex-wrap items-center justify-center gap-16">
      <img
        src={Awash}
        alt="Awash Bank logo"
        className="h-12 w-auto grayscale"
      />
      <img
        src={Zemen}
        alt="Zemen Bank logo"
        className="h-12 w-auto grayscale"
      />
      <img src={Mice} alt="MICE logo" className="h-12 w-auto grayscale" />
      <img
        src={EthiTele}
        alt="Ethio Telecom logo"
        className="h-12 w-auto grayscale"
      />
    </div>
  );
}
