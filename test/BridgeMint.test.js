const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BridgeMint", function () {
  let bridgeMint;
  let wrappedToken;
  let owner;
  let user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    // Deploy WrappedVaultToken
    const WrappedToken = await ethers.getContractFactory("WrappedVaultToken");
    wrappedToken = await WrappedToken.deploy();
    await wrappedToken.waitForDeployment();

    // Deploy BridgeMint
    const BridgeMint = await ethers.getContractFactory("BridgeMint");
    bridgeMint = await BridgeMint.deploy(await wrappedToken.getAddress());
    await bridgeMint.waitForDeployment();

    // Give owner RELAYER_ROLE
    const RELAYER_ROLE = await bridgeMint.RELAYER_ROLE();
    await bridgeMint.grantRole(RELAYER_ROLE, owner.address);

    // 🔥 VERY IMPORTANT:
    // Allow BridgeMint contract to mint tokens
    const MINTER_ROLE = await wrappedToken.MINTER_ROLE();
    await wrappedToken.grantRole(
      MINTER_ROLE,
      await bridgeMint.getAddress()
    );
  });

  it("Should allow relayer to mint", async function () {
    const amount = ethers.parseEther("1");
    const nonce = 1;

    await expect(
      bridgeMint.mintWrapped(user.address, amount, nonce)
    ).to.emit(bridgeMint, "Minted");
  });

  it("Should NOT allow non-relayer to mint", async function () {
    const amount = ethers.parseEther("1");
    const nonce = 2;

    await expect(
      bridgeMint.connect(user).mintWrapped(user.address, amount, nonce)
    ).to.be.reverted;
  });

  it("Should prevent duplicate mint with same nonce", async function () {
    const amount = ethers.parseEther("1");
    const nonce = 5;

    await bridgeMint.mintWrapped(user.address, amount, nonce);

    await expect(
      bridgeMint.mintWrapped(user.address, amount, nonce)
    ).to.be.revertedWith("Nonce already processed");
  });
});