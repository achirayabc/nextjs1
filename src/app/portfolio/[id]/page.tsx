// src/app/portfolio/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { usePortfolioStore } from "@/store/portfolioStore";

export default function PortfolioDetail() {
  const { id } = useParams();
  const portfolio = usePortfolioStore((state) => state.portfolios[Number(id)]);

  if (!portfolio) return <p>ไม่พบข้อมูลนักเรียน</p>;

  return (
    <div className="max-w-xl mx-auto p-4 space-y-2">
      <h2 className="text-xl font-bold">{portfolio.firstName} {portfolio.lastName}</h2>
      {portfolio.imageUrl && <img src={portfolio.imageUrl} alt="รูปนักเรียน" className="w-48 h-48 object-cover rounded" />}
      <p><strong>ที่อยู่:</strong> {portfolio.address}</p>
      <p><strong>เบอร์โทร:</strong> {portfolio.phone}</p>
      <p><strong>โรงเรียน:</strong> {portfolio.school}</p>
      <p><strong>GPA:</strong> {portfolio.gpa}</p>
      <p><strong>ความสามารถพิเศษ:</strong> {portfolio.talents}</p>
      <p><strong>เหตุผลในการสมัคร:</strong> {portfolio.reason}</p>
      <p><strong>สาขาที่เลือก:</strong> {portfolio.major}</p>
      <p><strong>มหาวิทยาลัย:</strong> {portfolio.university}</p>
    </div>
  );
}
