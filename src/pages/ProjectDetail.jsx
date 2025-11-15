import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectDetail() {
    const { slug } = useParams()
    const project = projects.find(p => p.slug === slug)

    if (!project) {
        return (
            <div className="space-y-3">
                <p className="text-foreground-muted">Project not found.</p>
                <Link to="/projects" className="text-primary hover:text-primary-600 transition-colors inline-block">Back to projects</Link>
            </div>
        )
    }

    return (
        <article className="space-y-4">
            <h1 className="text-3xl font-bold text-foreground">{project.title}</h1>
            <p className="text-foreground-muted">{project.excerpt}</p>
            <div className="flex flex-wrap gap-2 text-xs text-foreground-muted">
                {project.tags.map(t => (
                    <span key={t} className="rounded bg-background-soft border border-surface-border px-2 py-1">{t}</span>
                ))}
            </div>
            <Link to="/projects" className="text-primary hover:text-primary-600 transition-colors inline-block">← Back to all projects</Link>
        </article>
    )
}
