import { NextResponse } from "next/server";
import type { Mahasiswa, MahasiswaInput } from "../../../../lib/api";
import { mahasiswaData } from "../data";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const id = Number(url.pathname.split("/").pop());
  const mahasiswa = mahasiswaData.find((item) => item.id === id);

  if (!mahasiswa) {
    return NextResponse.json({ message: "Mahasiswa tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json({ message: "Data mahasiswa berhasil diambil", data: mahasiswa });
}

export async function PUT(request: Request) {
  const url = new URL(request.url);
  const id = Number(url.pathname.split("/").pop());
  const payload = (await request.json()) as MahasiswaInput;

  const index = mahasiswaData.findIndex((item) => item.id === id);
  if (index === -1) {
    return NextResponse.json({ message: "Mahasiswa tidak ditemukan" }, { status: 404 });
  }

  mahasiswaData[index] = {
    ...mahasiswaData[index],
    nim: payload.nim,
    nama: payload.nama,
    prodi: payload.prodi,
    angkatan: payload.angkatan,
  };

  return NextResponse.json({ message: "Mahasiswa berhasil diperbarui" });
}

export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const id = Number(url.pathname.split("/").pop());
  const index = mahasiswaData.findIndex((item) => item.id === id);

  if (index === -1) {
    return NextResponse.json({ message: "Mahasiswa tidak ditemukan" }, { status: 404 });
  }

  mahasiswaData.splice(index, 1);

  return NextResponse.json({ message: "Mahasiswa berhasil dihapus" });
}
