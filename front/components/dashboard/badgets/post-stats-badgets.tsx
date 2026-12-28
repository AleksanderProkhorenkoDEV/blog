import { Skeleton } from "@/components/ui/skeleton"
import { getPostStats } from "@/lib/data/posts"
import { CircleCheck, Eye, FileText, Heart, LucideIcon } from "lucide-react"
import { connection } from "next/server"

interface StatBadgetProps {
    label: string
    value: number
    icon: LucideIcon
    accent: string
}

const gridClassName = "grid w-5xl grid-cols-2 gap-3 xl:grid-cols-4 max-2xl:w-3xl max-xl:w-xl max-lg:w-full"

const StatBadget = ({ label, value, icon: Icon, accent }: StatBadgetProps) => {
    return (
        <div className="flex items-center gap-3 rounded-lg border border-secondary/60 bg-background/40 p-4">
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${accent}`}>
                <Icon width={20} />
            </span>
            <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-2xl font-semibold tracking-tight tabular-nums">
                    {value.toLocaleString("es-ES")}
                </p>
            </div>
        </div>
    )
}

export const PostStatsBadges = async () => {
    await connection()

    const stats = await getPostStats()

    const items: StatBadgetProps[] = [
        {
            label: "Total de posts",
            value: stats.total,
            icon: FileText,
            accent: "bg-secondary/40 text-foreground"
        },
        {
            label: "Posts publicados",
            value: stats.published,
            icon: CircleCheck,
            accent: "bg-primary/15 text-primary"
        },
        {
            label: "Visualizaciones",
            value: stats.views,
            icon: Eye,
            accent: "bg-warning/15 text-warning"
        },
        {
            label: "Likes",
            value: stats.likes,
            icon: Heart,
            accent: "bg-destructive/15 text-destructive"
        }
    ]

    return (
        <div className={gridClassName}>
            {items.map(item => (
                <StatBadget key={item.label} {...item} />
            ))}
        </div>
    )
}

export const PostStatsBadgesSkeleton = () => {
    return (
        <div className={gridClassName}>
            {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-18.5 rounded-lg" />
            ))}
        </div>
    )
}
