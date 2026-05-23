"use client";

import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

export const Navigation = () => {
  return (
    <div className="border-b border-[var(--foreground)/10]">
      <div className="flex container h-16 items-center justify-between px-4 mx-auto">
        
        {/* Logo */}
        <div className="text-xl font-semibold">
          RAG Chatbot
        </div>

        {/* Auth */}
        <div className="flex  gap-2">
          
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="ghost">
                Sign in
              </Button>
            </SignInButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>

        </div>

      </div>
    </div>
  );
};