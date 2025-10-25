"use client";
import React from "react";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import { div } from "framer-motion/client";

interface AnimatedButtonProps {
    text: string;
    className?: string;
    containerClassName?: string;
    onClick?: () => void;
}

export function AnimatedButton({
    text,
    className = "text-white flex items-center space-x-2",
    containerClassName = "rounded-full",
    onClick
}: AnimatedButtonProps) {
    return (
        <div>
            <HoverBorderGradient
                containerClassName={containerClassName}
                as="button"
                className={className}
                onClick={onClick}
            >
                <span>{text}</span>
            </HoverBorderGradient>
        </div>

    );
}


