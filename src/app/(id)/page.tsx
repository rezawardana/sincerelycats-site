import { pageMetadata } from "@/lib/metadata";
import { Home } from "@/views/Home";

export const metadata = pageMetadata("id", "home");

export default function Page() {
  return <Home locale="id" />;
}
