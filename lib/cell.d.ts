import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitView = require('./view')

/** A cell, as an `NSCell`. */
interface AppKitCell {
  truncatesLastVisibleLine: boolean

  drawingRectForBounds(x: number, y: number, width: number, height: number): AppKitView.Rect

  imageRectForBounds(x: number, y: number, width: number, height: number): AppKitView.Rect

  titleRectForBounds(x: number, y: number, width: number, height: number): AppKitView.Rect

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitCell {
  protected constructor()
}

export = AppKitCell
