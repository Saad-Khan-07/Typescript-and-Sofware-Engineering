// goodMI.ts

export class OrderProcessorGood {
  process(order: { items?: string[] } | null): void {
    if (!order?.items?.length) return;

    order.items
      .filter(item => item === "Electronics")
      .forEach(() => console.log("Electronic item found"));
  }
}
