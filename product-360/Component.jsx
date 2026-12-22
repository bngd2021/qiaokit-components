'use client'
// SPDX-License-Identifier: MIT
import React from 'react'
import './player.js'

export default function Product360({
  src = '/camera-views.webp', columns = 6, rows = 6,
  label = 'ARCO M6', autoplay = true, interval = 120, frames
}) {
  return <qiao-spin src={src} columns={columns} rows={rows}
    label={label} autoplay={String(autoplay)} interval={interval}
    frames={frames == null ? undefined : JSON.stringify(frames)} />
}
