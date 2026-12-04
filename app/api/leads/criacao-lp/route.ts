import { NextRequest } from "next/server";
import { submitSiteLead } from "@/lib/site-lead";

export async function POST(request: NextRequest) {
  return submitSiteLead(request, "criacao-LP");
}
