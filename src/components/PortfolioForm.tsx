"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { portfolioSchema, PortfolioInput } from "@/lib/portfolioSchema";
import { usePortfolioStore } from "@/store/portfolioStore";

export default function PortfolioForm() {
  const addPortfolio = usePortfolioStore((s) => s.addPortfolio);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PortfolioInput>({
    resolver: zodResolver(portfolioSchema),
  });

  const onSubmit = (data: PortfolioInput) => {
    addPortfolio({ ...data, imageUrl: imagePreview ?? "" });
    router.push("/");
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(e.target.files[0]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 text-black">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow space-y-5"
      >
        <h2 className="text-3xl font-bold text-center text-pink-600">
          เพิ่ม Portfolio
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              {...register("firstName")}
              placeholder="ชื่อ"
              className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <input
              {...register("lastName")}
              placeholder="นามสกุล"
              className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <input
          {...register("address")}
          placeholder="ที่อยู่"
          className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            {...register("phone")}
            placeholder="เบอร์โทร"
            className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
          />
          <input
            {...register("school")}
            placeholder="โรงเรียน"
            className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
          />
        </div>

        <input
          type="number"
          step="0.01"
          {...register("gpa", { valueAsNumber: true })}
          placeholder="GPA"
          className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
        />

        <input
          {...register("talents")}
          placeholder="ความสามารถพิเศษ"
          className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
        />
        <input
          {...register("reason")}
          placeholder="เหตุผลในการสมัคร"
          className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
        />
        <input
          {...register("major")}
          placeholder="สาขาที่เลือก"
          className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
        />
        <input
          {...register("university")}
          placeholder="มหาวิทยาลัย"
          className="border p-3 w-full rounded focus:ring focus:ring-pink-200 text-black"
        />

        {/* ปุ่มเลือกไฟล์ */}
        <label className="block text-center text-black">
          <span className="text-sm font-medium">อัปโหลดรูปภาพนักเรียน</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="fileInput"
          />
          <button
            type="button"
            onClick={() => document.getElementById("fileInput")?.click()}
            className="mt-2 bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
          >
            เลือกรูปภาพ
          </button>
        </label>

        {imagePreview && (
          <img
            src={imagePreview}
            alt="preview"
            className="w-48 h-48 object-cover rounded mx-auto border mt-3"
          />
        )}

        <button
          type="submit"
          className="bg-pink-500 text-white py-3 rounded w-full hover:bg-pink-600 transition"
        >
          เพิ่ม Portfolio
        </button>
      </form>
    </div>
  );
}
