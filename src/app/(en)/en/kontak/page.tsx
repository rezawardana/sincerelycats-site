import { pageMetadata } from "@/lib/metadata";
import { Kontak } from "@/views/Kontak";

export const metadata = pageMetadata("en", "contact");

export default function Page() {
  return <Kontak locale="en" />;
}
