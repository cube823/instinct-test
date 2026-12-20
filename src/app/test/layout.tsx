import { IBM_Plex_Sans_KR } from "next/font/google";

const plex = IBM_Plex_Sans_KR({ weight: ["400", "500", "600"], subsets: ["latin"], display: "swap" });

export default function TestLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${plex.className} [word-break:keep-all]`}>{children}</div>;
}
