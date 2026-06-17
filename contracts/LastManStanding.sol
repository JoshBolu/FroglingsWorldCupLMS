// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract LastManStanding is Ownable, Pausable, ReentrancyGuard {
    uint256 public immutable entryFee;
    bool public gameClosed;
    bool public winnersFinalized;
    uint256 public totalPlayers;
    uint256 public winnerCount;
    uint256 public prizePerWinner;

    mapping(address => bool) public participants;
    mapping(address => bool) public winners;
    mapping(address => bool) public claimed;

    error ExactEntryFeeRequired();
    error AlreadyJoined();
    error GameClosed();
    error NoWinners();
    error WinnersAlreadyFinalized();
    error NotWinner();
    error AlreadyClaimed();
    error TransferFailed();

    event PlayerJoined(address indexed player, uint256 amount);
    event WinnersFinalized(address[] winners, uint256 prizePerWinner);
    event PrizeClaimed(address indexed winner, uint256 amount);

    constructor(uint256 _entryFee, address initialOwner) Ownable(initialOwner) {
        entryFee = _entryFee;
    }

    function joinGame() external payable whenNotPaused {
        if (gameClosed) revert GameClosed();
        if (participants[msg.sender]) revert AlreadyJoined();
        if (msg.value != entryFee) revert ExactEntryFeeRequired();

        participants[msg.sender] = true;
        unchecked {
            totalPlayers++;
        }
        emit PlayerJoined(msg.sender, msg.value);
    }

    function closeGame() external onlyOwner {
        gameClosed = true;
    }

    function setWinners(address[] calldata _winners) external onlyOwner {
        if (winnersFinalized) revert WinnersAlreadyFinalized();
        if (_winners.length == 0) revert NoWinners();

        winnersFinalized = true;
        winnerCount = _winners.length;
        prizePerWinner = address(this).balance / _winners.length;

        for (uint256 i; i < _winners.length; i++) {
            winners[_winners[i]] = true;
        }

        emit WinnersFinalized(_winners, prizePerWinner);
    }

    function claimPrize() external nonReentrant whenNotPaused {
        if (!winners[msg.sender]) revert NotWinner();
        if (claimed[msg.sender]) revert AlreadyClaimed();

        claimed[msg.sender] = true;
        (bool ok,) = msg.sender.call{value: prizePerWinner}("");
        if (!ok) revert TransferFailed();

        emit PrizeClaimed(msg.sender, prizePerWinner);
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }
}
