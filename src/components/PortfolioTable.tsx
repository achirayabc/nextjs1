"use client";

import Link from "next/link";
import { usePortfolioStore } from "@/store/portfolioStore";
import type { PortfolioInput } from "@/lib/portfolioSchema";

export default function PortfolioTable() {
  const portfolios = usePortfolioStore((s) => s.portfolios);

  if (portfolios.length === 0) {
    return (
      <div className="p-6 text-center text-black">
        ยังไม่มีข้อมูล Portfolio
      </div>
    );
  }

  return (
    <div className="overflow-x-auto p-4 text-black">
      <table className="min-w-full border border-gray-200 bg-white shadow rounded">
        <thead className="bg-pink-500 text-white">
          <tr>
            <th className="px-4 py-2 text-left">#</th>
            <th className="px-4 py-2 text-left">ชื่อ-นามสกุล</th>
            <th className="px-4 py-2 text-left">GPA</th>
            <th className="px-4 py-2 text-center">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {portfolios.map((p: PortfolioInput, i: number) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{i + 1}</td>
              <td className="px-4 py-2">
                {p.firstName} {p.lastName}
              </td>
              <td className="px-4 py-2">{p.gpa}</td>
              <td className="px-4 py-2 text-center">
                <Link
                  href={`/portfolio/${i}`}
                  className="text-pink-600 underline hover:text-pink-800"
                >
                  ดูรายละเอียด
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
