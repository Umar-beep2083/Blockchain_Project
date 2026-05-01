// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MedicineTracker {

    address public owner;

    struct Medicine {
        string name;
        string manufacturer;
        string batchNumber;
        uint256 manufactureDate;
        uint256 expiryDate;
        address registeredBy;
        bool exists;
        bool recalled;
    }

    // batchNumber string => Medicine struct
    mapping(string => Medicine) private medicines;
    string[] public allBatches;

    event MedicineAdded(string batchNumber, string name, address registeredBy);
    event MedicineRecalled(string batchNumber);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function addMedicine(
        string memory _name,
        string memory _manufacturer,
        string memory _batchNumber,
        uint256 _manufactureDate,
        uint256 _expiryDate
    ) public {
        require(!medicines[_batchNumber].exists, "Batch already registered");
        require(_expiryDate > block.timestamp, "Expiry date must be in future");

        medicines[_batchNumber] = Medicine({
            name: _name,
            manufacturer: _manufacturer,
            batchNumber: _batchNumber,
            manufactureDate: _manufactureDate,
            expiryDate: _expiryDate,
            registeredBy: msg.sender,
            exists: true,
            recalled: false
        });

        allBatches.push(_batchNumber);
        emit MedicineAdded(_batchNumber, _name, msg.sender);
    }

    function getMedicine(string memory _batchNumber)
        public
        view
        returns (
            string memory name,
            string memory manufacturer,
            uint256 manufactureDate,
            uint256 expiryDate,
            address registeredBy,
            bool recalled
        )
    {
        require(medicines[_batchNumber].exists, "Medicine not found");
        Medicine memory m = medicines[_batchNumber];
        return (m.name, m.manufacturer, m.manufactureDate, m.expiryDate, m.registeredBy, m.recalled);
    }

    function isExpired(string memory _batchNumber) public view returns (bool) {
        require(medicines[_batchNumber].exists, "Medicine not found");
        return block.timestamp > medicines[_batchNumber].expiryDate;
    }

    function isAuthentic(string memory _batchNumber) public view returns (bool) {
        return medicines[_batchNumber].exists && !medicines[_batchNumber].recalled;
    }

    function recallBatch(string memory _batchNumber) public onlyOwner {
        require(medicines[_batchNumber].exists, "Medicine not found");
        medicines[_batchNumber].recalled = true;
        emit MedicineRecalled(_batchNumber);
    }

    function getTotalBatches() public view returns (uint256) {
        return allBatches.length;
    }
}
