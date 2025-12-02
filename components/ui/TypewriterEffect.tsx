"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TypewriterEffectProps {
    words: string[];
    className?: string;
    cursorClassName?: string;
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseTime?: number;
}

export const TypewriterEffect = ({
    words,
    className = "",
    cursorClassName = "",
    typingSpeed = 100,
    deletingSpeed = 50,
    pauseTime = 2000,
}: TypewriterEffectProps) => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const word = words[currentWordIndex];

        const timer = setTimeout(() => {
            if (isDeleting) {
                setCurrentText(word.substring(0, currentText.length - 1));
            } else {
                setCurrentText(word.substring(0, currentText.length + 1));
            }

            if (!isDeleting && currentText === word) {
                setTimeout(() => setIsDeleting(true), pauseTime);
            } else if (isDeleting && currentText === "") {
                setIsDeleting(false);
                setCurrentWordIndex((prev) => (prev + 1) % words.length);
            }
        }, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

    return (
        <div className={`inline-flex items-center ${className}`}>
            <span>{currentText}</span>
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                }}
                className={`ml-1 inline-block w-[2px] h-[1em] bg-current ${cursorClassName}`}
            />
        </div>
    );
};
