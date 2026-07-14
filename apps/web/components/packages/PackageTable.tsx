"use client";

interface Package {
  id: number;
  name: string;
  price: number;
  coverage: string | null;
  photographers: number;
  videographers: number;

  serviceCategory: {
    name: string;
  };
}

interface Props {
  packages: Package[];
}

export default function PackageTable({
  packages,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-6 py-4 text-left">
              Package
            </th>

            <th className="px-6 py-4 text-left">
              Category
            </th>

            <th className="px-6 py-4 text-left">
              Price
            </th>

            <th className="px-6 py-4 text-left">
              Coverage
            </th>

            <th className="px-6 py-4 text-left">
              Team
            </th>

          </tr>

        </thead>

        <tbody>

          {packages.length === 0 ? (

            <tr>

              <td
                colSpan={5}
                className="py-12 text-center text-slate-500"
              >
                No packages found.
              </td>

            </tr>

          ) : (

            packages.map((pkg) => (

              <tr
                key={pkg.id}
                className="border-t hover:bg-slate-50"
              >

                <td className="px-6 py-4 font-semibold">
                  {pkg.name}
                </td>

                <td className="px-6 py-4">
                  {pkg.serviceCategory.name}
                </td>

                <td className="px-6 py-4 font-semibold text-green-600">
                  ₹{pkg.price.toLocaleString()}
                </td>

                <td className="px-6 py-4">
                  {pkg.coverage}
                </td>

                <td className="px-6 py-4">
                  {pkg.photographers} P /
                  {" "}
                  {pkg.videographers} V
                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}