import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <section className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground">Crafting modern web experiences</h1>
            <p className="text-foreground-muted max-w-2xl mx-auto">
                I build responsive, accessible, and performant interfaces with React and Tailwind CSS.
            </p>
            <div className="flex items-center justify-center gap-4 pt-2">
                <Link to="/projects" className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-colors">
                    View Projects
                </Link>
                <Link to="/contact" className="inline-flex items-center rounded-md bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-raised border border-surface-border transition-colors">
                    Contact Me
                </Link>
            </div>
        </section>
    );
}
