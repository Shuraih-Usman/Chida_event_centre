import { ChidaEventCentreClient } from "@/components/ChidaEventCentreClient";
import { getHalls } from "@/services/venueService";

async function getCachedHalls() {
  "use cache";
  return getHalls();
}

export default async function HomePage() {
  const hallsResponse = await getCachedHalls();
  return <ChidaEventCentreClient halls={hallsResponse.data} />;
}
