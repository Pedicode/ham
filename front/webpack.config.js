// webpack.config.js
const createExpoWebpackConfigAsync = require('@expo/webpack-config')

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv)

  // فقط برای وب: هر import یا require از lottie-react-native
  // را به فایل Shim بالا ریدایرکت کن
  config.resolve.alias = {
    ...(config.resolve.alias || {}),
    'lottie-react-native': require.resolve('./shims/LottieViewShim.js')
  }

  return config
}
