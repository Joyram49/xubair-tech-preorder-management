import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function PreorderNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-foreground text-xl font-semibold">
        Preorder not found
      </h1>
      <p className="text-muted-foreground text-sm">
        This preorder may have been deleted or never existed.
      </p>
      <Button asChild>
        <Link href="/">Back to preorders</Link>
      </Button>
    </div>
  );
}
