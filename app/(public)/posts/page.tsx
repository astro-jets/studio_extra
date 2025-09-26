"use client"

import Loader from "@/components/loader/Loader";
import { useRef, useState } from "react";
import { BsBell, BsGear, BsSearch, } from "react-icons/bs";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from '@gsap/react'
import GlasmorphicBlogPost from "./templates/BlogPostComponent";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, CustomEase);

const PostsPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const posts = gsap.utils.toArray<HTMLDivElement>(".post");

        // Animate images and text with advanced effects
        posts.forEach((post, i) => {
            const image = post.querySelector(".image");
            const text = post.querySelector(".text");
            const icon = post.querySelectorAll(".icon");
            const blogpost = post.querySelector(".blogpost");

            gsap.timeline({
                scrollTrigger: {
                    trigger: post,
                    start: "top 50%",
                    end: "bottom 90%",
                    scrub: 1,
                },
            })
                .fromTo(
                    blogpost,
                    { scale: 0, opacity: 0 },
                    { scale: 1, opacity: 1, duration: .8, ease: "power4.out" }
                )
                .fromTo(
                    image,
                    { rotateX: -80, opacity: 0 },
                    { rotateX: 0, opacity: 1, duration: 1, delay: .5, ease: "power2.out" }
                )
                .fromTo(
                    text,
                    { x: 100, opacity: 0 },
                    { x: 0, opacity: 1, delay: 1.5, duration: 2.5, ease: "expo.out" },
                    "-=1"
                )
                .fromTo(
                    icon,
                    { y: 100, opacity: 0.5 },
                    { y: 0, opacity: 1, duration: 1.2, stagger: 0.4, ease: "power4.inOut" },
                    "-=1"
                );
        });

        // Floating icons with 3D rotation
        gsap.to(".floating-icon", {
            motionPath: {
                path: [
                    { x: 0, y: 0 },
                    { x: 50, y: -30 },
                    { x: 0, y: -60 },
                    { x: -50, y: -30 },
                    { x: 0, y: 0 },
                ],
                autoRotate: true,
            },
            duration: 8,
            repeat: -1,
            ease: "power1.inOut",
        });

        // Header animation with parallax effect
        const header = containerRef.current?.querySelector(".header");
        if (header) {
            gsap.fromTo(
                header,
                { opacity: 0, scale: 0.8, y: -50 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 2,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: header,
                        start: "top center",
                    },
                }
            );
        }

    }, []);
    return (
        <>
            <Loader />
            <div ref={containerRef} className="p-4 space-y-4 flex flex-col h-full pb-16">
                <GlasmorphicBlogPost
                    title="The Power of TypeScript"
                    excerpt="Repudiandae tenetur dolorum est vero ullam, at nostrum dolore laboriosam repellendus labore laborum ducimus natus architecto. Exercitationem, neque quia et omnis magnam eos saepe at fugiat, ducimus, doloribus error obcaecati quae read more ..."
                    imageUrl="/images/posts/x3.jpg"
                />

                <GlasmorphicBlogPost
                    title="The Power of TypeScript"
                    excerpt="Exercitationem, neque quia et omnis magnam eos saepe at fugiat, ducimus, doloribus error obcaecati quae read more ..."
                    imageUrl="/images/posts/x1.jpg"
                />
                <GlasmorphicBlogPost
                    title="The Power of TypeScript"
                    excerpt="Repudiandae tenetur dolorum est vero ullam, at nostrum dolore laboriosam repellendus labore laborum ducimus natus architecto. Exercitationem, neque quia et omnis magnam eos saepe at fugiat, ducimus, doloribus error obcaecati quae read more ..."
                    imageUrl="/images/posts/x2.jpg"
                />
                <GlasmorphicBlogPost
                    title="The Power of TypeScript"
                    excerpt="Repudiandae tenetur dolorum est vero ullam, at nostrum dolore laboriosam repellendus labore laborum ducimus natus architecto. Exercitationem, neque quia et omnis magnam eos saepe at fugiat, ducimus, doloribus error obcaecati quae read more ..."
                    imageUrl="/images/posts/x4.jpg"
                />
            </div>
        </>
    );
}

export default PostsPage;