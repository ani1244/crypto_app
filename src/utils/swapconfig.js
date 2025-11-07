import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { FeeAmount } from '@uniswap/v3-sdk';
import { USDC_TOKEN, WETH_TOKEN } from '../libs/constants';

// const swapconfig = () => {
//   return (
//     <View>
//       <Text>swapconfig</Text>
//     </View>
//   )
// }

// export default swapconfig

// const styles = StyleSheet.create({})



// Inputs that configure this example to run
// export const ExampleConfig = {
//   rpc: {
//     local: string,
//     mainnet: string
//   },
//   tokens: {
//     in: Token,
//     amountIn: number,
//     out: Token,
//     poolFee: number
//   }
// }

// Example Configuration



export const POOL_FACTORY_CONTRACT_ADDRESS =
    '0x1F98431c8aD98523631AE4a59f267346ea31F984'
export const QUOTER_CONTRACT_ADDRESS =
    '0xb27308f9F90D607463bb33eA1BeBb41C27CE5AB6'



export const CurrentConfig = {
    rpc: {
        local: 'http://localhost:8545',
        mainnet: 'https://mainnet.infura.io/v3/0ac57a06f2994538829c14745750d721',
    },
    tokens: {
        in: USDC_TOKEN,
        amountIn: 1000,
        out: WETH_TOKEN,
        poolFee: FeeAmount.MEDIUM,
    },
}




// Currencies and Tokens

