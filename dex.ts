import { createPublicClient, http, parseAbi, type Address, type WalletClient } from 'viem';
const factoryAbi = parseAbi([
 'function getPair(address tokenA,address tokenB) view returns (address pair)'
]);
const pairAbi = parseAbi([
 'function getReserves() view returns (uint112 reserve0,uint112 reserve1,uint32 blockTimestampLast)',
 'function token0() view returns (address)',
 'function token1() view returns (address)'
]);
const routerAbi = parseAbi([
 'function getAmountsOut(uint amountIn,address[] path) view returns (uint[] amounts)',
 'function swapExactTokensForTokens(uint amountIn,uint amountOutMin,address[] path,address to,uint deadline) returns (uint[] amounts)'
]);
const erc20Abi = parseAbi([
 'function allowance(address owner,address spender) view returns (uint256)',
 'function approve(address spender,uint256 amount) returns (bool)'
]);
export async function readPair(rpcUrl:string,factory:Address,tokenA:Address,tokenB:Address) {
 const client=createPublicClient({transport:http(rpcUrl)});
 const pair=await client.readContract({address:factory,abi:factoryAbi,functionName:'getPair',args:[tokenA,tokenB]});
 if(pair==='0x0000000000000000000000000000000000000000') return null;
 const [reserves,token0,token1]=await Promise.all([
  client.readContract({address:pair,abi:pairAbi,functionName:'getReserves'}),
  client.readContract({address:pair,abi:pairAbi,functionName:'token0'}),
  client.readContract({address:pair,abi:pairAbi,functionName:'token1'})
 ]);
 return {pair,reserves,token0,token1};
}
export async function quoteExactInput(rpcUrl:string,router:Address,amountIn:bigint,path:Address[]) {
 const client=createPublicClient({transport:http(rpcUrl)});
 return client.readContract({address:router,abi:routerAbi,functionName:'getAmountsOut',args:[amountIn,path]});
}
export async function approveDexToken(wallet:WalletClient,token:Address,router:Address,amount:bigint) {
 const [account]=await wallet.getAddresses();
 if(!account) throw new Error('Wallet account is not connected');
 return wallet.writeContract({account,address:token,abi:erc20Abi,functionName:'approve',args:[router,amount]});
}
export async function swapExactInput(wallet:WalletClient,router:Address,amountIn:bigint,minAmountOut:bigint,path:Address[],recipient:Address,deadlineSeconds=1200) {
 const [account]=await wallet.getAddresses();
 if(!account) throw new Error('Wallet account is not connected');
 const chain=await wallet.getChainId();
 if(!chain) throw new Error('Wallet chain is unavailable');
 return wallet.writeContract({account,address:router,abi:routerAbi,functionName:'swapExactTokensForTokens',args:[amountIn,minAmountOut,path,recipient,BigInt(Math.floor(Date.now()/1000)+deadlineSeconds)]});
}
