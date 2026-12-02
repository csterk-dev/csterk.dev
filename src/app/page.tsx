import type { Metadata } from "next";
import { JsonLd } from "../components/atoms/JsonLd";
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
    <HomeContent />
  </>
);

export default Home;
