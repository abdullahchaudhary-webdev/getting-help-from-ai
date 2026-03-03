export function MarketingFooter() {
    return (
        <footer className="border-t bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 text-sm text-slate-600 md:px-6">
                <p>© {new Date().getFullYear()} Superior AI</p>
                <p>Built for high-growth teams.</p>
            </div>
        </footer>
    );
}
