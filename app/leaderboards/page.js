import { redirect } from "next/navigation";
import { LEADERBOARDS } from "@/app/lib/leaderboards";

export default function LeaderboardsIndex() {
  redirect(`/leaderboards/${LEADERBOARDS[0].slug}`);
}
