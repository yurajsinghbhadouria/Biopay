// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract UserRegistration {
    uint256 private userCount;

    struct User {
        uint256 id;
        string name;
        bytes32 biometricsHash;
        bytes32 passwordHash;
    }

    mapping(address => User) private users;

    event UserRegistered(address indexed userAddress, uint256 userId, string name);

    function registerUser(
        string memory _name,
        bytes32 _biometricsHash,
        bytes32 _passwordHash
    ) public {
        require(users[msg.sender].id == 0, "User already registered");

        userCount++;

        users[msg.sender] = User({
            id: userCount,
            name: _name,
            biometricsHash: _biometricsHash,
            passwordHash: _passwordHash
        });

        emit UserRegistered(msg.sender, userCount, _name);
    }

    function getUserInfo(address _userAddress) public view returns (uint256, string memory) {
        require(users[_userAddress].id != 0, "User not registered");

        User memory user = users[_userAddress];
        return (user.id, user.name);
    }

    function verifyBiometric(address _userAddress, bytes32 _biometricsHash) public view returns (bool) {
        require(users[_userAddress].id != 0, "User not registered");

        return users[_userAddress].biometricsHash == _biometricsHash;
    }

    function verifyPassword(address _userAddress, bytes32 _passwordHash) public view returns (bool) {
        require(users[_userAddress].id != 0, "User not registered");

        return users[_userAddress].passwordHash == _passwordHash;
    }
}