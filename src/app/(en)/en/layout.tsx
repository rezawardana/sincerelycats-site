import { RootShell } from "@/components/RootShell";
import { layoutMetadata } from "@/lib/metadata";

export const metadata = layoutMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
