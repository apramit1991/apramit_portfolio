import { usePortfolioChat } from "@/hooks/use-portfolio-chat";
import { Stage } from "./stage";

// The conversation engine is unchanged; Stage only decides how it looks and moves.
export function App() {
  const chat = usePortfolioChat();
  return <Stage messages={chat.messages} isTyping={chat.isTyping} send={chat.send} />;
}
