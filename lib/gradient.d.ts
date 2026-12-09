import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'
import AppKitColor = require('./color')
import AppKitColorSpace = require('./color-space')

/** A gradient, as an `NSGradient`. */
interface AppKitGradient extends EventEmitter<{}> {
  readonly numberOfColorStops: number

  drawInRectAngle(x: number, y: number, width: number, height: number, angle: number): this

  drawInBezierPathAngle(path: Wrapper, angle: number): this

  interpolatedColorAtLocation(location: number): AppKitColor | null

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitGradient {
  /** `initWithColors:`. */
  constructor(colors: AppKitColor[])
  /** `initWithColors:atLocations:colorSpace:`. `null` locations spread the colors evenly. */
  constructor(colors: AppKitColor[], locations: number[] | null, colorSpace: AppKitColorSpace)
}

export = AppKitGradient
