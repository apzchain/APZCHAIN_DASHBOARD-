import { expect } from "chai";
import { ethers } from "hardhat";
describe("APZ V2 factory wrapper", function () {
  it("creates deterministic pair and records it", async function () {
    const [owner] = await ethers.getSigners();
    const WETH = await ethers.getContractFactory("APZWETH9");
    const a = await WETH.deploy(); await a.waitForDeployment();
    const b = await WETH.deploy(); await b.waitForDeployment();
    const F = await ethers.getContractFactory("APZV2Factory");
    const f = await F.deploy(owner.address); await f.waitForDeployment();
    await f.createPair(await a.getAddress(),await b.getAddress());
    const pair = await f.getPair(await a.getAddress(),await b.getAddress());
    expect(pair).not.to.equal(ethers.ZeroAddress);
    expect(await f.allPairsLength()).to.equal(1);
  });
});
