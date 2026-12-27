// SPDX-License-Identifier: GPL-3.0
pragma solidity =0.6.6;
import "@uniswap/v2-periphery/contracts/UniswapV2Router02.sol";

/** Thin deployment wrapper around canonical Uniswap V2 router. */
contract APZV2Router is UniswapV2Router02 {
    constructor(address factory, address wrappedNative)
        public UniswapV2Router02(factory, wrappedNative) {}
}
