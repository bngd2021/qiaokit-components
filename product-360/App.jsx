import React from 'react'
import Product360 from './Component.jsx'

export default function App() {
  return (
    <main style={{ maxWidth: 820, margin: '4vh auto', fontFamily: 'system-ui' }}>
      <Product360 label="ARCO M6" autoplay={true} />
      <p>Drag or use the arrow keys to rotate the camera.</p>
      <a href="https://qiaokit.com/video-to-360/">Create a spin from video</a>
      {' · '}
      <a href="https://qiaokit.com/effects/studio-audio/">Open the product studio</a>
    </main>
  )
}
