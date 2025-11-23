import { FlowerLoader } from "@/components/flower-loader"

export default function Loading() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(0,186,182,0.08),transparent_55%),radial-gradient(circle_at_78%_12%,rgba(159,247,239,0.14),transparent_60%),linear-gradient(180deg,rgba(246,232,198,0.12),transparent_40%)]" />
      <div className="relative">
        <FlowerLoader helper="Merci de patienter pendant que nous pr\u00e9parons la page." />
      </div>
    </div>
  )
}
