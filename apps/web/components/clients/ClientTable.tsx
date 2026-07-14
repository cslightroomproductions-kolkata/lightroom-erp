"use client";

interface Client {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  city: string | null;
}

interface Props {
  clients: Client[];
}

export default function ClientTable({ clients }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-4 text-left">Name</th>
            <th className="px-6 py-4 text-left">Phone</th>
            <th className="px-6 py-4 text-left">Email</th>
            <th className="px-6 py-4 text-left">City</th>
          </tr>
        </thead>

        <tbody>
          {clients.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="py-10 text-center text-slate-500"
              >
                No clients found.
              </td>
            </tr>
          ) : (
            clients.map((client) => (
              <tr
                key={client.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-6 py-4 font-medium">
                  {client.name}
                </td>

                <td className="px-6 py-4">
                  {client.phone}
                </td>

                <td className="px-6 py-4">
                  {client.email ?? "-"}
                </td>

                <td className="px-6 py-4">
                  {client.city ?? "-"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}