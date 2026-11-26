import { BusinessDetail } from "../../../components/business-detail";
import { businesses } from "../../../components/business-data";
import { createPageMetadata } from "../../../lib/metadata";

const creativeStudio = businesses[2];

export const metadata = createPageMetadata(
  "OEG Creative Studio",
  "Where business gets creative. High-impact advertising campaigns, promotional videos, product advertising and social media content from On-Eaglewings Group.",
);

export default function CreativeStudioPage() {
  return <BusinessDetail business={creativeStudio} />;
}
