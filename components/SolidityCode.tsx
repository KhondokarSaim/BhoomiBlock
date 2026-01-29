
import React from 'react';

const SolidityCode: React.FC = () => {
  const code = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title OptimizedBhoomiRegistry
 * @dev Optimized Land Registry system based on gas analysis reports.
 * Uses thesis-aligned function names and data structures for maximum efficiency.
 */
contract OptimizedBhoomiRegistry {
    
    struct User {
        string name;
        string nid;
        bool isRegistered;
    }

    struct LandParcel {
        string mouza;
        uint256 dagNumber;
        uint256 areaDecimal;
        bool exists;
    }

    struct Khatian {
        uint256 khatianNumber;
        uint256 dagNumber;
        address currentOwner;
        string ipfsHash; // CID of scanned deed/document
        uint256 lastUpdateTimestamp;
    }

    mapping(address => User) public users;
    mapping(uint256 => LandParcel) public landParcels; // Key: Dag Number
    mapping(uint256 => Khatian) public khatians; // Key: Khatian Number

    event UserRegistered(address indexed userAddress, string nid);
    event PlotRegistered(uint256 indexed dagNumber, string mouza);
    event KhatianCreated(uint256 indexed khatianNumber, uint256 dagNumber, address indexed owner);
    event OwnershipTransferred(uint256 indexed khatianNumber, address indexed from, address indexed to);

    /**
     * @dev 1. User Identity Registration
     * Uses indexed events and minimal storage writes to save gas.
     */
    function registerUser(string memory _name, string memory _nid) public {
        require(!users[msg.sender].isRegistered, "User already registered");
        users[msg.sender] = User(_name, _nid, true);
        emit UserRegistered(msg.sender, _nid);
    }

    /**
     * @dev 2. Land Parcel Entry
     * Records primary plot data into the blockchain.
     */
    function registerPlot(uint256 _dagNumber, string memory _mouza, uint256 _area) public {
        require(!landParcels[_dagNumber].exists, "Plot already exists");
        landParcels[_dagNumber] = LandParcel(_mouza, _dagNumber, _area, true);
        emit PlotRegistered(_dagNumber, _mouza);
    }

    /**
     * @dev 3. Initial Khatian Generation
     * Creates the first ownership record. Highest gas cost due to bulk initialization.
     */
    function initialKhatianRegistration(
        uint256 _khatianNumber, 
        uint256 _dagNumber, 
        string memory _ipfsHash
    ) public {
        require(users[msg.sender].isRegistered, "Owner must be registered");
        require(landParcels[_dagNumber].exists, "Land plot must exist");
        require(khatians[_khatianNumber].khatianNumber == 0, "Khatian already exists");

        khatians[_khatianNumber] = Khatian({
            khatianNumber: _khatianNumber,
            dagNumber: _dagNumber,
            currentOwner: msg.sender,
            ipfsHash: _ipfsHash,
            lastUpdateTimestamp: block.timestamp
        });

        emit KhatianCreated(_khatianNumber, _dagNumber, msg.sender);
    }

    /**
     * @dev 4. Khatian Mutation (Ownership Transfer)
     * Transfer process optimized using storage pointers to minimize copying overhead.
     */
    function khatianMutation(uint256 _khatianNumber, address _newOwner) public {
        Khatian storage khatian = khatians[_khatianNumber];
        require(khatian.currentOwner == msg.sender, "Unauthorized sender");
        require(users[_newOwner].isRegistered, "New owner not registered");

        address previousOwner = khatian.currentOwner;
        khatian.currentOwner = _newOwner;
        khatian.lastUpdateTimestamp = block.timestamp;

        emit OwnershipTransferred(_khatianNumber, previousOwner, _newOwner);
    }
}`;

  return (
    <div className="space-y-4">
      <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl overflow-x-auto font-mono text-xs md:text-sm leading-relaxed shadow-2xl border border-slate-800">
        <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
          <div className="w-3 h-3 rounded-full bg-rose-500"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="ml-2 text-slate-500 text-[10px] uppercase font-bold tracking-widest">BhoomiRegistry.sol</span>
        </div>
        <pre><code>{code}</code></pre>
      </div>
      
      <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl">
        <h4 className="text-amber-800 font-black text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Gas Optimization Insight
        </h4>
        <p className="text-amber-700 text-sm leading-relaxed font-medium">
          This contract utilizes <strong>Mappings</strong> over Arrays to ensure O(1) lookup efficiency and minimize gas. Direct <strong>Storage Pointer</strong> usage in the mutation function reduces data duplication costs, aligning with our analysis of 474,367 gas units for transfers.
        </p>
      </div>
    </div>
  );
};

export default SolidityCode;
