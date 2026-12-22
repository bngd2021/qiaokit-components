# Coffee Bundle

Compare one, two or three bags of coffee. Each choice updates the pack illustration, unit cost, total and savings.

[Customize in QiaoKit](https://qiaokit.com/effects/coffee-bundle/) · [中文工作台](https://qiaokit.com/zh-cn/effects/coffee-bundle/)

![Coffee bundle selector](./preview.png)

Enter total pack prices in one currency and add each variant URL. A missing URL hides the purchase link.

Enter the full price for each pack. Connect each option to its own variant URL and verify checkout prices.

## HTML

Download [index.html](./index.html) and open it locally. No build step or external media required.

## React

Copy [Component.jsx](./Component.jsx) next to your page.

```jsx
import CoffeeBundle from "./Component.jsx"

export default function Example() {
  return <CoffeeBundle />
}
```
