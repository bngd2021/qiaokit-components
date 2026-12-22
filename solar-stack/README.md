# Solar Stack

Separate a solar module into five layers. Select a material to explain how it protects the cells or helps generate power.

[Customize in QiaoKit](https://qiaokit.com/effects/solar-stack/) · [中文工作台](https://qiaokit.com/zh-cn/effects/solar-stack/)

![Solar panel exploded view](./preview.png)

Replace the five sample layer descriptions with verified product specifications. The diagram is illustrative.

Check the layer order against the manufacturer’s datasheet. The example uses a backsheet, which differs from a glass rear panel.

## HTML

Download [index.html](./index.html) and open it locally. No build step or external media required.

## React

Copy [Component.jsx](./Component.jsx) next to your page.

```jsx
import SolarStack from "./Component.jsx"

export default function Example() {
  return <SolarStack />
}
```
