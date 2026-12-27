// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * APZ ERC-721 collection template. Owner-only minting is intentional.
 * This template is not audited and must not be deployed to mainnet without review.
 */
contract APZCollection721 is ERC721URIStorage, Ownable {
    uint256 public nextTokenId = 1;
    uint256 public immutable maxSupply;
    constructor(string memory name_, string memory symbol_, uint256 maxSupply_)
        ERC721(name_, symbol_) Ownable(msg.sender) {
        require(maxSupply_ > 0, "MAX_SUPPLY_ZERO");
        maxSupply = maxSupply_;
    }
    function mint(address to, string calldata tokenURI_) external onlyOwner returns (uint256 id) {
        require(to != address(0), "ZERO_RECIPIENT");
        require(nextTokenId <= maxSupply, "MAX_SUPPLY");
        id = nextTokenId++;
        _safeMint(to, id);
        _setTokenURI(id, tokenURI_);
    }
}
