function Resultcard({ item, index = 0, compact = false }) {
	const title = item?.title || item?.name || `Saved item ${index + 1}`;
	const url = item?.url || item?.source || "No url available";
	const snippet = item?.snippet || item?.summary || "A captured result from your memory history.";
	const category = item?.category || item?.tag || "memory";
	const displayUrl = item?.url || item?.source || item?.id || "No url available";

	if (compact) {
		return (
			<article className="rounded-[24px] border border-white/10 bg-white/5 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl transition hover:border-cyan-400/25 hover:bg-white/7">
				<a
					href={url}
					target="_blank"
					rel="noreferrer"
					className="block break-all text-sm font-medium text-cyan-100 transition hover:text-cyan-50"
				>
					{displayUrl}
				</a>
			</article>
		);
	}

	return (
		<article className="group rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-cyan-400/25 hover:bg-white/7">
			<div className="flex flex-wrap items-start justify-between gap-3">
				<div className="space-y-2">
					<div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-100">
						{category}
					</div>
					<h3 className="text-lg font-semibold text-white">{title}</h3>
				</div>
				<span className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
					{item?.timestamp || item?.date || `#${index + 1}`}
				</span>
			</div>

			<p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-300">{snippet}</p>

			<div className="mt-5 rounded-2xl border border-white/8 bg-slate-950/50 px-4 py-3">
				<p className="text-xs uppercase tracking-[0.2em] text-slate-500">Source</p>
				<a
					href={url}
					target="_blank"
					rel="noreferrer"
					className="mt-1 block break-all text-sm font-medium text-cyan-100 transition group-hover:text-cyan-50"
				>
					{url}
				</a>
			</div>
		</article>
	);
}

export default Resultcard;
