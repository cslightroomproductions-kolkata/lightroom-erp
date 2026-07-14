import { prisma } from "@/lib/prisma";
import CategoryModal from "@/components/service-categories/CategoryModal";
import CategoryTable from "@/components/service-categories/CategoryTable";

export default async function ServiceCategoriesPage() {
  const categories = await prisma.serviceCategory.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Service Categories
          </h1>

          <p className="mt-1 text-slate-500">
            Manage all photography service categories.
          </p>

        </div>

        <CategoryModal />

      </div>

      {/* Stats */}

      <div className="grid gap-4 md:grid-cols-3">

        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <p className="text-sm text-slate-500">
            Total Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {categories.length}
          </h2>

        </div>

      </div>

      {/* Table */}

      <CategoryTable
        categories={categories}
      />

    </div>
  );
}