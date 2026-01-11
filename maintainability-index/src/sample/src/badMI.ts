class OrderProcessor {
// POOR: Low MI
processBad(order: Order | null): void {
if (order) {
if (order.items) {
// ... Deep nesting ...
}
}
}
// GOOD: High MI
processGood(order: Order | null): void {
if (!order?.items?.length) return;
order.items
.filter(item => item === "Electronics")
.forEach(item => {
// ... Functional pipeline ...
});
}
}
// Usage
const op = new OrderProcessor();
op.processBad({ items: [] });
op.processGood({ items: [] });