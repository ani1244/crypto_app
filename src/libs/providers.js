import { ethers, providers } from 'ethers';
import { CurrentConfig } from '../utils/swapconfig';


// Provider Functions

export function getProvider() {
  return new ethers.providers.JsonRpcProvider(CurrentConfig.rpc.mainnet)
}