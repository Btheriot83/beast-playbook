import { HomeDashboard } from "@/components/HomeDashboard";
import { getAllLessons } from "@/lib/lessons";

export default function HomePage() {
  const lessons = getAllLessons();
  return <HomeDashboard lessons={lessons} />;
}
