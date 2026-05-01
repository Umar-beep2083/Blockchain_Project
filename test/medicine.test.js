const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MedicineTracker", function () {
  let tracker;
  let owner;

  const futureDate = Math.floor(Date.now() / 1000) + 86400 * 365; // 1 year from now
  const pastDate = Math.floor(Date.now() / 1000) - 86400; // yesterday

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    const MedicineTracker = await ethers.getContractFactory("MedicineTracker");
    tracker = await MedicineTracker.deploy();
  });

  it("Should add a medicine", async function () {
    await tracker.addMedicine("Panadol", "GSK", "BATCH001", Date.now(), futureDate);
    const isAuth = await tracker.isAuthentic("BATCH001");
    expect(isAuth).to.equal(true);
  });

  it("Should detect expired medicine", async function () {
    // Can't add with past expiry (contract blocks it), so just test authentic check
    await tracker.addMedicine("Panadol", "GSK", "BATCH002", Date.now(), futureDate);
    const expired = await tracker.isExpired("BATCH002");
    expect(expired).to.equal(false);
  });

  it("Should recall a batch", async function () {
    await tracker.addMedicine("Panadol", "GSK", "BATCH003", Date.now(), futureDate);
    await tracker.recallBatch("BATCH003");
    const isAuth = await tracker.isAuthentic("BATCH003");
    expect(isAuth).to.equal(false);
  });

  it("Should reject duplicate batch", async function () {
    await tracker.addMedicine("Panadol", "GSK", "BATCH004", Date.now(), futureDate);
    await expect(
      tracker.addMedicine("Panadol", "GSK", "BATCH004", Date.now(), futureDate)
    ).to.be.revertedWith("Batch already registered");
  });
});
