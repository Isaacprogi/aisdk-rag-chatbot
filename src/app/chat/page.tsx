// "use client";

// import { Fragment } from "react";
// import { useChat } from "@ai-sdk/react";


// import {
//   Conversation,
//   ConversationContent,
//   ConversationScrollButton,
// } from "@/components/ai-elements/conversation";
// import { Loader } from "lucide-react";
// import { Message, MessageContent } from "@/components/ai-elements/message";
// import {
//   PromptInput,
//   PromptInputBody,
//   PromptInputTextarea,
//   PromptInputSubmit,
//   PromptInputTools,
//   PromptInputMessage,
// } from "@/components/ai-elements/prompt-input";
// import { useState } from "react";

// export default function RAGChatBot() {
//   const {
//     messages,
//     status,
//     sendMessage
//   } = useChat();

//   const [input,setInput] = useState('')

//   const handleSubmit = (message:PromptInputMessage)=>{
//     if(!message.text) return
//     sendMessage({text:message.text})
//     setInput("")
//   }

//   return (
//     <div className="flex h-screen w-screen flex-col items-center justify-between bg-gray-100 p-4">
//       {/* Chat Area */}
//       <Conversation className="w-full max-w-2xl flex-1">
//         <ConversationContent>
//           {messages.map((message) => (
//             <div key={message.id} className="mb-4">
//               {message.parts?.map((part, i) => {
//                 switch (part.type) {
//                   case "text":
//                     return (
//                       <Fragment key={`${message.id}-${i}`}>
//                         <Message from={message.role}>
//                           <MessageContent>
//                             <div className="whitespace-pre-wrap">{part.text}</div>
//                           </MessageContent>
//                         </Message>
//                       </Fragment>
//                     );
//                   default:
//                     return null;
//                 }
//               })}
//             </div>
//           ))}

//           {(
//             status === "submitted" || status === 'streaming'
//           ) && <Loader/>}
//         </ConversationContent>

//         <ConversationScrollButton />
//       </Conversation>

//       {/* Input Area */}
//       <div className="w-full max-w-2xl">
//           <PromptInput
//            onSubmit={handleSubmit}
//            className="mt-4  bg-red-500">
//             <PromptInputBody>
              
//               <PromptInputTextarea
//                 value={input}
//                 className=" overflow-none"
//                 onChange={(e)=>setInput(e.target.value)}
//                 placeholder="Type your message..."
//               />
//             </PromptInputBody>

//             {/* <PromptInputTools className="flex justify-end">
//               <PromptInputSubmit disabled={status === "streaming"}/>
//             </PromptInputTools> */}
//           </PromptInput>
//       </div>
//     </div>
//   );
// }



"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Loader2, SendHorizonal } from "lucide-react";

export default function RAGChatBot() {
  const { messages, status, sendMessage } = useChat();

  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    await sendMessage({
      text: input,
    });

    setInput("");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, status]);

  return (
    <div className="flex h-screen flex-col bg-[#0f172a] text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111827] px-6 py-4">
        <h1 className="text-lg font-semibold">RAG ChatBot</h1>
        <p className="text-sm text-gray-400">
          Ask anything about your documents
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
          {messages.length === 0 && (
            <div className="mt-20 text-center">
              <h2 className="text-3xl font-bold text-white">
                Welcome 👋
              </h2>

              <p className="mt-3 text-gray-400">
                Start chatting with your AI assistant
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-lg ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "border border-white/10 bg-[#1e293b] text-gray-100"
                }`}
              >
                {message.parts?.map((part, i) => {
                  if (part.type === "text") {
                    return (
                      <Fragment key={`${message.id}-${i}`}>
                        <div className="whitespace-pre-wrap text-sm leading-7">
                          {part.text}
                        </div>
                      </Fragment>
                    );
                  }

                  return null;
                })}
              </div>
            </div>
          ))}

          {(status === "submitted" || status === "streaming") && (
            <div className="flex items-center gap-2 text-gray-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm">AI is thinking...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-white/10 bg-[#111827] p-4">
        <div className="mx-auto flex w-full max-w-3xl items-end gap-3 rounded-2xl border border-white/10 bg-[#1e293b] p-3 shadow-xl">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something..."
            rows={1}
            className="max-h-40 flex-1 resize-none overflow-y-auto bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />

          <button
            onClick={handleSubmit}
            disabled={
              status === "submitted" ||
              status === "streaming" ||
              !input.trim()
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SendHorizonal className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}