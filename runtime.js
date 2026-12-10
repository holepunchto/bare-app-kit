require.asset = require('require-asset')

const prebuilds = {}

exports.prebuilds = prebuilds

exports.harness = {
  darwin: require.resolve('./harness')
}

prebuilds['darwin-x64'] = () => {
  return {
    type: 'executable',
    path: require.asset('./prebuilds/darwin-x64/bare', __filename),
    dependencies: []
  }
}

prebuilds['darwin-arm64'] = () => {
  return {
    type: 'executable',
    path: require.asset('./prebuilds/darwin-arm64/bare', __filename),
    dependencies: []
  }
}
