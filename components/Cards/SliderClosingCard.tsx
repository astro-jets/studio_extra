"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

type AnimatedCardProps = {
    words: string[];
    href: string;
    icon: React.ReactNode;
};

export default function SliderClosingCard({ words, href, icon }: AnimatedCardProps) {
    return (
        <Link
            href={href}
            className="min-w-[200px] bg-white dark:bg-[#101010d8] backdrop-blur rounded-lg p-3 shadow-sm"
        >
            {/* Icon bounce */}
            <div className="relative flex items-center justify-center h-40">
                <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{ repeat: Infinity, duration: 1.7 }}
                >
                    {icon}
                </motion.div>
            </div>

            {/* Animated words */}
            <div className="p-2 flex space-x-2 justify-center">
                {words.map((word, index) => (
                    <motion.div
                        key={index}
                        className="text-sm text-center text-white font-medium inline"
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 1,
                            delay: index * 0.1,
                        }}
                    >
                        {word}
                    </motion.div>
                ))}
            </div>
        </Link>
    );
}
