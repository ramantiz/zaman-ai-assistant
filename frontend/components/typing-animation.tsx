"use client";

import { useState, useEffect } from "react";

interface TypingAnimationProps {
  prompts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

export function TypingAnimation({
  prompts,
  typingSpeed = 100,
  deletingSpeed = 60,
  pauseDuration = 2500,
  className = "",
}: TypingAnimationProps) {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentPrompt = prompts[currentPromptIndex];

    if (isPaused) {
      const pauseTimeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(pauseTimeout);
    }

    if (!isDeleting && currentText === currentPrompt) {
      setIsPaused(true);
      return;
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentPromptIndex((prev) => (prev + 1) % prompts.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        if (isDeleting) {
          setCurrentText(currentPrompt.substring(0, currentText.length - 1));
        } else {
          setCurrentText(currentPrompt.substring(0, currentText.length + 1));
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [
    currentText,
    isDeleting,
    isPaused,
    currentPromptIndex,
    prompts,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return (
    <div className={`flex items-center ${className}`}>
      <span className="text-muted-foreground">{currentText}</span>
      <span className="inline-block w-0.5 h-5 bg-[#2D9A86] animate-pulse ml-1"></span>
    </div>
  );
}
