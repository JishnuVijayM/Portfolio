import { Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function Projects() {
    return (
        <section>
            <h2 className="text-2xl font-semibold mb-6 text-foreground">Projects</h2>
            <div className="grid gap-6 sm:grid-cols-2">
                {projects.map((p) => (
                    <Link key={p.slug} to={`/projects/${p.slug}`} className="rounded-lg border border-surface-border bg-surface p-6 hover:bg-surface-raised transition-colors block">
                        <h3 className="font-semibold mb-1 text-foreground">{p.title}</h3>
                        <p className="text-sm text-foreground-muted mb-3">{p.excerpt}</p>
                        <div className="flex flex-wrap gap-2 text-xs text-foreground-muted">
                            {p.tags.map(t => (
                                <span key={t} className="rounded bg-background-soft border border-surface-border px-2 py-1">{t}</span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
