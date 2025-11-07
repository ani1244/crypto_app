import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import '@walletconnect/react-native-compat'
import { WagmiConfig } from 'wagmi'
import { mainnet, polygon, arbitrum } from 'viem/chains'
import { createWeb3Modal, defaultWagmiConfig, Web3Modal } from '@web3modal/wagmi-react-native'

const WalletConnect = () => {
    const projectId = '9e17050625a6537795496cfb6eb657ff'

    // 2. Create config
    const metadata = {
        name: 'Web3Modal RN',
        description: 'Web3Modal RN Example',
        url: 'https://web3modal.com',
        icons: ['https://avatars.githubusercontent.com/u/37784886'],
        redirect: {
            native: 'YOUR_APP_SCHEME://',
            universal: 'YOUR_APP_UNIVERSAL_LINK.com'
        }
    }

    const chains = [mainnet, polygon, arbitrum]

    const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata })

    // 3. Create modal
    createWeb3Modal({
        projectId,
        chains,
        wagmiConfig,
        enableAnalytics: true // Optional - defaults to your Cloud configuration
    })


    return (
        <WagmiConfig config={wagmiConfig}>
            <View style={styles.container}>
                <W3mButton
                    connectStyle={styles.button}
                    accountStyle={styles.button}
                    label="Connect"
                    loadingLabel="Connecting..."
                    balance="show"
                />
                <Web3Modal />
            </View>
        </WagmiConfig>
    )
}

export default WalletConnect

const styles = StyleSheet.create({
    container: {
        flex: 1
    }
})