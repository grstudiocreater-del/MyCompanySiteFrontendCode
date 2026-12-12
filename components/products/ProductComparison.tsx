import Link from "next/link";
import { products } from "@/data/products";

/**
 * Compares verified capabilities and release tracks across GR Studio Creator's proprietary apps.
 */
export function ProductComparison() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
          Product Matrix
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#E8EAF0] sm:text-3xl">
          Compare GR Studio Creator Apps
        </h2>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[#E8EAF0]/10 font-mono text-[11px] tracking-wider text-[#E8EAF0]/60 uppercase">
            <tr>
              <th className="px-5 py-3.5">Application</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Release Track</th>
              <th className="px-5 py-3.5">Package ID</th>
              <th className="px-5 py-3.5">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8EAF0]/10 text-[#E8EAF0]/85">
            {products.map((product) => (
              <tr key={product.slug} className="hover:bg-white/[0.02]">
                <td className="px-5 py-3.5 font-display font-bold text-white">{product.name}</td>
                <td className="px-5 py-3.5 text-[#E8EAF0]/75">{product.category}</td>
                <td className="px-5 py-3.5 font-mono text-xs">
                  {product.status === "production" ? (
                    <span className="text-[#65D9E8]">Play Store Live</span>
                  ) : (
                    <span className="text-[#A477FF]">Closed Testing (Beta)</span>
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-xs text-[#E8EAF0]/60">
                  {product.packageId || "—"}
                </td>
                <td className="px-5 py-3.5">
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-mono text-xs text-[#65D9E8] hover:text-white"
                  >
                    View &amp; Docs →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
