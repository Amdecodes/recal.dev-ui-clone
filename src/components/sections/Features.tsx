import { Webhook, Braces, Bot } from "lucide-react";
export default function Features() {
  return (
    <div className="mt-40">
      <h2 className="text-4xl font-light pl-24">
        Support Google, Outlook & co, <br /> but never think about them.
      </h2>
      <section className="flex mx-auto items-center justify-center gap-48 mt-20">
        <span>
          <h1 className="font-extrabold text-6xl">51M+</h1>
          <p className="mt-1.5 pl-14 text-gray-700">Events Created</p>
        </span>
        <span>
          <h1 className="font-extrabold text-6xl">99.9%</h1>
          <p className="mt-1.5 pl-14 text-gray-700">Up Time</p>
        </span>
        <span>
          <h1 className="font-extrabold text-6xl">112K+</h1>
          <p className="mt-1.5 pl-14 text-gray-700">Bookings by Agents</p>
        </span>
      </section>
      <h2 className="text-4xl font-semibold pl-24 mt-16">
        Effortlessly To Production.
      </h2>
      <p className="pl-24 text-gray-700 mt-2.5">
        You get a wide set of tools to <br />
        integrate Recal in any workflow.
      </p>
      <section className="flex mx-auto items-center justify-center gap-10 mt-20">
        <span>
          <Webhook size={32} />
          <h2 className="font-semibold text-lg my-2.5">API</h2>
          <p className="text-gray-700 text-sm">
            Standard REST patterns, webhook support,
            <br /> comprehensive error codes. Build your own abstraction <br />{" "}
            layer exactly how you want it.
          </p>
        </span>
        <span>
          <Braces size={32} />
          <h2 className="font-semibold text-lg my-2.5">SDK</h2>
          <p className="text-gray-700 text-sm">
            npm install and you're ready. TypeScript types <br /> included and
            promise-based. Handles retries and <br /> edge cases so you don't
            have to.
          </p>
        </span>
        <span>
          <Bot size={32} />
          <h2 className="font-semibold text-lg my-2.5">MCP</h2>
          <p className="text-gray-700 text-sm">
            Calendar operations as tool calls. Your LLM can check <br />{" "}
            availability, book meetings, manage calendars without <br /> custom
            code.
          </p>
        </span>
      </section>
    </div>
  );
}
