import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitControl = require('./control')

/** A date picker, as an `NSDatePicker`. */
interface AppKitDatePicker<
  M extends Record<keyof M, unknown[]> = AppKitDatePicker.Events
> extends AppKitControl<M> {
  dateValue: Date

  minDate: Date | null

  maxDate: Date | null

  timeInterval: number

  /** A `Style` constant. */
  datePickerStyle: number

  /** A `Mode` constant. */
  datePickerMode: number

  datePickerElements: number

  drawsBackground: boolean

  bordered: boolean

  bezeled: boolean

  get textColor(): AppKitColor
  set textColor(value: Wrapper)
}

declare class AppKitDatePicker<M extends Record<keyof M, unknown[]> = AppKitDatePicker.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Style: {
    readonly TextFieldAndStepper: number
    readonly ClockAndCalendar: number
    readonly TextField: number
  }

  static readonly Mode: {
    readonly Single: number
    readonly Range: number
  }

  static readonly ElementFlags: {
    readonly HourMinute: number
    readonly HourMinuteSecond: number
    readonly TimeZone: number
    readonly YearMonth: number
    readonly YearMonthDay: number
    readonly Era: number
  }
}

declare namespace AppKitDatePicker {
  export interface Events {
    change: []
  }
}

export = AppKitDatePicker
