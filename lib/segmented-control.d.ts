import AppKitControl = require('./control')

/** A segmented control, as an `NSSegmentedControl`. */
interface AppKitSegmentedControl<
  M extends Record<keyof M, unknown[]> = AppKitSegmentedControl.Events
> extends AppKitControl<M> {
  segmentCount: number

  selectedSegment: number

  /** A `SEGMENT_STYLE` constant. */
  segmentStyle: number

  trackingMode: number

  /** A `SEGMENT_DISTRIBUTION` constant. */
  segmentDistribution: number

  setLabel(label: string, segment: number): this

  labelForSegment(segment: number): string | null

  setWidth(width: number, segment: number): this

  widthForSegment(segment: number): number

  setSelected(selected: boolean, segment: number): this

  isSelectedForSegment(segment: number): boolean

  setEnabled(enabled: boolean, segment: number): this

  isEnabledForSegment(segment: number): boolean

  setToolTip(toolTip: string | null, segment: number): this

  toolTipForSegment(segment: number): string | null

  setTag(tag: number, segment: number): this

  tagForSegment(segment: number): number
}

declare class AppKitSegmentedControl<
  M extends Record<keyof M, unknown[]> = AppKitSegmentedControl.Events
> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly SEGMENT_STYLE: {
    readonly AUTOMATIC: number
    readonly ROUNDED: number
    readonly ROUND_RECT: number
    readonly TEXTURED_SQUARE: number
    readonly SMALL_SQUARE: number
    readonly SEPARATED: number
  }

  static readonly SEGMENT_SWITCH_TRACKING: {
    readonly SELECT_ONE: number
    readonly SELECT_ANY: number
    readonly MOMENTARY: number
    readonly MOMENTARY_ACCELERATOR: number
  }

  static readonly SEGMENT_DISTRIBUTION: {
    readonly FIT: number
    readonly FILL: number
    readonly FILL_EQUALLY: number
    readonly FILL_PROPORTIONALLY: number
  }
}

declare namespace AppKitSegmentedControl {
  export interface Events {
    change: []
  }
}

export = AppKitSegmentedControl
