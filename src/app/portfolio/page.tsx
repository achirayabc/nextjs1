"use client";

import { useParams, useRouter } from "next/navigation";
import { usePortfolioStore } from "@/store/portfolioStore";

export default function PortfolioDetail() {
  const { id } = useParams();
  const portfolios = usePortfolioStore((s) => s.portfolios);
  const portfolio = portfolios[Number(id)];
  const router = useRouter();

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50">
        <p className="text-gray-500 text-lg">ไม่พบข้อมูล Portfolio</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center p-6">
      <button
        onClick={() => router.back()}
        className="mb-6 bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition shadow"
      >
        ← กลับ
      </button>

      <div className="relative max-w-3xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Gradient Header */}
        <div className="h-40 bg-gradient-to-r from-pink-400 to-pink-600 relative">
          {/* รูปนักเรียน */}
          {portfolio.imageUrl && (
            <img
              src={portfolio.imageUrl}
              alt={`${portfolio.firstName} ${portfolio.lastName}`}
              className="w-36 h-36 rounded-full border-4 border-white shadow-lg absolute -bottom-18 left-1/2 transform -translate-x-1/2"
            />
          )}
        </div>

        {/* ข้อมูล */}
        <div className="pt-20 px-8 pb-8 space-y-4 text-center sm:text-left">
          <h2 className="text-3xl font-bold text-pink-600 mb-2">
            {portfolio.firstName} {portfolio.lastName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <p><strong>ที่อยู่:</strong> {portfolio.address}</p>
            <p><strong>เบอร์โทร:</strong> {portfolio.phone}</p>
            <p><strong>โรงเรียน:</strong> {portfolio.school}</p>
            <p><strong>GPA:</strong> {portfolio.gpa}</p>
            {portfolio.talents && <p><strong>ความสามารถ:</strong> {portfolio.talents}</p>}
            {portfolio.reason && <p><strong>เหตุผลสมัคร:</strong> {portfolio.reason}</p>}
            {portfolio.major && <p><strong>สาขา:</strong> {portfolio.major}</p>}
            {portfolio.university && <p><strong>มหาวิทยาลัย:</strong> {portfolio.university}</p>}
          </div>

          {/* ปุ่ม action */}
          <div className="mt-6 flex justify-center sm:justify-start gap-4">
            <button className="bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition">
              แก้ไข
            </button>
            <button className="bg-red-500 text-white px-6 py-2 rounded-full shadow hover:bg-red-600 transition">
              ลบ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
