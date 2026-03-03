import Link from "next/link";

export function Logo() {
    return (
        <Link className="flex items-center gap-2" href="/">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-purple font-bold text-white">
                S
            </span>
            <span className="text-lg font-bold text-slate-900">Superior AI</span>
        </Link>
    );
}
