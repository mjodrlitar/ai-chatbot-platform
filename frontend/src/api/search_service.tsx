import apiClient from "./api_client";
import { mockBots } from "@/data/mock-bots";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

export default function useSearchService() {
	const searchBots = async (
		url: string,
		query?: string,
		page?: number,
		pageSize?: number,
		sortBy?: number,
		method?: number,
		tags?: string[]
	) => {
		/* ======================== MOCK ======================== */
		let filtered = [...mockBots];

		if (query) {
			filtered = filtered.filter(bot =>
				bot.name?.toLowerCase().includes(query.toLowerCase()) ||
				bot.public_description?.toLowerCase().includes(query.toLowerCase()) ||
				bot.tags?.some(t => t.toLowerCase().includes(query.toLowerCase()))
			);
		}

		if (tags && tags.length > 0) {
			filtered = filtered.filter(bot =>
				bot.tags?.some(tag => tags.includes(tag))
			);
		}

		if (sortBy === 1) {
			filtered.sort((a, b) => (b.rate ?? 0) - (a.rate ?? 0));
		} else if (sortBy === 2) {
			filtered.sort((a, b) => (b.session_count ?? 0) - (a.session_count ?? 0));
		} else if (sortBy === 3) {
			filtered.sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());
		}

		if (method === 0) {
			filtered.reverse();
		}

		return {
			count: filtered.length,
			next: null,
			previous: null,
			results: filtered
		};
		/* ======================== MOCK END ======================== */

		/*
		const params: Record<string, string | number> = {};
		if (query !== undefined) params.query = query;
		if (page !== undefined) params.page = page;
		if (pageSize !== undefined) params.page_size = pageSize;
		if (sortBy !== undefined) params.sort_by = sortBy;
		if (method !== undefined) params.method = method;

		if (tags !== undefined) {
			params.tags = tags.join(",");
		}

		try {
			const res = await apiClient.get(url, {
				params: params,
				headers: {
					Authorization: "",
				},
			});
			return res.data;
		} catch {
			throw new Error("SEARCH_ERROR");
		}
		*/
	};

	return { searchBots };
}
