function idNum(id: string) {
	return Number(id.split("-")[0]);
}

function sortById<TItem extends { id: string }>(items: TItem[]) {
	return items.toSorted((a, b) => idNum(a.id) - idNum(b.id));
}

export { sortById };
