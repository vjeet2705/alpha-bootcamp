const { getUserProfile } = require('./profile.js');
    console.log('🧪 Running automated CI test suite...');
    const user = getUserProfile(101);
    if (user && user.avatar) {
        console.log('✅ PASS: avatar field present');
        process.exit(0);
    } else {
        console.error('❌ FAIL: avatar missing');
        process.exit(1);
    }
