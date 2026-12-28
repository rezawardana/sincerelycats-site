import { pageMetadata } from "@/lib/metadata";
import { Trinkets } from "@/views/Trinkets";

export const metadata = pageMetadata("en", "trinkets");

export default function Page() {
  return <Trinkets locale="en" />;
}
