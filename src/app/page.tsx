"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Chat = {
  id: number;
  title: string;
  messages: Message[];
};

type FailedRequest = {
  chatId: number;
  question: string;
};

const sampleChats: Chat[] = [
  {
    id: 1,
    title: "Finding peace in difficult times",
    messages: [
      {
        role: "user",
        content: "How can I stay peaceful during difficult times?",
      },
      {
        role: "assistant",
        content:
          "The Bhagavad Gita teaches us to develop a steady mind even when life becomes challenging. Focus on what is within your control, accept what you cannot change, and take one thoughtful step at a time. Peace grows when we stop allowing every situation to control our inner world.",
      },
    ],
  },
  {
    id: 2,
    title: "Career and life direction",
    messages: [
      {
        role: "user",
        content: "I am confused about my career. What should I do?",
      },
      {
        role: "assistant",
        content:
          "When your career path feels uncertain, begin with your present responsibilities. The Gita encourages sincere action without excessive attachment to results. Identify your strengths, keep learning, and take consistent steps. You do not need to understand your entire future today.",
      },
    ],
  },
  {
    id: 3,
    title: "Overcoming fear of failure",
    messages: [
      {
        role: "user",
        content: "How do I overcome my fear of failure?",
      },
      {
        role: "assistant",
        content:
          "Fear of failure often comes from worrying too much about the outcome. The Gita reminds us to focus on our actions. Give your best effort, learn from your experiences, and remember that one setback does not define your journey.",
      },
    ],
  },
];

const suggestions = [
  {
    icon: "☀",
    title: "Finding inner peace",
    question: "How can I find inner peace?",
  },
  {
    icon: "✧",
    title: "Career guidance",
    question: "I feel confused about my career. Guide me.",
  },
  {
    icon: "♡",
    title: "Relationships",
    question: "How can I handle relationship problems?",
  },
  {
    icon: "◎",
    title: "Overcoming fear",
    question: "How can I overcome my fear of failure?",
  },
];

function getGuidance(question: string): string {
  const q = question.toLowerCase();

  if (
    q.includes("career") ||
    q.includes("job") ||
    q.includes("future") ||
    q.includes("study")
  ) {
    return "When you feel uncertain about your career, remember that your responsibility is to take sincere action. The Bhagavad Gita teaches us not to become overly attached to the results of our efforts. Start by identifying your goals, improving your skills, and taking one meaningful step each day. Your future becomes clearer through consistent action, patience, and self-belief.";
  }

  if (
    q.includes("fear") ||
    q.includes("failure") ||
    q.includes("afraid")
  ) {
    return "Fear often becomes stronger when we worry too much about outcomes. The Bhagavad Gita reminds us to focus on our actions rather than becoming controlled by expectations. Do your best, learn from mistakes, and allow yourself to grow. Remember, failure is an experience, not your identity.";
  }

  if (
    q.includes("stress") ||
    q.includes("anxiety") ||
    q.includes("peace") ||
    q.includes("sad") ||
    q.includes("overthinking")
  ) {
    return "The Bhagavad Gita teaches the importance of a balanced and steady mind. When life feels overwhelming, pause for a moment. Breathe slowly, understand what is within your control, and avoid trying to solve everything at once. Take one thoughtful step at a time. Inner peace develops through patience and self-awareness.";
  }

  if (
    q.includes("relationship") ||
    q.includes("love") ||
    q.includes("friend") ||
    q.includes("heartbreak")
  ) {
    return "The Gita encourages us to act with compassion, wisdom, and self-awareness. In relationships, communicate honestly, respect others, and maintain your own sense of self. You cannot control another person's decisions, but you can choose how you respond. Let kindness guide you without forgetting your own well-being.";
  }

  if (
    q.includes("motivation") ||
    q.includes("lazy") ||
    q.includes("discipline") ||
    q.includes("confidence")
  ) {
    return "The path to growth begins with small, consistent actions. The Bhagavad Gita encourages discipline and dedication to one's responsibilities. Do not wait for perfect motivation. Begin with a small task, remain consistent, and build confidence through your actions.";
  }

  if (
    q.includes("gita") ||
    q.includes("bhagavad") ||
    q.includes("krishna") ||
    q.includes("verse")
  ) {
    return "The Bhagavad Gita is a conversation between Lord Krishna and Arjuna about duty, wisdom, self-awareness, and the challenges of life. Its teachings encourage us to act with sincerity, develop inner balance, and approach difficult situations with clarity. Which teaching would you like to explore?";
  }

  return "Thank you for sharing your thoughts. I can help you reflect on life's challenges through the wisdom and teachings of the Bhagavad Gita. Try telling me a little more about your situation, such as whether you are facing stress, career confusion, relationship difficulties, or fear of failure. I will help you explore a thoughtful perspective. I do not have a directly verified Gita verse to cite for this particular question.";
}

export default function Home() {
  const [chats, setChats] = useState<Chat[]>(sampleChats);

  // Prevent initial sample data from overwriting saved conversations.
  const [hasLoadedChats, setHasLoadedChats] = useState(false);

  const [activeId, setActiveId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [failedRequest, setFailedRequest] =
    useState<FailedRequest | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((chat) => chat.id === activeId);

  // Restore conversations saved in this browser.
  useEffect(() => {
    try {
      const savedChats = window.localStorage.getItem("kaal-ai-chats");

      if (savedChats) {
        const parsedChats: unknown = JSON.parse(savedChats);

        // Validate saved data before using it.
        if (
          Array.isArray(parsedChats) &&
          parsedChats.every(
            (chat) =>
              chat &&
              typeof chat.id === "number" &&
              typeof chat.title === "string" &&
              Array.isArray(chat.messages) &&
              chat.messages.every(
                (message: unknown) =>
                  message &&
                  typeof message === "object" &&
                  "role" in message &&
                  "content" in message &&
                  ((message as Message).role === "user" ||
                    (message as Message).role === "assistant") &&
                  typeof (message as Message).content === "string"
              )
          )
        ) {
          setChats(parsedChats as Chat[]);
        }
      }
    } catch (error) {
      console.error("Unable to load KAAL AI conversations:", error);
    } finally {
      setHasLoadedChats(true);
    }
  }, []);

  // Save conversations whenever they change.
  useEffect(() => {
    if (!hasLoadedChats) return;

    try {
      window.localStorage.setItem(
        "kaal-ai-chats",
        JSON.stringify(chats)
      );
    } catch (error) {
      console.error("Unable to save KAAL AI conversations:", error);
    }
  }, [chats, hasLoadedChats]);

  // Automatically scroll to the latest message.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages.length, loading]);

  const startNewChat = () => {
    setActiveId(null);
    setInput("");
    setFailedRequest(null);
    setLoading(false);
    setMobileMenu(false);
  };

  const openChat = (id: number) => {
    setActiveId(id);
    setFailedRequest(null);
    setMobileMenu(false);
  };

  const generateReply = async (
    chatId: number,
    question: string
  ) => {
    setLoading(true);
    setFailedRequest(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1300));

      const answer = getGuidance(question);

      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: "assistant",
                    content: answer,
                  },
                ],
              }
            : chat
        )
      );
    } catch {
      setFailedRequest({ chatId, question });
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (question?: string) => {
    const text = (question ?? input).trim();

    if (!text || loading) return;

    const newId = activeId ?? Date.now();

    const userMessage: Message = {
      role: "user",
      content: text,
    };

    if (activeChat) {
      setChats((previous) =>
        previous.map((chat) =>
          chat.id === newId
            ? {
                ...chat,
                messages: [...chat.messages, userMessage],
              }
            : chat
        )
      );
    } else {
      const newChat: Chat = {
        id: newId,
        title:
          text.length > 34
            ? text.slice(0, 34) + "..."
            : text,
        messages: [userMessage],
      };

      setChats((previous) => [newChat, ...previous]);
      setActiveId(newId);
    }

    setInput("");
    setMobileMenu(false);

    await generateReply(newId, text);
  };

  const retryResponse = async () => {
    if (!failedRequest || loading) return;

    await generateReply(
      failedRequest.chatId,
      failedRequest.question
    );
  };

  return (
    <main className="flex h-[100dvh] overflow-hidden bg-[#FAF8F3] text-[#302C23]">

      {/* Mobile Overlay */}
      {mobileMenu && (
        <button
          aria-label="Close sidebar"
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[285px] flex-col border-r border-[#E9E2D5] bg-[#F3F0E8] transition-transform duration-300 md:relative md:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="flex items-center justify-between px-6 py-7">
          <div>
            <h1 className="text-[25px] font-semibold tracking-[0.17em] text-[#8A7046]">
              KAAL AI
            </h1>

            <p className="mt-1 text-[9px] tracking-[0.25em] text-[#9A907E]">
              WISDOM FOR EVERY MOMENT
            </p>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="text-2xl text-[#8B806D] md:hidden"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        {/* New Chat */}
        <div className="px-4">
          <button
            onClick={startNewChat}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#8D754D] px-4 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#745E3D] active:scale-[0.98]"
          >
            <span className="text-xl">+</span>
            New Conversation
          </button>
        </div>

        {/* History */}
        <div className="mt-9 flex-1 overflow-y-auto px-4">
          <div className="mb-4 flex items-center justify-between px-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A39883]">
              Recent Conversations
            </p>

            <span className="text-xs text-[#A39883]">
              {chats.length}
            </span>
          </div>

          <div className="space-y-1.5">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => openChat(chat.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] transition ${
                  activeId === chat.id
                    ? "bg-[#E8E0D0] text-[#705A37]"
                    : "text-[#77705F] hover:bg-[#EAE5DB]"
                }`}
              >
                <span className="text-base text-[#A18B65]">
                  ◷
                </span>

                <span className="min-w-0 flex-1 truncate">
                  {chat.title}
                </span>

                {activeId === chat.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#94794C]" />
                )}
              </button>
            ))}
          </div>

          {chats.length === 0 && (
            <p className="px-3 py-5 text-xs text-[#A39883]">
              Your conversations will appear here.
            </p>
          )}
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-[#E5DFD1] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C9A9] bg-[#E8DFC9] text-xl text-[#856B42]">
              ॐ
            </div>

            <div>
              <p className="text-sm font-medium text-[#68583C]">
                Your Space
              </p>

              <p className="text-[11px] text-[#9B927F]">
                A moment of reflection
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Section */}
      <section className="flex min-w-0 flex-1 flex-col">

        {/* Top Header */}
        <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#EAE5D9] bg-[#FAF8F3]/95 px-4 md:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg px-2 py-1 text-xl text-[#806C49] hover:bg-[#F0EBDD] md:hidden"
              aria-label="Open conversation history"
            >
              ☰
            </button>

            <div>
              <p className="text-sm font-medium tracking-wide text-[#74664B]">
                A space for wisdom
              </p>

              <p className="hidden text-[10px] text-[#A69A83] sm:block">
                Reflect. Understand. Grow.
              </p>
            </div>
          </div>

          <div className="rounded-full border border-[#E6DDCB] px-3 py-2 text-[9px] tracking-[0.12em] text-[#927D57] sm:text-[10px]">
            ANCIENT WISDOM · MODERN LIFE
          </div>
        </header>

        {/* Chat Content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 md:px-10 md:py-8">

          {/* Welcome / Empty State */}
          {!activeChat && (
            <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center py-5 text-center">

              <div className="mb-5 flex h-[62px] w-[62px] items-center justify-center rounded-full border border-[#E7DCC5] bg-[#F2EBDD] text-[32px] text-[#9B8052] shadow-sm">
                ॐ
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A18C65]">
                Welcome to KAAL AI
              </p>

              <h2 className="max-w-2xl text-[34px] font-normal leading-[1.15] tracking-tight text-[#514631] sm:text-5xl">
                Find clarity in every

                <span className="block font-serif italic text-[#A18759]">
                  moment.
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-[13px] leading-7 text-[#89816F] sm:text-sm">
                Life brings questions. Ancient wisdom brings perspective.
                Share what is on your mind and discover guidance inspired
                by the Bhagavad Gita.
              </p>

              {/* Gita Verse Card */}
              <div className="mt-8 w-full max-w-[620px] rounded-2xl border border-[#E9E0CF] bg-[#F5F0E5] p-5 text-left shadow-[0_5px_25px_rgba(105,83,47,0.04)] sm:mt-9 sm:p-7">

                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A8155] sm:text-[10px]">
                    A verse to reflect upon
                  </span>

                  <span className="text-xl text-[#A68D60]">
                    ✧
                  </span>
                </div>

                <div className="my-5 text-center">
                  <p className="font-serif text-[19px] leading-[2] text-[#705C3B] sm:text-[24px]">
                    कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
                    <br />
                    मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
                  </p>
                </div>

                <div className="h-px bg-[#E5DAC5]" />

                <p className="mt-5 text-[12px] leading-7 text-[#756C5B] sm:text-[13px]">
                  You have the right to perform your actions, but not
                  to control their fruits. Do not let the results be
                  your only motivation, and do not become attached
                  to inaction.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DAC5] pt-4">
                  <span className="text-[9px] font-semibold tracking-[0.12em] text-[#9B8969]">
                    BHAGAVAD GITA · 2.47
                  </span>

                  <span className="text-[10px] text-[#9B8969]">
                    Source: Bhagavad Gita, Chapter 2, Verse 47
                  </span>
                </div>
              </div>

              {/* Suggested Prompts */}
              <div className="mt-8 w-full max-w-[620px]">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A39883]">
                  What is on your mind today?
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {suggestions.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => sendMessage(item.question)}
                      className="group flex items-center gap-3 rounded-xl border border-[#E9E2D5] bg-white/70 px-4 py-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#BDA77F] hover:bg-white hover:shadow-sm"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2EBDD] text-lg text-[#987D4E]">
                        {item.icon}
                      </span>

                      <span className="flex-1 text-[12px] font-medium text-[#82765F]">
                        {item.title}
                      </span>

                      <span className="text-sm text-[#B3A17E] transition group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Active Conversation */}
          {activeChat && (
            <div className="mx-auto min-h-full max-w-3xl py-4">

              <div className="mb-9 text-center">
                <p className="text-[9px] font-semibold uppercase tracking-[0.23em] text-[#A18C65]">
                  Your conversation
                </p>

                <h2 className="mt-2 text-xl font-medium text-[#62543D]">
                  {activeChat.title}
                </h2>
              </div>

              <div className="space-y-7">
                {activeChat.messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5D9C0] bg-[#EFE6D3] text-lg text-[#92764A]">
                        ॐ
                      </div>
                    )}

                    <div
                      className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-5 py-4 text-[13px] leading-7 shadow-sm sm:max-w-[80%] ${
                        message.role === "user"
                          ? "rounded-br-sm bg-[#8D754D] text-white"
                          : "rounded-bl-sm border border-[#EAE3D7] bg-white text-[#625B4D]"
                      }`}
                    >
                      {message.content}
                    </div>

                    {message.role === "user" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8DDC8] text-sm text-[#806C49]">
                        You
                      </div>
                    )}
                  </div>
                ))}

                {/* Loading */}
                {loading && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE6D3] text-lg text-[#92764A]">
                      ॐ
                    </div>

                    <div className="rounded-2xl rounded-bl-sm border border-[#EAE3D7] bg-white px-5 py-4 text-xs text-[#927D57]">
                      Reflecting on your question

                      <span className="ml-2 inline-block animate-pulse">
                        ✧ ✧ ✧
                      </span>
                    </div>
                  </div>
                )}

                {/* Error and Retry */}
                {failedRequest?.chatId === activeId && (
                  <div className="ml-12 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    Something went wrong while generating a response.

                    <button
                      onClick={retryResponse}
                      disabled={loading}
                      className="ml-2 font-semibold underline disabled:opacity-50"
                    >
                      Try again
                    </button>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Composer */}
        <footer className="shrink-0 border-t border-[#EEE8DD] bg-[#FAF8F3] px-4 pb-3 pt-4 sm:px-7 md:px-10">

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-[#E7DFD0] bg-white px-4 py-2.5 shadow-[0_3px_14px_rgba(70,57,34,0.05)] transition focus-within:border-[#B9A47B] focus-within:shadow-md"
          >
            <span className="hidden text-lg text-[#A18B65] sm:block">
              ✧
            </span>

            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={loading}
              placeholder="Share what's on your mind..."
              className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-[#514A3D] outline-none placeholder:text-[#B3AA98] disabled:opacity-50"
              aria-label="Write your message"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8D754D] text-xl text-white transition hover:bg-[#735D3C] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              ↑
            </button>
          </form>

          <p className="mx-auto mt-3 max-w-3xl text-center text-[9px] leading-5 text-[#B1A792] sm:text-[10px]">
            KAAL AI offers illustrative guidance inspired by ancient wisdom.
            Responses are not a substitute for professional advice.
          </p>
        </footer>
      </section>
    </main>
  );
}