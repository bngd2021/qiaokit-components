# Vinyl Editions

Slide a record out of its sleeve and compare three pressings against the same album artwork. Each color can open a different product page.

[Customize in QiaoKit](https://qiaokit.com/effects/vinyl-editions/) · [中文工作台](https://qiaokit.com/zh-cn/effects/vinyl-editions/)

![Vinyl record color selector](./preview.png)

Slide the record out of the sleeve. The standalone example includes original SVG cover art. Replace it with your own square artwork in the studio.

Upload a square cover. Match the three swatches to available pressings and paste the exact variant URLs. A blank URL hides the link for that edition. The groove highlights are illustrative.

## HTML

Download [index.html](./index.html) and open it locally. No build step or external media required.

## React

Copy [Component.jsx](./Component.jsx) next to your page.

```jsx
import VinylEditions from "./Component.jsx"

export default function Example() {
  return <VinylEditions />
}
```
