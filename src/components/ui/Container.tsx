import { type ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

export default function container(props: ContainerProps) {
  return (
    <div className="mx-auto mt-3.5 w-full rounded-b-4xl px-6">
      {props.children}
    </div>
  );
}
