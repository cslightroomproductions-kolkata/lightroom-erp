import { prisma } from "@/lib/prisma";
import ClientTable from "@/components/clients/ClientTable";
import ClientModal from "@/components/clients/ClientModal";

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Clients
          </h1>

          <p className="text-slate-500">
            Manage your clients
          </p>
        </div>

        {/* This opens the modal */}
        <ClientModal />
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Clients
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {clients.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Wedding Clients
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {
              clients.filter(
                (client) => client.eventType === "Wedding"
              ).length
            }
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Other Events
          </p>

          <h2 className="mt-2 text-3xl font-bold text-purple-600">
            {
              clients.filter(
                (client) => client.eventType !== "Wedding"
              ).length
            }
          </h2>
        </div>
      </div>

      {/* Table */}
      <ClientTable clients={clients} />
    </div>
  );
}