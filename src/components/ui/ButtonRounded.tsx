import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ButtonRounded() {
  return (
    <Button className="group mx-auto mb-3.5 mt-10 flex h-auto w-fit gap-2 rounded-full bg-white p-1 pr-7 text-base font-semibold text-black hover:bg-white/90">
      <span className="grid size-12 place-items-center rounded-full bg-violet-600 text-white">
        <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
      </span>
      Get Started
    </Button>
  );
}
