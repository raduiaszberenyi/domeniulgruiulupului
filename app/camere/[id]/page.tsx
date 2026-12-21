import { notFound } from "next/navigation";
import PaginaCamerei from "./PaginaCamerei";

export function generateStaticParams() {
  return ["1", "2", "3", "4"].map((id) => ({ id }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!["1", "2", "3", "4"].includes(id)) {
    notFound();
  }

  return <PaginaCamerei key={id} roomId={Number(id)} />;
}