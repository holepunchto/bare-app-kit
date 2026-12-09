// An `NSURL` crosses as the string of a JavaScript `URL`.

exports.toURL = function toURL(string) {
  return string === null ? null : new URL(string)
}

exports.fromURL = function fromURL(url) {
  if (url === null) return null

  return new URL(url).href
}
