import { CheckCircle2 } from "lucide-react"

export default function FormSuccess({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-slate-50 px-6 py-10 text-center">
      <CheckCircle2 className="h-10 w-10 text-green-500" />
      <div>
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  )
}
