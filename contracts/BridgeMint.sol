// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

interface IWrappedVaultToken {
    function mint(address to, uint256 amount) external;
    function burn(address from, uint256 amount) external;
}

contract BridgeMint is AccessControl {

    bytes32 public constant RELAYER_ROLE = keccak256("RELAYER_ROLE");

    IWrappedVaultToken public wrappedToken;

    mapping(uint256 => bool) public processedNonces;

    event Minted(address indexed user, uint256 amount, uint256 nonce);
    event Burned(address indexed user, uint256 amount, uint256 nonce);

    constructor(address _wrappedToken) {
        wrappedToken = IWrappedVaultToken(_wrappedToken);
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    function mintWrapped(address user, uint256 amount, uint256 nonce)
        external
        onlyRole(RELAYER_ROLE)
    {
        require(!processedNonces[nonce], "Nonce already processed");

        processedNonces[nonce] = true;

        wrappedToken.mint(user, amount);

        emit Minted(user, amount, nonce);
    }

    function burn(uint256 amount) external {
        uint256 nonce = block.timestamp;

        wrappedToken.burn(msg.sender, amount);

        emit Burned(msg.sender, amount, nonce);
    }
}