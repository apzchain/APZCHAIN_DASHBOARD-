import { createWalletClient, custom, formatEther, type Address, type WalletClient } from 'viem';
export type ConnectedWallet = { address: Address; chainId: number; balance: string; client: WalletClient };
export async function connectEip1193(): Promise<ConnectedWallet> {
 const provider=(window as any).ethereum;
 if(!provider?.request) throw new Error('کیف پول سازگار با EIP-1193 در این مرورگر پیدا نشد.');
 const accounts=await provider.request({method:'eth_requestAccounts'}) as Address[];
 if(!accounts?.[0]) throw new Error('هیچ حسابی انتخاب نشده است.');
 const chainHex=await provider.request({method:'eth_chainId'}) as string;
 const chainId=Number.parseInt(chainHex,16);
 const client=createWalletClient({account:accounts[0],transport:custom(provider)});
 const balanceHex=await provider.request({method:'eth_getBalance',params:[accounts[0],'latest']}) as string;
 return {address:accounts[0],chainId,balance:formatEther(BigInt(balanceHex)),client};
}
export async function sendNative(wallet:WalletClient,to:Address,value:bigint) {
 const [account]=await wallet.getAddresses();
 if(!account) throw new Error('Wallet account is not connected');
 return wallet.sendTransaction({account,to,value});
}
