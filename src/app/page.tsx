import { EggLoader } from "@/components/not-found/egg-loader";
import { Interactive404 } from "@/components/not-found/interactive-404";

export default function Home() {
  return (
    <EggLoader>
      <Interactive404 />
    </EggLoader>
  );
}

