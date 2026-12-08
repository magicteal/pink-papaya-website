import CtaBanner from "@/components/ui/CtaBanner";
import { bannerPhotos } from "@/lib/cms/bannerPhotos";

export default function CTASection({ content }: { content?: Record<string, string> }) {
  return (
    <CtaBanner
      title={content?.title || "Inquire for your *stay.*"}
      description={content?.description || undefined}
      href={content?.buttonHref || "/stays"}
      label={content?.buttonLabel || "Connect With Us"}
      photos={bannerPhotos(content?.photos)}
    />
  );
}
