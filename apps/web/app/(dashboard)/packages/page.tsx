import { prisma } from "@/lib/prisma";

import PageHeader from "@/components/ui/PageHeader";
import StatsCard from "@/components/ui/StatsCard";

import PackageModal from "@/components/packages/PackageModal";
import PackageTable from "@/components/packages/PackageTable";

export default async function PackagesPage() {

  const packages = await prisma.package.findMany({
    include: {
      serviceCategory: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-8">

      <PageHeader
        title="Packages"
        description="Manage all photography packages."
      >
        <PackageModal />
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-3">

        <StatsCard
          title="Total Packages"
          value={packages.length}
        />

        <StatsCard
          title="Wedding Packages"
          value={
            packages.filter(
              (p) =>
                p.serviceCategory.name ===
                "Wedding"
            ).length
          }
          color="text-green-600"
        />

        <StatsCard
          title="Other Packages"
          value={
            packages.filter(
              (p) =>
                p.serviceCategory.name !==
                "Wedding"
            ).length
          }
          color="text-purple-600"
        />

      </div>

      <PackageTable
        packages={packages}
      />

    </div>
  );
}