"use client";

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

interface Props {
  categories: Category[];
}

export default function CategoryTable({
  categories,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-6 py-4 text-left">
              Name
            </th>

            <th className="px-6 py-4 text-left">
              Slug
            </th>

            <th className="px-6 py-4 text-left">
              Description
            </th>

          </tr>

        </thead>

        <tbody>

          {categories.length === 0 ? (

            <tr>

              <td
                colSpan={3}
                className="py-10 text-center text-slate-500"
              >
                No categories found.
              </td>

            </tr>

          ) : (

            categories.map((category) => (

              <tr
                key={category.id}
                className="border-t hover:bg-slate-50"
              >

                <td className="px-6 py-4 font-semibold">
                  {category.name}
                </td>

                <td className="px-6 py-4">
                  {category.slug}
                </td>

                <td className="px-6 py-4">
                  {category.description ?? "-"}
                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}