import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import CoreGraphicsPath = require('bare-core-graphics/path')
import EventEmitter from 'bare-events'

/** A bezier path, as an `NSBezierPath`. */
interface AppKitBezierPath extends EventEmitter<{}> {
  lineWidth: number

  /** A `LineCapStyle` constant. */
  lineCapStyle: number

  /** A `LineJoinStyle` constant. */
  lineJoinStyle: number

  /** A `WindingRule` constant. */
  windingRule: number

  miterLimit: number

  flatness: number

  readonly empty: boolean

  readonly elementCount: number

  readonly bounds: { x: number; y: number; width: number; height: number }

  readonly controlPointBounds: { x: number; y: number; width: number; height: number }

  readonly currentPoint: { x: number; y: number }

  /** The path as a Core Graphics path. Needs macOS 14. */
  get CGPath(): CoreGraphicsPath
  set CGPath(path: Wrapper)

  moveToPoint(x: number, y: number): this

  lineToPoint(x: number, y: number): this

  curveToPointControlPoint1(
    x: number,
    y: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ): this

  closePath(): this

  removeAllPoints(): this

  appendBezierPathWithRect(x: number, y: number, width: number, height: number): this

  appendBezierPathWithOvalInRect(x: number, y: number, width: number, height: number): this

  appendBezierPath(other: Wrapper): this

  stroke(): this

  fill(): this

  addClip(): this

  setClip(): this

  containsPoint(x: number, y: number): boolean

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitBezierPath {
  constructor()

  static bezierPathWithRect(
    x: number,
    y: number,
    width: number,
    height: number
  ): AppKitBezierPath | null

  static bezierPathWithOvalInRect(
    x: number,
    y: number,
    width: number,
    height: number
  ): AppKitBezierPath | null

  static bezierPathWithRoundedRect(
    x: number,
    y: number,
    width: number,
    height: number,
    rx: number,
    ry: number
  ): AppKitBezierPath | null

  static readonly LineCapStyle: {
    readonly Butt: number
    readonly Round: number
    readonly Square: number
  }

  static readonly LineJoinStyle: {
    readonly Miter: number
    readonly Round: number
    readonly Bevel: number
  }

  static readonly WindingRule: {
    readonly NonZero: number
    readonly EvenOdd: number
  }
}

export = AppKitBezierPath
