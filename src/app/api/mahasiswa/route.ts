import { NextResponse } from "next/server";
import type { Mahasiswa, MahasiswaInput } from "../../../lib/api";
import { mahasiswaData } from "./data";

export async function GET() {
  return NextResponse.json({
    message: "Data mahasiswa berhasil diambil",
    data: mahasiswaData,
  });
}

export async function POST(request: Request) {
  const payload = (await request.json()) as MahasiswaInput;

  if (!payload.nim || !payload.nama || !payload.prodi || !payload.angkatan) {
    return NextResponse.json(
      { message: "Payload tidak lengkap" },
      { status: 400 }
    );
  }

  const newMahasiswa: Mahasiswa = {
    id: Date.now(),
    nim: payload.nim,
    nama: payload.nama,
    prodi: payload.prodi,
    angkatan: payload.angkatan,
    created_at: new Date().toISOString(),
  };

  mahasiswaData.push(newMahasiswa);

  return NextResponse.json({
    message: "Mahasiswa berhasil dibuat",
    data: newMahasiswa,
  });
}
