const { getUserProfile } = require('./profile.js');
    console.log('🧪 Running automated CI test suite...');
    const user = getUserProfile(101);
    if (user && user.id === 101 && user.name === 'Alex') {
        console.log('✅ PASS: getUserProfile returned valid user data');
        process.exit(0);
    } else {
        console.error('❌ FAIL: Invalid profile output');
        process.exit(1);
    }
