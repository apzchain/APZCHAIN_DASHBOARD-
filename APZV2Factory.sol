// SPDX-License-Identifier: GPL-3.0
pragma solidity =0.5.16;
import "@uniswap/v2-core/contracts/UniswapV2Factory.sol";

/** Thin deployment wrapper around canonical Uniswap V2 factory. */
contract APZV2Factory is UniswapV2Factory {
    constructor(address feeToSetter) public UniswapV2Factory(feeToSetter) {}
}
