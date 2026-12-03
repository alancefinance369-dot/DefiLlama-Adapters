const { getUniTVL } = require('../helper/unknownTokens')
const { stakings } = require('../helper/staking')

const FACTORY_ADDRESS = '0xD89c28db7CaAe29cCa8C130084422f665E213190'
const STAKING_CONTRACT = '0xb1D4FE32b6255926f136A947CA85908093270fDD'
const NATIVE_TOKEN = '0x6a3DD072badABB085730346D2a5B7142bb5c4A96'

module.exports = {
  methodology: 'Counts DEX liquidity pool balances from the factory and native tokens locked in staking contracts.',
  ethereum: { // Replace 'ethereum' with your chain slug (e.g., arbitrum, base, bsc, polygon)
    tvl: getUniTVL({
      factory: FACTORY_ADDRESS,
      useDefaultCoreAssets: true,
    }),
    staking: stakings([STAKING_CONTRACT], NATIVE_TOKEN),
  }
}

