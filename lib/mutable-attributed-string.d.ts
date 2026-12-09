import AppKitAttributedString = require('./attributed-string')

/** An attributed string that can change, as an `NSMutableAttributedString`. */
interface AppKitMutableAttributedString extends AppKitAttributedString {
  setAttributes(
    attributes: AppKitAttributedString.Attributes,
    location: number,
    length: number
  ): this

  addAttributes(
    attributes: AppKitAttributedString.Attributes,
    location: number,
    length: number
  ): this

  addAttribute<K extends keyof AppKitAttributedString.Attributes>(
    name: K,
    value: AppKitAttributedString.Attributes[K],
    location: number,
    length: number
  ): this

  removeAttribute(name: string, location: number, length: number): this

  setAttributedString(attrString: AppKitAttributedString): this

  appendAttributedString(attrString: AppKitAttributedString): this

  replaceCharactersInRangeWithString(location: number, length: number, string: string): this
}

declare class AppKitMutableAttributedString extends AppKitAttributedString {}

export = AppKitMutableAttributedString
