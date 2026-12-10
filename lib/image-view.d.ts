import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitControl = require('./control')
import AppKitImage = require('./image')

/** An image view, as an `NSImageView`. */
interface AppKitImageView<
  M extends Record<keyof M, unknown[]> = AppKitImageView.Events
> extends AppKitControl<M> {
  get image(): AppKitImage | null
  set image(value: Wrapper | null)

  /** An `ImageScaling` constant. */
  imageScaling: number

  /** An `ImageAlignment` constant. */
  imageAlignment: number

  /** An `ImageFrameStyle` constant. */
  imageFrameStyle: number

  editable: boolean

  animates: boolean

  get contentTintColor(): AppKitColor | null
  set contentTintColor(value: Wrapper | null)
}

declare class AppKitImageView<M extends Record<keyof M, unknown[]> = AppKitImageView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly ImageFrameStyle: {
    readonly None: number
    readonly Photo: number
    readonly GrayBezel: number
    readonly Groove: number
    readonly Button: number
  }
}

declare namespace AppKitImageView {
  export interface Events {
    change: []
    viewWillDraw: []
  }
}

export = AppKitImageView
