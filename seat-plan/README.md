# Seat Plan

Select seats on a five-row theater map and see a running subtotal by price zone. Mark unavailable seats before embedding the map on an event page.

[Customize in QiaoKit](https://qiaokit.com/effects/seat-plan/) · [中文工作台](https://qiaokit.com/zh-cn/effects/seat-plan/)

![Interactive theater seat map](./preview.png)

Choose seats in both price zones and check the subtotal. Edit blocked seats and prices in the studio.

Rows A–B and C–E have separate prices. The map is a snapshot without live inventory, service fees or checkout. Publish it as a planning aid only. Update unavailable seats before sharing a new export.

## HTML

Download [index.html](./index.html) and open it locally. No build step or external media required.

## React

Copy [Component.jsx](./Component.jsx) next to your page.

```jsx
import SeatPlan from "./Component.jsx"

export default function Example() {
  return <SeatPlan />
}
```
