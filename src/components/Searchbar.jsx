import { useId } from "react";

function Searchbar({ value, onChange, onSearch, isLoading = false }) {
	const inputId = useId();

	function handleSubmit(event) {
		event.preventDefault();
		onSearch?.();
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="rounded-[28px] border border-white/10 bg-slate-950/60 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl"
		>
			<label htmlFor={inputId} className="mb-3 block text-sm font-medium text-slate-200">
				Search memory
			</label>
			<div className="flex flex-col gap-3 md:flex-row">
				<div className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition focus-within:border-cyan-400/40 focus-within:bg-white/8">
					<input
						id={inputId}
						type="text"
						value={value}
						onChange={(event) => onChange?.(event.target.value)}
						placeholder="Search pages, notes, URLs, or titles"
						className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
					/>
				</div>
				<button
					type="submit"
					disabled={isLoading}
					className="rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
				>
					{isLoading ? "Searching..." : "Search"}
				</button>
			</div>
			<div className="mt-4 flex flex-wrap gap-2 text-xs">
				{[
					"Recent",
					"Pinned",
					"Visited this week",
					"Open tabs",
				].map((chip) => (
					<span
						key={chip}
						className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300"
					>
						{chip}
					</span>
				))}
			</div>
		</form>
	);
}

export default Searchbar;
