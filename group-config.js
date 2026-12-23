/*!
 * StockMS Group Configuration — กลุ่มสุรากระทิงแดง
 * Isolated database & browser storage namespace.
 */
(function () {
    'use strict';
    window.__STOCKMS_GROUP_CONFIG__ = {
        groupId: 'redbull',
        groupName: 'กลุ่มสุรากระทิงแดง',
        shortName: 'กระทิงแดง',
        storageNamespace: 'redbull',
        hashPepper: 'stockms-redbull-v1',
        defaultFactoryId: 'ms.ntd',
        expectedFactories: 5,
        archiveKeepMonths: 36,
        cloud: {
            xorKey: 90,
            apiKeyCipherBytes: [
                27, 19, 32, 59, 9, 35, 25, 54, 54, 40, 5, 59, 8, 13, 52, 105, 108, 110, 105, 42, 10, 43, 60, 15, 31, 60, 21, 27, 52, 28, 109, 30, 42, 5, 59, 20, 55, 107, 61
            ],
            authDomain: 'stockms-redbull.firebaseapp.com',
            projectId: 'stockms-redbull',
            storageBucket: 'stockms-redbull.firebasestorage.app',
            messagingSenderId: '700067865659',
            appId: '1:700067865659:web:663ac1d1b2cb43aabae81e'
        },
        seedUsers: [
            { username: 'admin', plain: 'admin321', role: 'admin', displayName: 'ผู้ดูแลระบบกลาง (Admin)' },
            { username: 'ms.rbd', plain: 'msrbd', role: 'manager', displayName: 'ผู้จัดการกลุ่มสุรากระทิงแดง' },
            { username: 'ms.ntd', plain: 'msntd', role: 'factory', displayName: 'บริษัท นทีชัย จำกัด' },
            { username: 'ms.lcd', plain: 'mslcd', role: 'factory', displayName: 'บริษัท หลักชัย จำกัด' },
            { username: 'ms.smd', plain: 'mssmd', role: 'factory', displayName: 'บริษัท สีมาธุรกิจ จำกัด' },
            { username: 'ms.uwd', plain: 'msuwd', role: 'factory', displayName: 'บริษัท ยูไนเต็ด ไวน์เนอรี่ แอนด์ดิสทิลเลอรี่ จำกัด' }
        ]
    };
})();