// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/** Owner-managed ERC-1155 collection template; not audited. */
contract APZCollection1155 is ERC1155, Ownable {
    constructor(string memory baseURI_) ERC1155(baseURI_) Ownable(msg.sender) {}
    function mint(address to, uint256 id, uint256 amount, bytes calldata data) external onlyOwner {
        require(to != address(0), "ZERO_RECIPIENT");
        require(amount > 0, "ZERO_AMOUNT");
        _mint(to, id, amount, data);
    }
    function mintBatch(address to, uint256[] calldata ids, uint256[] calldata amounts, bytes calldata data) external onlyOwner {
        require(to != address(0), "ZERO_RECIPIENT");
        require(ids.length == amounts.length && ids.length > 0, "INVALID_BATCH");
        _mintBatch(to, ids, amounts, data);
    }
}
