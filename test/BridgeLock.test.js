const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BridgeLock", function () {
  let bridgeLock;
  let vaultToken;
  let owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();

    // Deploy token first
    const WrappedToken = await ethers.getContractFactory("WrappedVaultToken");
    vaultToken = await WrappedToken.deploy();
    await vaultToken.waitForDeployment();

    // Deploy BridgeLock with token address
    const BridgeLock = await ethers.getContractFactory("BridgeLock");
    bridgeLock = await BridgeLock.deploy(await vaultToken.getAddress());
    await bridgeLock.waitForDeployment();

    // Mint tokens to owner so they can lock
    const MINTER_ROLE = await vaultToken.MINTER_ROLE();
    await vaultToken.grantRole(MINTER_ROLE, owner.address);
    await vaultToken.mint(owner.address, ethers.parseEther("10"));

    // Approve BridgeLock to spend tokens
    await vaultToken.approve(await bridgeLock.getAddress(), ethers.parseEther("10"));
  });

  it("Should emit Locked event when tokens are locked", async function () {
    const amount = ethers.parseEther("1");

    await expect(
      bridgeLock.lock(amount)
    ).to.emit(bridgeLock, "Locked");
  });
});