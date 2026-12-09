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

  /** An `IMAGE_SCALING` constant. */
  imageScaling: number

  /** An `IMAGE_ALIGNMENT` constant. */
  imageAlignment: number

  /** An `IMAGE_FRAME_STYLE` constant. */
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

  static readonly IMAGE_FRAME_STYLE: {
    readonly NONE: number
    readonly PHOTO: number
    readonly GRAY_BEZEL: number
    readonly GROOVE: number
    readonly BUTTON: number
  }
}

declare namespace AppKitImageView {
  export interface Events {
    change: []
    viewWillDraw: []
  }
}

export = AppKitImageView
