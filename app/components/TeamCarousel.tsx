"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface TeamMember {
  name: string;
  title: string;
  photo: string;
  logos: string;
}

export default function TeamCarousel({
  members,
  title,
}: {
  members: TeamMember[];
  title?: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 248 + 64; // min-w + gap
    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Mobile header row: title left + arrows right */}
      <div className="mb-8 flex items-center justify-between gap-4 px-3 md:mb-12 md:px-0">
        {title}
        <div className="flex items-center gap-3 md:hidden">
          <motion.button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            animate={{ opacity: canScrollLeft ? 1 : 0.25 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              shapeRendering="geometricPrecision"
            >
              <circle cx="16" cy="16" r="15" stroke="#aaa9a2" strokeWidth="1" />
              <path d="M18 11L13 16L18 21" stroke="#aaa9a2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            animate={{ opacity: canScrollRight ? 1 : 0.25 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              shapeRendering="geometricPrecision"
            >
              <circle cx="16" cy="16" r="15" stroke="#aaa9a2" strokeWidth="1" />
              <path d="M14 11L19 16L14 21" stroke="#aaa9a2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Card strip */}
      <div
        ref={scrollRef}
        className="scrollbar-hide flex gap-16 overflow-x-auto px-3 pb-4 md:grid md:grid-cols-4 md:gap-x-[64px] md:gap-y-0 md:overflow-visible md:px-0 md:pb-0"
      >
        {members.map((member) => (
          <div
            key={member.title}
            className="flex min-w-[248px] flex-col md:min-w-0"
          >
            {/* Photo */}
            <div className="relative aspect-[248/309] w-full overflow-hidden">
              <Image
                src={member.photo}
                alt={member.name.replace("\n", " ")}
                fill
                className="object-cover"
              />
            </div>
            {/* Info */}
            <div className="mt-10 md:mt-[60px]">
              <h3 className="whitespace-pre-line text-[22px] font-extrabold leading-[0.9] text-volund-light md:text-[28px] md:leading-[1.1]">
                {member.name}
              </h3>
              <div className="mt-1 flex items-center justify-between gap-4">
                <p className="text-sm font-medium leading-[1.3] text-volund-muted md:text-xl">
                  {member.title}
                </p>
                <a
                  href="#"
                  aria-label={`${member.name.replace("\n", " ")} LinkedIn`}
                  className="flex-shrink-0"
                >
                  <Image
                    src="/images/icon-linkedin-small.svg"
                    alt=""
                    width={24}
                    height={23}
                  />
                </a>
              </div>
            </div>
            {/* Divider */}
            <div className="my-5 h-px w-full bg-volund-subtle md:my-8" />
            {/* Employer logos */}
            <div>
              <Image
                src={member.logos}
                alt={`${member.name.replace("\n", " ")} previous experience`}
                width={248}
                height={73}
                className="h-auto w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
