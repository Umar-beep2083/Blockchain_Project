const hre = require("hardhat");

async function main() {
  console.log("Deploying MedicineTracker...");

  const MedicineTracker = await hre.ethers.getContractFactory("MedicineTracker");
  const tracker = await MedicineTracker.deploy();
  await tracker.waitForDeployment();

  const address = await tracker.getAddress();
  console.log("MedicineTracker deployed to:", address);
  console.log("Save this address! You need it in the frontend.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
