// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract UserRegistration {
    struct User {
        string name;
        string biometrics;
        string password;
        uint256 accountId;
    }

    mapping(uint256 => User) private users;
    uint256 private userCount;

    function registerUser(string memory name, string memory biometrics, string memory password) public {
        userCount++;
        users[userCount] = User(name, biometrics, password, userCount);
    }

    function getUser(uint256 accountId) public view returns (string memory, string memory, string memory) {
        require(accountId > 0 && accountId <= userCount, "Invalid account ID");
        User memory user = users[accountId];
        return (user.name, user.biometrics, user.password);
    }
}
