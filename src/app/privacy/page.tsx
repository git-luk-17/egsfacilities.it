import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "Privacy e cookie" };

export default function Privacy() {
  return (
    <>
      <PageTitle titolo="Privacy e cookie" />
      <div className="mx-auto max-w-3xl px-6 py-16 text-stone-700">
        <p>[Informativa privacy e cookie da redigere con il legale prima della pubblicazione.]</p>
      </div>
    </>
  );
}
