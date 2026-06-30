// db.js - قاعدة البيانات المحلية الشاملة
// Miss Eman Mamdouh Platform - Database Layer
// =============================================

(function(global) {
    'use strict';

    // مفتاح التخزين الرئيسي
    const DB_KEY = 'eman_platform_db';
    const DB_VERSION = '2.0';

    // ========== هيكل قاعدة البيانات الافتراضي ==========
    const DEFAULT_DB = {
        _meta: {
            version: DB_VERSION,
            created: new Date().toISOString(),
            lastUpdated: new Date().toISOString()
        },

        // ========== الطلاب ==========
        students: [
            {
                id: 1, name: 'أحمد محمد علي', phone: '01012345678', email: 'ahmed@test.com',
                parentPhone: '01111111111', password: '12345', grade: 'الأول الثانوي',
                type: 'سنتر', governorate: 'قنا', city: 'نجع حمادي',
                courses: [1], activeCodes: ['ABCD-1234'],
                lastLogin: new Date().toISOString(), status: 'active',
                devices: [{ id: 'dev_1', name: 'Mobile', lastUsed: new Date().toISOString() }],
                watchHistory: [], examResults: [],
                createdAt: '2026-01-15T10:00:00Z'
            },
            {
                id: 2, name: 'سارة أحمد حسن', phone: '01123456789', email: 'sara@test.com',
                parentPhone: '01222222222', password: '54321', grade: 'الثاني الثانوي',
                type: 'أون لاين', governorate: 'الأقصر', city: 'الأقصر',
                courses: [1, 2], activeCodes: [],
                lastLogin: new Date(Date.now() - 86400000).toISOString(), status: 'active',
                devices: [], watchHistory: [], examResults: [],
                createdAt: '2026-01-20T10:00:00Z'
            },
            {
                id: 3, name: 'محمد علي إبراهيم', phone: '01234567890', email: 'moh@test.com',
                parentPhone: '01333333333', password: '11111', grade: 'الثالث الثانوي',
                type: 'سنتر', governorate: 'سوهاج', city: 'سوهاج',
                courses: [3], activeCodes: [],
                lastLogin: new Date(Date.now() - 604800000).toISOString(), status: 'inactive',
                devices: [], watchHistory: [], examResults: [],
                createdAt: '2026-02-01T10:00:00Z'
            },
            {
                id: 4, name: 'فاطمة حسن محمود', phone: '01098765432', email: 'fatma@test.com',
                parentPhone: '01444444444', password: '99999', grade: 'الثالث الثانوي',
                type: 'أون لاين', governorate: 'أسوان', city: 'أسوان',
                courses: [3, 4], activeCodes: [],
                lastLogin: new Date(Date.now() - 7200000).toISOString(), status: 'active',
                devices: [], watchHistory: [], examResults: [],
                createdAt: '2026-02-05T10:00:00Z'
            },
            {
                id: 5, name: 'نور الدين خالد', phone: '01567890123', email: 'nour@test.com',
                parentPhone: '01555555555', password: '22222', grade: 'الأول الثانوي',
                type: 'سنتر', governorate: 'أسيوط', city: 'أسيوط',
                courses: [1, 2], activeCodes: [],
                lastLogin: new Date(Date.now() - 3600000).toISOString(), status: 'active',
                devices: [], watchHistory: [], examResults: [],
                createdAt: '2026-02-10T10:00:00Z'
            }
        ],

        // ========== الكورسات ==========
        courses: [
            {
                id: 1, title: 'كورس التأسيس الشامل', category: 'foundation',
                grade: 'كل المراحل', price: 0, cardColor: '#4facfe',
                imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600',
                description: 'تأسيس شامل في اللغة الإنجليزية من الصفر - مجاني للجميع',
                startDate: '2026-01-01', endDate: '2026-12-31',
                status: 'visible', isOpen: true, subscribersCount: 450,
                createdAt: '2026-01-01T00:00:00Z'
            },
            {
                id: 2, title: 'أولى ثانوي - ترم 2', category: 'stages',
                grade: 'الأول الثانوي', price: 295, cardColor: '#10b981',
                imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600',
                description: 'كورس شامل للصف الأول الثانوي - الترم الثاني',
                startDate: '2026-02-01', endDate: '2026-06-30',
                status: 'visible', isOpen: true, subscribersCount: 230,
                createdAt: '2026-01-15T00:00:00Z'
            },
            {
                id: 3, title: 'تالتة ثانوي - ترم كامل', category: 'stages',
                grade: 'الثالث الثانوي', price: 550, cardColor: '#a855f7',
                imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600',
                description: 'كورس شامل للصف الثالث الثانوي',
                startDate: '2026-09-01', endDate: '2027-06-30',
                status: 'visible', isOpen: true, subscribersCount: 180,
                createdAt: '2026-01-15T00:00:00Z'
            },
            {
                id: 4, title: 'مراجعة نهائية - تالتة ثانوي', category: 'final_review',
                grade: 'الثالث الثانوي', price: 200, cardColor: '#f59e0b',
                imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600',
                description: 'مراجعة نهائية شاملة قبل الامتحانات',
                startDate: '2026-05-01', endDate: '2026-06-30',
                status: 'visible', isOpen: true, subscribersCount: 120,
                createdAt: '2026-04-01T00:00:00Z'
            }
        ],

        // ========== الوحدات والدروس ==========
        units: [
            {
                id: 1, courseId: 1, title: 'أساسيات اللغة الإنجليزية',
                order: 1, status: 'published'
            },
            {
                id: 2, courseId: 2, title: 'Unit 7 - Health & Fitness',
                order: 1, status: 'published'
            },
            {
                id: 3, courseId: 2, title: 'Unit 8 - Robots & Technology',
                order: 2, status: 'published'
            }
        ],

        lessons: [
            {
                id: 1, unitId: 1, courseId: 1, title: 'فيديو تعريفي بالكورس',
                type: 'video', youtubeUrl: '', duration: '15 دقيقة',
                description: 'مقدمة عن الكورس وطريقة المذاكرة', order: 1,
                isLocked: false, isLastLesson: false, status: 'published'
            },
            {
                id: 2, unitId: 1, courseId: 1, title: 'الحروف الأبجدية',
                type: 'video', youtubeUrl: '', duration: '30 دقيقة',
                description: 'شرح الحروف الأبجدية ونطقها', order: 2,
                isLocked: false, isLastLesson: false, status: 'published'
            },
            {
                id: 3, unitId: 2, courseId: 2, title: 'شرح الجرامر - Unit 7',
                type: 'video', youtubeUrl: '', duration: '45 دقيقة',
                description: 'شرح قواعد الجرامر في الوحدة السابعة', order: 1,
                isLocked: true, isLastLesson: false, status: 'published'
            }
        ],

        // ========== الامتحانات ==========
        exams: [
            {
                id: 'demo',
                title: 'امتحان تجريبي',
                displayName: 'امتحان تجريبي - تدريب',
                type: 'exam',
                courseId: 1,
                unitId: 1,
                afterLessonId: 2,
                duration: 30,
                questionsCount: 5,
                totalMark: 10,
                passScore: 60,
                attempts: 1,
                description: 'هذا امتحان تجريبي للتدريب على نظام الامتحانات.',
                instructions: 'تأكد من المذاكرة جيداً قبل البدء. النظام يراقب الغش تلقائياً.',
                status: 'published',
                createdAt: '2026-02-01T00:00:00Z',
                // الأسئلة الرئيسية
                questions: [
                    { id: 1, text: 'Choose the correct answer:', img: null, opts: [{ id: 'a', l: 'A', t: 'has gone' }, { id: 'b', l: 'B', t: 'had gone' }, { id: 'c', l: 'C', t: 'went' }, { id: 'd', l: 'D', t: 'going' }], ans: 'b' },
                    { id: 2, text: 'Select the correct form:', img: null, opts: [{ id: 'a', l: 'A', t: 'written' }, { id: 'b', l: 'B', t: 'wrote' }, { id: 'c', l: 'C', t: 'writing' }, { id: 'd', l: 'D', t: 'writed' }], ans: 'a' },
                    { id: 3, text: 'Past participle of "go"?', img: null, opts: [{ id: 'a', l: 'A', t: 'went' }, { id: 'b', l: 'B', t: 'gone' }, { id: 'c', l: 'C', t: 'going' }, { id: 'd', l: 'D', t: 'goed' }], ans: 'b' },
                    { id: 4, text: 'Choose the right tense:', img: null, opts: [{ id: 'a', l: 'A', t: 'Present Simple' }, { id: 'b', l: 'B', t: 'Present Perfect' }, { id: 'c', l: 'C', t: 'Past Simple' }, { id: 'd', l: 'D', t: 'Past Perfect' }], ans: 'b' },
                    { id: 5, text: 'Fill in the blank:', img: null, opts: [{ id: 'a', l: 'A', t: 'am' }, { id: 'b', l: 'B', t: 'is' }, { id: 'c', l: 'C', t: 'are' }, { id: 'd', l: 'D', t: 'was' }], ans: 'c' }
                ],
                // أسئلة بديلة (للتسميع)
                alternativeQuestions: []
            },
            {
                id: 'exam_u7',
                title: 'امتحان Unit 7',
                displayName: 'امتحان Unit 7 - شامل',
                type: 'exam',
                courseId: 2,
                unitId: 2,
                afterLessonId: 3,
                duration: 45,
                questionsCount: 10,
                totalMark: 20,
                passScore: 60,
                attempts: 1,
                description: 'امتحان شامل على الوحدة السابعة',
                instructions: 'الامتحان يحتوي على 10 أسئلة. لا يمكن الخروج والعودة.',
                status: 'published',
                createdAt: '2026-02-15T00:00:00Z',
                questions: [
                    { id: 1, text: 'Q1: Choose the correct:', img: null, opts: [{ id: 'a', l: 'A', t: 'Option 1' }, { id: 'b', l: 'B', t: 'Option 2' }, { id: 'c', l: 'C', t: 'Option 3' }, { id: 'd', l: 'D', t: 'Option 4' }], ans: 'a' },
                    { id: 2, text: 'Q2: Select the right answer:', img: null, opts: [{ id: 'a', l: 'A', t: 'Option 1' }, { id: 'b', l: 'B', t: 'Option 2' }, { id: 'c', l: 'C', t: 'Option 3' }, { id: 'd', l: 'D', t: 'Option 4' }], ans: 'c' }
                ],
                alternativeQuestions: []
            },
            {
                id: 'tasmee_u7',
                title: 'تسميع Unit 7',
                displayName: 'تسميع Unit 7',
                type: 'tasmee',
                courseId: 2,
                unitId: 2,
                afterLessonId: 3,
                duration: 15,
                questionsCount: 5,
                totalMark: 10,
                passScore: 70,
                attempts: 1,
                description: 'تسميع على كلمات الوحدة السابعة. إذا خرجت من الامتحان سيظهر لك الامتحان البديل.',
                instructions: 'تسميع تلقائي. لا يمكن الخروج. إذا خرجت ستحصل على الامتحان البديل فقط.',
                status: 'published',
                createdAt: '2026-02-16T00:00:00Z',
                // أسئلة أساسية
                questions: [
                    { id: 1, text: 'ترجم: Health', img: null, opts: [{ id: 'a', l: 'A', t: 'صحة' }, { id: 'b', l: 'B', t: 'ثروة' }, { id: 'c', l: 'C', t: 'سعادة' }, { id: 'd', l: 'D', t: 'حزن' }], ans: 'a' },
                    { id: 2, text: 'ترجم: Fitness', img: null, opts: [{ id: 'a', l: 'A', t: 'طعام' }, { id: 'b', l: 'B', t: 'لياقة' }, { id: 'c', l: 'C', t: 'نوم' }, { id: 'd', l: 'D', t: 'ماء' }], ans: 'b' },
                    { id: 3, text: 'ترجم: Exercise', img: null, opts: [{ id: 'a', l: 'A', t: 'امتحان' }, { id: 'b', l: 'B', t: 'تمرين' }, { id: 'c', l: 'C', t: 'كتاب' }, { id: 'd', l: 'D', t: 'قلم' }], ans: 'b' }
                ],
                // أسئلة بديلة (تظهر لو الطالب خرج ودخل تاني)
                alternativeQuestions: [
                    { id: 1, text: 'ترجم: Disease', img: null, opts: [{ id: 'a', l: 'A', t: 'مرض' }, { id: 'b', l: 'B', t: 'علاج' }, { id: 'c', l: 'C', t: 'دواء' }, { id: 'd', l: 'D', t: 'طبيب' }], ans: 'a' },
                    { id: 2, text: 'ترجم: Treatment', img: null, opts: [{ id: 'a', l: 'A', t: 'مرض' }, { id: 'b', l: 'B', t: 'علاج' }, { id: 'c', l: 'C', t: 'تشخيص' }, { id: 'd', l: 'D', t: 'ألم' }], ans: 'b' },
                    { id: 3, text: 'ترجم: Recovery', img: null, opts: [{ id: 'a', l: 'A', t: 'تعافي' }, { id: 'b', l: 'B', t: 'انتكاسة' }, { id: 'c', l: 'C', t: 'عملية' }, { id: 'd', l: 'D', t: 'حقنة' }], ans: 'a' }
                ]
            }
        ],

        // ========== نتائج الامتحانات ==========
        examResults: [
            { id: 1, examId: 'exam_u7', studentId: 1, score: 85, correct: 8, wrong: 1, skipped: 1, attempt: 1, passed: true, date: '2026-02-15T14:30:00Z' },
            { id: 2, examId: 'exam_u7', studentId: 2, score: 45, correct: 4, wrong: 5, skipped: 1, attempt: 1, passed: false, date: '2026-02-15T15:00:00Z' },
            { id: 3, examId: 'exam_u7', studentId: 4, score: 95, correct: 9, wrong: 1, skipped: 0, attempt: 1, passed: true, date: '2026-02-16T10:00:00Z' },
            { id: 4, examId: 'tasmee_u7', studentId: 1, score: 100, correct: 3, wrong: 0, skipped: 0, attempt: 1, passed: true, date: '2026-02-16T11:00:00Z' }
        ],

        // ========== محاولات دخول الامتحانات (للتسميع) ==========
        examAttempts: [
            // { examId: 'tasmee_u7', studentId: 1, used: true, attemptNumber: 1, date: '...' }
        ],

        // ========== أكواد الاشتراك ==========
        subscriptionCodes: [
            { id: 1, code: 'ABCD-1234', courseId: 2, isUsed: true, usedByStudentId: 1, usedAt: '2026-02-01T10:00:00Z', createdAt: '2026-01-25T00:00:00Z', startDate: '2026-01-25', expiresAt: '2026-06-30' },
            { id: 2, code: 'EFGH-5678', courseId: 2, isUsed: false, usedByStudentId: null, usedAt: null, createdAt: '2026-01-25T00:00:00Z', startDate: '2026-01-25', expiresAt: '2026-06-30' },
            { id: 3, code: 'IJKL-9012', courseId: 3, isUsed: false, usedByStudentId: null, usedAt: null, createdAt: '2026-02-05T00:00:00Z', startDate: '2026-02-05', expiresAt: '2026-06-30' },
            { id: 4, code: 'MNOP-3456', courseId: 3, isUsed: false, usedByStudentId: null, usedAt: null, createdAt: '2026-02-05T00:00:00Z', startDate: '2026-02-05', expiresAt: '2026-06-30' },
            { id: 5, code: 'QRST-7890', courseId: 1, isUsed: false, usedByStudentId: null, usedAt: null, createdAt: '2026-02-10T00:00:00Z', startDate: '2026-02-10', expiresAt: '2026-12-31' }
        ],

        // ========== الإشعارات ==========
        notifications: [
            { id: 1, title: 'مرحباً بكم في المنصة! 🎉', body: 'ابدأ رحلة التفوق مع Miss Eman', type: 'info', targetGrade: 'all', isRead: {}, createdAt: new Date().toISOString() },
            { id: 2, title: 'امتحان Unit 7 متاح الآن 📝', body: 'دخل الامتحان وابدأ حل الأسئلة', type: 'exam', targetGrade: 'الأول الثانوي', isRead: {}, createdAt: new Date().toISOString() }
        ],

        // ========== سجل النشاط ==========
        activityLog: [
            { id: 1, studentId: 1, action: 'login', detail: 'تسجيل دخول', device: '📱 Mobile', ip: '197.56.xx.xx', date: new Date(Date.now() - 300000).toISOString() },
            { id: 2, studentId: 2, action: 'watch_video', detail: 'مشاهدة: شرح الجرامر - Unit 7', device: '💻 Desktop', ip: '41.33.xx.xx', date: new Date(Date.now() - 720000).toISOString() },
            { id: 3, studentId: 3, action: 'cheat_attempt', detail: 'خروج من امتحان Unit 8', device: '📱 Mobile', ip: '156.44.xx.xx', date: new Date(Date.now() - 1200000).toISOString() },
            { id: 4, studentId: 4, action: 'exam_submit', detail: 'تسليم امتحان Unit 7 - 95%', device: '💻 Desktop', ip: '102.88.xx.xx', date: new Date(Date.now() - 1800000).toISOString() }
        ],

        // ========== إعدادات المنصة ==========
        settings: {
            platformName: 'Miss Eman Mamdouh Platform',
            maxDevices: 1,
            requiredWatchPercent: 70,
            refundFeePercent: 5,
            refundDays: 14,
            exchangeDays: 10,
            stat_students: 500,
            stat_youtube: 505,
            stat_facebook: 125,
            whatsapp_url: 'https://wa.me/201008673565',
            phone1: '+20 100 867 3565',
            phone2: '+20 111 222 3333',
            facebook_url: '#',
            youtube_url: '#',
            tiktok_url: '#',
            instagram_url: '#',
            telegram_1: '#',
            telegram_2: '#',
            telegram_3: '#'
        },

        // ========== بيانات الاشتراكات الشهرية (للرسم البياني) ==========
        monthlySubscriptions: [
            { month: 'سبتمبر', year: 2025, count: 45 },
            { month: 'أكتوبر', year: 2025, count: 78 },
            { month: 'نوفمبر', year: 2025, count: 120 },
            { month: 'ديسمبر', year: 2025, count: 95 },
            { month: 'يناير', year: 2026, count: 180 },
            { month: 'فبراير', year: 2026, count: 220 },
            { month: 'مارس', year: 2026, count: 190 },
            { month: 'أبريل', year: 2026, count: 250 },
            { month: 'مايو', year: 2026, count: 310 },
            { month: 'يونيو', year: 2026, count: 280 }
        ],

        // ========== توزيع الطلاب حسب المحافظة ==========
        governorateStats: {
            'قنا': 180, 'الأقصر': 95, 'أسوان': 70, 'سوهاج': 85,
            'أسيوط': 60, 'المنيا': 45, 'بني سويف': 30, 'الفيوم': 25,
            'الوادي الجديد': 15, 'البحر الأحمر': 10, 'القاهرة': 40,
            'الجيزة': 35, 'الإسكندرية': 20
        }
    };

    // ========== تحميل / حفظ قاعدة البيانات ==========
    function loadDB() {
        try {
            const stored = localStorage.getItem(DB_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (parsed._meta && parsed._meta.version === DB_VERSION) {
                    return parsed;
                }
            }
        } catch (e) {
            console.warn('DB load error, using defaults:', e);
        }
        // حفظ القيم الافتراضية
        saveDB(DEFAULT_DB);
        return JSON.parse(JSON.stringify(DEFAULT_DB));
    }

    function saveDB(data) {
        try {
            data._meta.lastUpdated = new Date().toISOString();
            localStorage.setItem(DB_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('DB save error:', e);
            return false;
        }
    }

    function resetDB() {
        localStorage.removeItem(DB_KEY);
        return loadDB();
    }

    // ========== تصدير ==========
    global.PlatformDB = {
        load: loadDB,
        save: saveDB,
        reset: resetDB,
        DB_KEY: DB_KEY,
        DEFAULT_DB: DEFAULT_DB
    };

})(typeof window !== 'undefined' ? window : global);