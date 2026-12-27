import { createPublicClient, http, parseAbi, type Address } from 'viem';
const abi721=parseAbi([
 'function balanceOf(address owner) view returns (uint256)',
 'function ownerOf(uint256 tokenId) view returns (address)',
 'function tokenURI(uint256 tokenId) view returns (string)'
]);
const abi1155=parseAbi(['function balanceOf(address account,uint256 id) view returns (uint256)']);
export async function read721Balance(rpcUrl:string,contract:Address,owner:Address) {
 const c=createPublicClient({transport:http(rpcUrl)});
 return c.readContract({address:contract,abi:abi721,functionName:'balanceOf',args:[owner]});
}
export async function read721Token(rpcUrl:string,contract:Address,tokenId:bigint) {
 const c=createPublicClient({transport:http(rpcUrl)});
 const [owner,uri]=await Promise.all([
  c.readContract({address:contract,abi:abi721,functionName:'ownerOf',args:[tokenId]}),
  c.readContract({address:contract,abi:abi721,functionName:'tokenURI',args:[tokenId]})
 ]);
 return {owner,uri};
}
export async function read1155Balance(rpcUrl:string,contract:Address,owner:Address,id:bigint) {
 const c=createPublicClient({transport:http(rpcUrl)});
 return c.readContract({address:contract,abi:abi1155,functionName:'balanceOf',args:[owner,id]});
}
