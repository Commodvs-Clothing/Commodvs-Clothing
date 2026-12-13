import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { StoreContext } from "@/lib/store-context";

afterEach(cleanup);

it("shares shopping state with consumers after reloading the provider module", async () => {
  vi.doMock("@/lib/store-context", () => ({ StoreContext }));
  const first = await import("@/lib/store");
  vi.resetModules();
  const refreshed = await import("@/lib/store");
  function Consumer() {
    const store = refreshed.useStore();
    return (
      <button
        onClick={() =>
          store.add({ productId: "cl-signature-polo", size: "M", colour: "Navy", qty: 1 })
        }
      >
        Bag {store.count}: {store.subtotal}
      </button>
    );
  }
  localStorage.clear();
  render(
    <first.StoreProvider>
      <Consumer />
    </first.StoreProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Bag 0: 0" }));
  expect(screen.getByRole("button", { name: "Bag 1: 340" })).toBeInTheDocument();
  vi.doUnmock("@/lib/store-context");
});
