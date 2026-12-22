// Author: 书童. Hourly SOL paper bot: washout dip-buy, long only.
// Buy when the 12-bar return is under -4% and close sits 3% under the
// 24-bar mean; exit back at the mean, -6% stop, or +8% take-profit. Paper only.
import { BPS, runBars, type BuyInput, type SellInput } from './vendor/makefun-bars.ts';

const hist = new Map<string, number[]>();

await runBars({
  onBatch(state, batch) {
    const fresh = new Set<string>();
    for (const bar of batch.bars) {
      const h = hist.get(bar.symbol) ?? [];
      h.push(Number(bar.c));
      if (h.length > 48) h.shift();
      hist.set(bar.symbol, h);
      fresh.add(bar.symbol);
    }
    if (state.warmingUp) return [];
    const { caps, fees } = state.hello;
    const sells: SellInput[] = [];
    const buys: string[] = [];
    for (const { symbol } of state.hello.symbols) {
      if (!fresh.has(symbol)) continue;
      const h = hist.get(symbol)!;
      if (h.length < 25) continue;
      const now = h[h.length - 1];
      const mom = now / h[h.length - 13] - 1;
      const mean24 = h.slice(-24).reduce((a, x) => a + x, 0) / 24;
      const held = state.positions.get(symbol);
      if (held !== undefined) {
        const value = state.value(symbol, held.qty);
        if (now >= mean24 || value * 100n <= held.cost * 94n || value * 100n >= held.cost * 108n)
          sells.push({ side: 'sell', symbol, qty: held.qty, max_slippage_bps: 100 });
      } else if (mom < -0.04 && now < mean24 * 0.97) buys.push(symbol);
    }
    const orders: (SellInput | BuyInput)[] = sells.slice(0, caps.max_orders_per_bar);
    const slots = Math.min(state.hello.symbols.length, caps.max_open_positions);
    let room = slots - state.positions.size;
    let cash = state.cash;
    const stake = state.equity / BigInt(Math.max(slots, 1));
    const byWeight = (BigInt(caps.max_weight_bps) * state.equity) / BPS;
    for (const symbol of buys) {
      if (room <= 0 || orders.length >= caps.max_orders_per_bar) break;
      let slice = stake < byWeight ? stake : byWeight;
      if (cash < slice) slice = cash;
      if (slice === 0n || slice < BigInt(fees.min_notional_quote_units)) break;
      orders.push({ side: 'buy', symbol, notional_quote_units: slice, max_slippage_bps: 100 });
      cash -= slice;
      room--;
    }
    return orders;
  },
});
