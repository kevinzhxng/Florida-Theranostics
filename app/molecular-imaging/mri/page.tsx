import ImagingServicePage from "@/components/imaging/ImagingServicePage";
import { getImagingPage, imagingMetadata } from "@/lib/sanity/imaging";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return imagingMetadata((await getImagingPage("mri")).content);
}

export default async function MriPage() {
  return <ImagingServicePage {...await getImagingPage("mri")} />;
}
