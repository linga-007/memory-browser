function Navbar({ totalItems = 0, lastUpdated = "Live sync", onRefresh }) {
	return (
		<header className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:px-6">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
				<div>
					<p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/70">
						Memory Browser
					</p>
					<div className="mt-2 flex flex-wrap items-center gap-3">
						<h1 className="text-2xl font-semibold text-white sm:text-3xl">
							Search, revisit, and organize saved moments.
						</h1>
						<span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
							{lastUpdated}
						</span>
					</div>
					<p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
						A focused dashboard for browsing captured pages, recent memory trails, and the queries that brought them back.
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-3 text-sm">
					<div className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
						<div className="text-xs uppercase tracking-[0.2em] text-slate-400">Saved items</div>
						<div className="mt-1 text-lg font-semibold text-white">{totalItems}</div>
					</div>
					<button
						type="button"
						onClick={onRefresh}
						className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 font-medium text-cyan-100 transition hover:bg-cyan-400/15 hover:text-white"
					>
						Refresh feed
					</button>
				</div>
			</div>
		</header>
	);
}

export default Navbar;
