import apiClient from "./api_client";
export default function useSearchService() {
	/*
        Возвращает такой же лист с пагинацией, как при listBots
        Те же методы сортировки, а также возможен поиск по тегам
    */
	const searchBots = async (
		url: string,
		query?: string,
		page?: number,
		pageSize?: number,
		sortBy?: number,
		method?: number,
		tags?: string[]
	) => {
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
	};

	return { searchBots };
}
