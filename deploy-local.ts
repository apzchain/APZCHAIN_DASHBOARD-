import { ethers } from "hardhat";
async function main() {
  const [deployer] = await ethers.getSigners();
  const WETH = await ethers.getContractFactory("APZWETH9");
  const weth = await WETH.deploy();
  await weth.waitForDeployment();

  const Factory = await ethers.getContractFactory("APZV2Factory");
  const factory = await Factory.deploy(deployer.address);
  await factory.waitForDeployment();

  const Router = await ethers.getContractFactory("APZV2Router");
  const router = await Router.deploy(await factory.getAddress(), await weth.getAddress());
  await router.waitForDeployment();

  const C721 = await ethers.getContractFactory("APZCollection721");
  const nft721 = await C721.deploy("APZ Collectibles","APZNFT",10000);
  await nft721.waitForDeployment();
  const C1155 = await ethers.getContractFactory("APZCollection1155");
  const nft1155 = await C1155.deploy("ipfs://REPLACE_WITH_METADATA_CID/{id}.json");
  await nft1155.waitForDeployment();

  console.log(JSON.stringify({
    network:"LOCAL HARHAT ONLY",
    deployer:deployer.address,
    WETH9:await weth.getAddress(),
    APZV2Factory:await factory.getAddress(),
    APZV2Router:await router.getAddress(),
    APZCollection721:await nft721.getAddress(),
    APZCollection1155:await nft1155.getAddress()
  },null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
