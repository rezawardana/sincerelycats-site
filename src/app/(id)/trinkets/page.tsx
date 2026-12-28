import { pageMetadata } from "@/lib/metadata";
import { Trinkets } from "@/views/Trinkets";

export const metadata = pageMetadata("id", "trinkets");

export default function Page() {
  return <Trinkets locale="id" />;
}
