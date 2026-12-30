import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Home — PW Institute of Innovation",
  description:
    "Explore PWIOI across Bengaluru, Noida, Pune, and Lucknow — academics, upcoming events, student clubs, campus life, and verified student outcomes.",
};

export default function HomePage() {
  return <HomeClient />;
}
