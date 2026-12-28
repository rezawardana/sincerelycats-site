import { pageMetadata } from "@/lib/metadata";
import { CatHotel } from "@/views/CatHotel";

export const metadata = pageMetadata("en", "hotel");

export default function Page() {
  return <CatHotel locale="en" />;
}
