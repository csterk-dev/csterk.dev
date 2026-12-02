import type { Metadata } from "next";
import "../styles/home.css";
import { JsonLd } from "../components/atoms/JsonLd";
import { Hero } from "../components/home/Hero";
import { HomeMotion } from "../components/home/HomeMotion";
import { HowIWork } from "../components/home/HowIWork";
import { Statement } from "../components/home/Statement";
import { WhereIHelp } from "../components/home/WhereIHelp";
import { HomeContent } from "../components/templates/HomeContent";
import { PERSON_STRUCTURED_DATA, SITE_NAME, WEBSITE_STRUCTURED_DATA } from "../constants/site.config";

export const metadata: Metadata = {
  // The layout title template does not apply to a page in the same segment.
  title: { absolute: `Home | ${SITE_NAME}` }
};

const Home = () => (
  <>
    <JsonLd data={WEBSITE_STRUCTURED_DATA} />
    <JsonLd data={PERSON_STRUCTURED_DATA} />
    <HomeMotion />
    <Hero />
    <Statement />
    <WhereIHelp />
    <HowIWork />
    <HomeContent />
  </>
);

export default Home;
