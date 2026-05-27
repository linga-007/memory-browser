function getTimelineLabel(item) {
	const rawUrl = item?.url || item?.source || "";

	if (!rawUrl) {
		return item?.title || item?.name || "Untitled item";
	}

	try {
		const parsedUrl = new URL(rawUrl);
		const hostnameParts = parsedUrl.hostname.replace(/^www\./, "").split(".").filter(Boolean);

		if (hostnameParts.length >= 2) {
			return hostnameParts[hostnameParts.length - 2];
		}

		return hostnameParts[0] || item?.title || item?.name || rawUrl;
	} catch {
		const strippedUrl = rawUrl.replace(/^https?:\/\//, "").replace(/^www\./, "");
		const hostname = strippedUrl.split("/")[0];
		const hostnameParts = hostname.split(".").filter(Boolean);

		if (hostnameParts.length >= 2) {
			return hostnameParts[hostnameParts.length - 2];
		}

		return hostnameParts[0] || item?.title || item?.name || rawUrl;
	}
}

function Timeline({ items = [] }) {
	if (!items.length) {
		return (
			<div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-slate-300 backdrop-blur-xl">
				No recent timeline entries yet.
			</div>
		);
	}

	return (
		<section className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl">
			<div className="flex items-center justify-between gap-3">
				<div>
					<p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
						Timeline
					</p>
					<h2 className="mt-2 text-lg font-semibold text-white">Recent activity</h2>
				</div>
				<span className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs text-slate-400">
					{items.length} entries
				</span>
			</div>

			<div className="mt-5 space-y-4">
				{items.map((item, index) => (
					<div key={item?.id || item?.url || index} className="flex gap-4">
						<div className="flex flex-col items-center">
							<span className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_0_6px_rgba(34,211,238,0.14)]" />
							{index !== items.length - 1 ? <span className="mt-2 h-full w-px flex-1 bg-white/10" /> : null}
						</div>
						<div className="pb-4">
							<p className="text-sm font-medium text-white">{getTimelineLabel(item)}</p>
							<p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">
								{item?.timestamp || item?.date || `Step ${index + 1}`}
							</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

export default Timeline;
