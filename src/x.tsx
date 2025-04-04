<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Game Account Page</title>
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: #f0f0f0;
            font-family: 'Press Start 2P', cursive;
            background: linear-gradient(to bottom, #ffd700, #ffaa00);
            margin: 0;
            padding: 0;
        }

        .account-container {
            background-color: rgba(255, 255, 255, 0.9);
            border-radius: 15px;
            padding: 20px;
            width: 90%;
            max-width: 800px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            animation: fadeIn 1s ease;
            display: flex;
            flex-direction: column;
            min-height: 80vh;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }

        .header {
            text-align: center;
            margin-bottom: 20px;
            border-bottom: 2px solid #b8860b;
            padding-bottom: 10px;
        }

        .avatar-username {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 20px;
            justify-content: center;
        }

        .avatar {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background-color: #b8860b;
            border: 4px solid #eee;
            box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
            animation: pulse 2s infinite alternate;
        }

        @keyframes pulse {
            from {
                transform: scale(1);
            }
            to {
                transform: scale(1.05);
            }
        }

        .username {
            font-size: 24px;
            color: #333;
            text-shadow: 1px 1px 2px #fff;
        }

        .wallet-address {
            font-size: 14px;
            color: #555;
            margin-bottom: 20px;
            text-align: center;
            background-color: #f5f5f5;
            padding: 5px;
            border-radius: 5px;
            border: 1px solid #ddd;
        }

        .stats {
            display: flex;
            justify-content: space-around;
            margin-bottom: 20px;
            text-align: center;
            flex-wrap: wrap;
            gap: 10px;
        }

        .stat-item {
            background-color: #eee;
            padding: 10px;
            border-radius: 10px;
            box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
            flex: 1 1 150px;
        }

        .recent-games {
            margin-bottom: 20px;
        }

        .recent-games h3 {
            margin-bottom: 10px;
            border-bottom: 2px solid #b8860b;
            padding-bottom: 5px;
        }

        .game-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .game-list li {
            background-color: #f9f9f9;
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 5px;
            border: 1px solid #ddd;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .achievements {
            margin-bottom: 20px;
        }

        .achievements h3 {
            margin-bottom: 10px;
            border-bottom: 2px solid #b8860b;
            padding-bottom: 5px;
        }

        .achievement-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .achievement-list li {
            background-color: #f9f9f9;
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 5px;
            border: 1px solid #ddd;
            flex: 1 1 150px;
            text-align: center;
        }

        .tab-bar {
            display: flex;
            justify-content: space-around;
            background-color: #b8860b;
            padding: 10px;
            border-radius: 10px 10px 0 0;
            margin-top: auto;
        }

        .tab-bar button {
            background-color: transparent;
            border: none;
            color: #fff;
            font-size: 16px;
            cursor: pointer;
            padding: 5px 10px;
            border-radius: 5px;
            transition: background-color 0.3s ease;
            font-family: 'Press Start 2P', cursive;
        }

        .tab-bar button:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }

        .tab-bar button.active {
            background-color: rgba(255, 255, 255, 0.3);
        }
        .friends-section {
            margin-bottom: 20px;
        }

        .friends-section h3 {
            margin-bottom: 10px;
            border-bottom: 2px solid #b8860b;
            padding-bottom: 5px;
        }

        .friends-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .friends-list li {
            background-color: #f9f9f9;
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 5px;
            border: 1px solid #ddd;
            flex: 1 1 150px;
            text-align: center;
        }
        .account-settings {
            margin-bottom: 20px;
        }

        .account-settings h3 {
            margin-bottom: 10px;
            border-bottom: 2px solid #b8860b;
            padding-bottom: 5px;
        }

        .settings-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .settings-list li {
            background-color: #f9f9f9;
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 5px;
            border: 1px solid #ddd;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
    </style>
</head>
<body>
    <div class="account-container">
        <header class="header">
            <h1>My Account</h1>
        </header>
        <div class="avatar-username">
            <div class="avatar"></div>
            <div class="username">CyberGamerX</div>
        </div>
        <div class="wallet-address">
            Wallet Address: 0x1234567890abcdef
        </div>
        <div class="stats">
            <div class="stat-item">
                <div>Games Played</div>
                <div>120</div>
            </div>
            <div class="stat-item">
                <div>Games Won</div>
                <div>85</div>
            </div>
            <div class="stat-item">
                <div>Games Lost</div>
                <div>35</div>
            </div>
        </div>
        <div class="recent-games">
            <h3>Recent Games</h3>
            <ul class="game-list">
                <li><span>Game 1</span><span>Won</span></li>
                <li><span>Game 2</span><span>Lost</span></li>
                <li><span>Game 3</span><span>Won</span></li>
            </ul>
        </div>
        <div class="achievements">
             <h3>Achievements</h3>
             <ul class="achievement-list">
                <li>Top Player</li>
                <li>Winning Streak</li>
                <li>Game Master</li>
             </ul>
        </div>
        <div class="friends-section">
            <h3>Friends</h3>
            <ul class="friends-list">
                <li>Friend1</li>
                <li>Friend2</li>
                <li>Friend3</li>
            </ul>
        </div>
        <div class="account-settings">
            <h3>Account Settings</h3>
            <ul class="settings-list">
              <li><span>Edit Profile</span> <span>></span></li>
              <li><span>Change Password</span> <span>></span></li>
              <li><span>Notifications</span> <span>></span></li>
            </ul>
        </div>
        <div class="tab-bar">
            <button class="active" data-tab="profile">Profile</button>
            <button data-tab="games">Games</button>
            <button data-tab="social">Social</button>
            <button data-tab="settings">Settings</button>
        </div>
    </div>
    <script>
        const tabs = document.querySelectorAll('.tab-bar button');
        const accountContainer = document.querySelector('.account-container');

        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                // You would also handle content swapping here, but that's beyond the scope of this HTML/CSS example.
                //  For example, you could have different sections within the account-container and show/hide them.
            });
        });
    </script>
</body>
</html>
