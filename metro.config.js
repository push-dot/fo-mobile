const path = require('node:path')
const { getDefaultConfig } = require('expo/metro-config')

const DEV_INSTALL = '@dev/install'
const installFile = process.env.EXPO_PUBLIC_API_MOCK === '1' ? 'src/mock/install.ts' : 'src/dev/install.ts'

const config = getDefaultConfig(__dirname)
const upstream = config.resolver.resolveRequest

config.resolver.resolveRequest = (context, moduleName, platform) =>
  moduleName === DEV_INSTALL
    ? { type: 'sourceFile', filePath: path.resolve(__dirname, installFile) }
    : (upstream ?? context.resolveRequest)(context, moduleName, platform)

module.exports = config
