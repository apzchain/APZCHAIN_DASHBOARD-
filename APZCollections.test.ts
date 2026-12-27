import { expect } from "chai";
import { ethers } from "hardhat";
describe("APZ NFT templates", function () {
  it("mints ERC721 only from owner and enforces supply", async function () {
    const [owner, user] = await ethers.getSigners();
    const C = await ethers.getContractFactory("APZCollection721");
    const c = await C.deploy("APZ","APZ",1);
    await c.mint(user.address,"ipfs://token");
    expect(await c.ownerOf(1)).to.equal(user.address);
    await expect(c.mint(user.address,"ipfs://second")).to.be.revertedWith("MAX_SUPPLY");
    await expect(c.connect(user).mint(user.address,"ipfs://x")).to.be.reverted;
  });
  it("mints ERC1155 batch with owner permission", async function () {
    const [owner,user] = await ethers.getSigners();
    const C = await ethers.getContractFactory("APZCollection1155");
    const c = await C.deploy("ipfs://base/{id}.json");
    await c.mintBatch(user.address,[1,2],[5,7],"0x");
    expect(await c.balanceOf(user.address,1)).to.equal(5);
    expect(await c.balanceOf(user.address,2)).to.equal(7);
  });
});
