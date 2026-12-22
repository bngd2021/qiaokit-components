# Spine Proof

Preview a paperback as a bound book or an unfolded wrap. Change the page count to estimate spine thickness and the full cover size with bleed.

[Customize in QiaoKit](https://qiaokit.com/effects/spine-proof/) · [中文工作台](https://qiaokit.com/zh-cn/effects/spine-proof/)

![Paperback spine width calculator](./preview.png)

Set the interior page count and unfold the cover. The demo includes an original ginkgo illustration.

Use the printer’s single-sheet thickness in microns, not paper weight. Two pages make one leaf. The estimate excludes glue, cover stock and compression. Confirm the final template with your printer.

## HTML

Download [index.html](./index.html) and open it locally. No build step or external media required.

## React

Copy [Component.jsx](./Component.jsx) next to your page.

```jsx
import SpineProof from "./Component.jsx"

export default function Example() {
  return <SpineProof />
}
```
