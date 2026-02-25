export default function Footer() {
    return (
        <footer className="shrink-0 border-t bg-card/80 px-6 py-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>© {new Date().getFullYear()} AppName. All rights reserved.</span>
                <div className="flex items-center gap-4">
                    {['Privacy', 'Terms', 'Support'].map((item) => (
                        <a
                            key={item}
                            href={`/${item.toLowerCase()}`}
                            className="hover:text-foreground transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}