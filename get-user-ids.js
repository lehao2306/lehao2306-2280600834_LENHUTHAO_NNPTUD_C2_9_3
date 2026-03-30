require('dotenv').config();
const User = require('./schemas/users');
require('./configs/database')().then(async () => {
    const users = await User.find({ username: { $in: ['user1', 'user2'] } });
    console.log(JSON.stringify(users, null, 2));
    process.exit();
});
