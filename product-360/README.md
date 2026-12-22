# 360° Product Viewer

Drag to inspect the front, sides and back of a product. This small web component plays an ordered set of photos or a sprite sheet. It works without a server, analytics, or a 3D library.

[Try the camera](https://qiaokit.com/video-to-360/) · [Open the product studio](https://qiaokit.com/effects/studio-audio/) · [HTML](./index.html) · [React](./App.jsx) · [MIT](./LICENSE)

[![ARCO M6 camera, front three-quarter view](./preview.png)](https://qiaokit.com/video-to-360/)

## HTML

Download this folder and open **index.html** directly. To embed the camera, keep `player.js` and `camera-views.webp` next to the page.

```html
<qiao-spin src="./camera-views.webp" label="ARCO M6"
  columns="6" rows="6" autoplay="true"></qiao-spin>
<script src="./player.js"></script>
```

## React

In a Vite React app, copy **App.jsx**, **Component.jsx** and **player.js** into `src/`. Place **camera-views.webp** in `public/`. Start the app with `npm run dev`. For an existing app, keep your own App and import the default component.

```jsx
import Product360 from './Component.jsx'

export default function Gallery() {
  return <Product360 src="/camera-views.webp" label="ARCO M6" autoplay={false} />
}
```

## Use your own photos

Shoot one full turn at equal intervals, keeping the framing and image dimensions fixed. Skip the duplicate final view. Two images let you toggle angles. For a smoother turn, start with 24–36. The player loads all views before displaying them, so resize large originals for the web.

```html
<qiao-spin label="Bag" autoplay="false"
  frames='["front.webp","right.webp","back.webp","left.webp"]'></qiao-spin>
```

In React pass `frames={['front.webp','right.webp','back.webp','left.webp']}`. This overrides the sprite. For a custom sprite set `columns` and `rows` to match your grid. Cells are read left to right, then top to bottom. The sample packs 36 views of 672 × 504 pixels into one WebP.

- Drag to rotate. Release to resume if playing. The arrow keys and step buttons switch to manual control. Home and End jump to the first and last views.
- Set `interval` in milliseconds per view (default 120). Autoplay starts off when reduced motion is requested. Playback stops offscreen.
- For a video, use [Video to 360°](https://qiaokit.com/video-to-360/) to generate a standalone viewer. For GLB files or hotspots, use the [product studio](https://qiaokit.com/effects/studio-audio/). This package only plays images.

## 中文快速上手

下载整个目录后直接打开 **index.html**。React 项目将三个 JS / JSX 文件放进 src，相机图集放进 public。可以用同尺寸、按角度排序的商品照片替换图集。拖动时暂停，松开后恢复。设置 `autoplay="false"` 可从手动模式开始。播放器不会根据单张照片生成其他视角。

[视频转 360° 商品展示](https://qiaokit.com/zh-cn/video-to-360/) · [商品交互工作台](https://qiaokit.com/zh-cn/effects/studio-audio/)

## License

[MIT](./LICENSE) covers the files in this directory, including the QiaoKit camera renders, preview and examples. Other directories have separate terms.
