import type { Metadata } from "next";
import "../styles/home.css";
import { About } from "../components/home/About";
import { Contact } from "../components/home/Contact";
import { Hero } from "../components/home/Hero";
import { HomeMotion } from "../components/home/HomeMotion";
import { HowIWork } from "../components/home/HowIWork";
import { Statement } from "../components/home/Statement";
import { Testimonial } from "../components/home/Testimonial";
import { WhereIHelp } from "../components/home/WhereIHelp";
import { Work } from "../components/home/Work";
import { Writing } from "../components/home/Writing";
import { JsonLd } from "../components/ui/JsonLd";
import { DEFAULT_SEO_CONFIG, PERSON_STRUCTURED_DATA, WEBSITE_STRUCTURED_DATA } from "../constants/site.config";
import { hasPublishedWriting, publishedWriting } from "../content";

export const metadata: Metadata = {
  // The layout title template does not apply to a page in the same segment.
  title: { absolute: DEFAULT_SEO_CONFIG.title }
};

const LATEST_POSTS = 3;

const Home = () => (
  <>
    <JsonLd data={WEBSITE_STRUCTURED_DATA} />
    <JsonLd data={PERSON_STRUCTURED_DATA} />
    <HomeMotion />
    <Hero />
    <Statement />
    <WhereIHelp />
    <HowIWork />
    <Work />
    <About />
    <Testimonial />
    {hasPublishedWriting ? <Writing posts={[...publishedWriting].sort((a, b) => b.date.localeCompare(a.date)).slice(0, LATEST_POSTS)} /> : null}
    <Contact />
  </>
);

export default Home;
