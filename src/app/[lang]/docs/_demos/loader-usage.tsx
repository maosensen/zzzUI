import { Button } from "@/components/zero/button";
import { Loader } from "@/components/zero/loader";

export default function LoaderUsage() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      <div className="flex items-center gap-4">
        <Loader size="sm" />
        <Loader size="md" motion="chase" />
        <Loader size="lg" motion="charge" />
      </div>
      {/* the text beside it says what is happening, so the loader itself stays silent */}
      <Button disabled>
        <Loader
          size="sm"
          motion="fill"
          label={null}
          className="text-zero-text-2"
        />
        Deploying
      </Button>
      <p className="flex items-center gap-3 font-medium text-zero-sm text-zero-text-2">
        <Loader size="sm" motion="scan" label={null} />
        Reading the route…
      </p>
      <p className="flex items-center gap-3 font-medium text-zero-danger text-zero-sm">
        <Loader
          size="sm"
          motion="hazard"
          label={null}
          className="text-zero-danger"
        />
        Gate 4 is shut tonight
      </p>
    </div>
  );
}
