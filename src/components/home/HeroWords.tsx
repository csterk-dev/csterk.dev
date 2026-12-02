"use client";

import { Box } from "@chakra-ui/react";
import { type FC, useEffect, useState } from "react";

const CYCLE_INTERVAL_MS = 5000;
const LINE_HEIGHT_EM = 1.4;

/**
 * Cycles the words upward one line at a time. The first word is repeated at the end, so the last step
 * scrolls onto it and the list then resets without moving.
 */
export const HeroWords: FC<{ words: string[]; }> = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const lines = [...words, words[0]].map((word, position) => ({
    word,
    id: `${word}-${position}`
  }));

  useEffect(() => {
    const id = setInterval(() => {
      setAnimate(true);
      setIndex(previous => previous + 1);
    }, CYCLE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <Box
        aria-hidden="true"
        as="span"
        display="inline-block"
        h={`${LINE_HEIGHT_EM}em`}
        minW={{
          base: "5.2em",
          md: "4.6em"
        }}
        overflow="hidden"
        textAlign="left"
      >
        <Box
          as="span"
          display="flex"
          flexDirection="column"
          style={{
            transform: `translateY(-${index * LINE_HEIGHT_EM}em)`,
            transition: animate ? "transform 0.5s ease-out" : "none"
          }}
          onTransitionEnd={() => {
            if (index === words.length) {
              setAnimate(false);
              setIndex(0);
            }
          }}
        >
          {lines.map(({ word, id }) => (
            <Box
              key={id} as="span" color="accent.primary"
              h={`${LINE_HEIGHT_EM}em`}>
              {word}
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
};
