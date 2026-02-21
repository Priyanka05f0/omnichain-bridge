// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract GovernanceVoting {

    IERC20 public wrappedToken;

    uint256 public proposalCount;

    struct Proposal {
        uint256 id;
        string description;
        uint256 votes;
        bool executed;
    }

    mapping(uint256 => Proposal) public proposals;

    event ProposalCreated(uint256 id, string description);
    event ProposalPassed(uint256 id);

    constructor(address _wrappedToken) {
        wrappedToken = IERC20(_wrappedToken);
    }

    function createProposal(string memory description) external {
        proposalCount++;
        proposals[proposalCount] = Proposal(
            proposalCount,
            description,
            0,
            false
        );

        emit ProposalCreated(proposalCount, description);
    }

    function vote(uint256 proposalId) external {
        require(wrappedToken.balanceOf(msg.sender) > 0, "No voting power");

        proposals[proposalId].votes += wrappedToken.balanceOf(msg.sender);

        if (proposals[proposalId].votes > 1000 * 10**18) {
            proposals[proposalId].executed = true;
            emit ProposalPassed(proposalId);
        }
    }
}