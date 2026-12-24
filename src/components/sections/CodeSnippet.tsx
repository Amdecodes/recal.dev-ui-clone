import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeSnippet() {
  const codeString = `// create a new event
const newEvent = await recal.calendar.createEvent({
  userId: "alex",
  provider: "google",
  newEvent: {
    subject: "Rubber Duck Debugging Summit with Alex",
    location: "Berlin, Germany",
    start: new Date("2025-09-27T11:30:00.000Z"),
    end: new Date("2025-09-27T12:00:00.000Z"),
    attendees: [
      {
        email: "torben@recal.dev",
      },
    ],
  },
  options: {
    timeZone: "Europe/Berlin",
  },
});

// get free slots
const scheduling = await recal.scheduling.user({
  userId: "alex",
  startDate: new Date("2025-09-27"),
  endDate: new Date("2025-09-28"),
  options: {
    padding: 10,
    slotDuration: 30,
    earliestTimeEachDay: "09:00",
    latestTimeEachDay: "17:00",
    provider: "google",
    timeZone: "Europe/Berlin",
  },
});`;

  return (
    <div className="mt-10 w-full max-w-4xl overflow-hidden rounded-2xl text-left mx-auto">
      <SyntaxHighlighter
        language="javascript"
        style={oneLight}
        customStyle={{ margin: 0, padding: "1.25rem", fontSize: "1.25rem" }}
        codeTagProps={{ style: { fontFamily: "var(--font-code)" } }}
      >
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
}
