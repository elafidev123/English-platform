// api.js - طبقة الـ API الشاملة
// Miss Eman Mamdouh Platform - API Layer
// =======================================

(function(global) {
    'use strict';

    let db = null;

    function getDB() {
        if (!db) db = PlatformDB.load();
        return db;
    }

    function saveAll() {
        return PlatformDB.save(db);
    }

    function generateId(arr) {
        if (!arr || arr.length === 0) return 1;
        return Math.max(...arr.map(item => typeof item.id === 'number' ? item.id : 0)) + 1;
    }

    function generateCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
        code += '-';
        for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
        return code;
    }

    // ===================== AUTH =====================
    function login(phone, password) {
        const d = getDB();
        const student = d.students.find(s => s.phone === phone && s.password === password);
        if (student) {
            student.lastLogin = new Date().toISOString();
            student.status = 'active';
            addActivity(student.id, 'login', 'تسجيل دخول');
            saveAll();
            return student;
        }
        return null;
    }

    function register(data) {
        const d = getDB();
        const exists = d.students.find(s => s.phone === data.phone);
        if (exists) return { success: false, message: 'رقم الموبايل مسجل بالفعل!' };

        const emailExists = d.students.find(s => s.email === data.email);
        if (emailExists) return { success: false, message: 'البريد الإلكتروني مسجل بالفعل!' };

        const newStudent = {
            id: generateId(d.students),
            name: data.name,
            phone: data.phone,
            email: data.email,
            password: data.password,
            parentPhone: data.parentPhone || '',
            grade: data.grade,
            type: data.type || 'أون لاين',
            governorate: data.governorate || '',
            city: data.city || '',
            courses: [1], // كورس التأسيس مجاني للجميع
            activeCodes: [],
            lastLogin: new Date().toISOString(),
            status: 'active',
            devices: [],
            watchHistory: [],
            examResults: [],
            createdAt: new Date().toISOString()
        };
        d.students.push(newStudent);

        // تحديث إحصائيات المحافظة
        if (data.governorate && d.governorateStats) {
            d.governorateStats[data.governorate] = (d.governorateStats[data.governorate] || 0) + 1;
        }

        addActivity(newStudent.id, 'register', 'تسجيل حساب جديد');
        saveAll();
        return { success: true, user: newStudent };
    }

    function updateUser(userData) {
        const d = getDB();
        const idx = d.students.findIndex(s => s.id === userData.id);
        if (idx !== -1) {
            d.students[idx] = { ...d.students[idx], ...userData };
            saveAll();
            return true;
        }
        return false;
    }

    // ===================== STUDENTS =====================
    function getAllStudents() {
        return getDB().students;
    }

    function getStudent(id) {
        return getDB().students.find(s => s.id === id);
    }

    function toggleStudentStatus(id) {
        const d = getDB();
        const s = d.students.find(st => st.id === id);
        if (s) {
            s.status = s.status === 'active' ? 'inactive' : 'active';
            saveAll();
            return s;
        }
        return null;
    }

    function activateCourseForStudent(studentId, courseId) {
        const d = getDB();
        const s = d.students.find(st => st.id === studentId);
        if (s && !s.courses.includes(courseId)) {
            s.courses.push(courseId);
            saveAll();
            return true;
        }
        return false;
    }

    function deleteStudentExamResult(studentId, resultId) {
        const d = getDB();
        d.examResults = d.examResults.filter(r => !(r.studentId === studentId && r.id === resultId));
        saveAll();
        return true;
    }

    // ===================== COURSES =====================
    function getAllCourses() {
        return getDB().courses;
    }

    function getCourse(id) {
        return getDB().courses.find(c => c.id === id);
    }

    function createCourse(data) {
        const d = getDB();
        const newCourse = {
            id: generateId(d.courses),
            title: data.title,
            category: data.category || 'stages',
            grade: data.grade || 'كل المراحل',
            price: data.price || 0,
            cardColor: data.cardColor || '#4facfe',
            imageUrl: data.imageUrl || '',
            description: data.description || '',
            startDate: data.startDate || '',
            endDate: data.endDate || '',
            status: data.status || 'visible',
            isOpen: data.isOpen !== undefined ? data.isOpen : true,
            subscribersCount: 0,
            createdAt: new Date().toISOString()
        };
        d.courses.push(newCourse);
        saveAll();
        return newCourse;
    }

    function updateCourse(id, data) {
        const d = getDB();
        const idx = d.courses.findIndex(c => c.id === id);
        if (idx !== -1) {
            d.courses[idx] = { ...d.courses[idx], ...data };
            saveAll();
            return d.courses[idx];
        }
        return null;
    }

    function deleteCourse(id) {
        const d = getDB();
        d.courses = d.courses.filter(c => c.id !== id);
        saveAll();
        return true;
    }

    // ===================== CONTENT =====================
    function getUnitsForCourse(courseId) {
        return getDB().units.filter(u => u.courseId === courseId);
    }

    function getLessonsForUnit(unitId) {
        return getDB().lessons.filter(l => l.unitId === unitId);
    }

    function createUnit(data) {
        const d = getDB();
        const newUnit = {
            id: generateId(d.units),
            courseId: data.courseId,
            title: data.title,
            order: data.order || 1,
            status: 'published'
        };
        d.units.push(newUnit);
        saveAll();
        return newUnit;
    }

    function createLesson(data) {
        const d = getDB();
        const newLesson = {
            id: generateId(d.lessons),
            unitId: data.unitId,
            courseId: data.courseId,
            title: data.title,
            type: data.type || 'video',
            youtubeUrl: data.youtubeUrl || '',
            driveUrl: data.driveUrl || '',
            duration: data.duration || '',
            description: data.description || '',
            order: data.order || 1,
            isLocked: data.isLocked !== undefined ? data.isLocked : true,
            isLastLesson: data.isLastLesson || false,
            status: 'published'
        };
        d.lessons.push(newLesson);
        saveAll();
        return newLesson;
    }

    // ===================== EXAMS =====================
    function getAllExams() {
        return getDB().exams;
    }

    function getExam(examId) {
        return getDB().exams.find(e => e.id === examId);
    }

    function createExam(data) {
        const d = getDB();
        const examId = 'exam_' + Date.now();
        const newExam = {
            id: examId,
            title: data.title,
            displayName: data.displayName || data.title,
            type: data.type || 'exam',
            courseId: data.courseId,
            unitId: data.unitId || null,
            afterLessonId: data.afterLessonId || null,
            duration: parseInt(data.duration) || 30,
            questionsCount: parseInt(data.questionsCount) || 10,
            totalMark: parseInt(data.totalMark) || 20,
            passScore: parseInt(data.passScore) || 60,
            attempts: parseInt(data.attempts) || 1,
            description: data.description || '',
            instructions: data.instructions || 'تأكد من المذاكرة جيداً قبل البدء.',
            // إحصائيات يدوية (يملأها الأدمن)
            statsMinScore: data.statsMinScore || '',
            statsAvgScore: data.statsAvgScore || '',
            statsMaxScore: data.statsMaxScore || '',
            status: 'published',
            createdAt: new Date().toISOString(),
            questions: data.questions || [],
            alternativeQuestions: data.alternativeQuestions || []
        };
        d.exams.push(newExam);
        saveAll();
        return newExam;
    }

    function updateExam(examId, data) {
        const d = getDB();
        const idx = d.exams.findIndex(e => e.id === examId);
        if (idx !== -1) {
            d.exams[idx] = { ...d.exams[idx], ...data };
            saveAll();
            return d.exams[idx];
        }
        return null;
    }

    function deleteExam(examId) {
        const d = getDB();
        d.exams = d.exams.filter(e => e.id !== examId);
        saveAll();
        return true;
    }

    function addQuestionToExam(examId, question, isAlternative) {
        const d = getDB();
        const exam = d.exams.find(e => e.id === examId);
        if (!exam) return null;

        const targetArr = isAlternative ? 'alternativeQuestions' : 'questions';
        const qId = exam[targetArr].length > 0
            ? Math.max(...exam[targetArr].map(q => q.id)) + 1 : 1;

        const newQ = {
            id: qId,
            text: question.text || '',
            img: question.img || null,
            opts: [
                { id: 'a', l: 'A', t: question.optA || '' },
                { id: 'b', l: 'B', t: question.optB || '' },
                { id: 'c', l: 'C', t: question.optC || '' },
                { id: 'd', l: 'D', t: question.optD || '' }
            ],
            ans: (question.correct || 'a').toLowerCase()
        };
        exam[targetArr].push(newQ);
        exam.questionsCount = exam.questions.length;
        saveAll();
        return newQ;
    }

    function getExamStats(examId) {
        const d = getDB();
        const exam = d.exams.find(e => e.id === examId);

        // أولوية للإحصائيات اليدوية
        if (exam && (exam.statsMinScore || exam.statsAvgScore || exam.statsMaxScore)) {
            return {
                min: exam.statsMinScore || null,
                avg: exam.statsAvgScore || null,
                max: exam.statsMaxScore || null
            };
        }

        // حساب تلقائي من النتائج
        const results = d.examResults.filter(r => r.examId === examId);
        if (results.length === 0) return { min: null, avg: null, max: null };

        const scores = results.map(r => r.score);
        return {
            min: Math.min(...scores),
            avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
            max: Math.max(...scores)
        };
    }

    function getStudentExamAttempt(examId, studentId) {
        const d = getDB();
        return d.examAttempts.find(a => a.examId === examId && a.studentId === studentId);
    }

    function saveExamResult(data) {
        const d = getDB();
        const result = {
            id: generateId(d.examResults),
            examId: data.examId,
            studentId: data.studentId,
            score: data.score,
            correct: data.correct,
            wrong: data.wrong,
            skipped: data.skipped,
            attempt: data.attempt || 1,
            passed: data.passed,
            date: new Date().toISOString()
        };
        d.examResults.push(result);

        // تسجيل المحاولة (مهم للتسميع)
        const existingAttempt = d.examAttempts.find(
            a => a.examId === data.examId && a.studentId === data.studentId
        );
        if (!existingAttempt) {
            d.examAttempts.push({
                examId: data.examId,
                studentId: data.studentId,
                used: true,
                attemptNumber: data.attempt || 1,
                date: new Date().toISOString()
            });
        } else {
            existingAttempt.used = true;
            existingAttempt.attemptNumber = data.attempt || 1;
        }

        addActivity(data.studentId, 'exam_submit',
            `تسليم ${data.examId} - ${data.score}%`);
        saveAll();
        return result;
    }

    function getExamResultsForStudent(studentId) {
        return getDB().examResults.filter(r => r.studentId === studentId);
    }

    function getAllExamResults() {
        return getDB().examResults;
    }

    // ===================== CODES =====================
    function getAllCodes() {
        return getDB().subscriptionCodes;
    }

    function generateCodes(courseId, count, startDate, expiresAt) {
        const d = getDB();
        const newCodes = [];
        for (let i = 0; i < count; i++) {
            let code;
            do {
                code = generateCode();
            } while (d.subscriptionCodes.some(c => c.code === code));

            const newCode = {
                id: generateId(d.subscriptionCodes),
                code: code,
                courseId: courseId,
                isUsed: false,
                usedByStudentId: null,
                usedAt: null,
                createdAt: new Date().toISOString(),
                startDate: startDate || new Date().toISOString().split('T')[0],
                expiresAt: expiresAt || '2026-12-31'
            };
            d.subscriptionCodes.push(newCode);
            newCodes.push(newCode);
        }
        saveAll();
        return newCodes;
    }

    function activateCode(codeStr, studentId) {
        const d = getDB();
        const code = d.subscriptionCodes.find(c => c.code === codeStr);

        if (!code) return { success: false, message: 'الكود غير موجود!' };
        if (code.isUsed) return { success: false, message: 'الكود مستخدم بالفعل!' };

        const now = new Date();
        if (code.expiresAt && new Date(code.expiresAt) < now) {
            return { success: false, message: 'الكود منتهي الصلاحية!' };
        }

        // تفعيل الكود
        code.isUsed = true;
        code.usedByStudentId = studentId;
        code.usedAt = now.toISOString();

        // تفعيل الكورس للطالب
        const student = d.students.find(s => s.id === studentId);
        if (student && !student.courses.includes(code.courseId)) {
            student.courses.push(code.courseId);
            student.activeCodes.push(codeStr);
        }

        // تحديث عدد المشتركين في الكورس
        const course = d.courses.find(c => c.id === code.courseId);
        if (course) course.subscribersCount = (course.subscribersCount || 0) + 1;

        addActivity(studentId, 'code_activate', `تفعيل كود: ${codeStr}`);
        saveAll();

        const courseName = course ? course.title : 'كورس';
        return { success: true, message: `تم تفعيل ${courseName} بنجاح!` };
    }

    function deleteCode(codeId) {
        const d = getDB();
        d.subscriptionCodes = d.subscriptionCodes.filter(c => c.id !== codeId);
        saveAll();
        return true;
    }

    // ===================== NOTIFICATIONS =====================
    function getAllNotifications() {
        return getDB().notifications;
    }

    function getNotificationsForStudent(studentId, grade) {
        const d = getDB();
        return d.notifications.filter(n =>
            n.targetGrade === 'all' || n.targetGrade === grade
        );
    }

    function createNotification(data) {
        const d = getDB();
        const notif = {
            id: generateId(d.notifications),
            title: data.title,
            body: data.body,
            type: data.type || 'info',
            targetGrade: data.targetGrade || 'all',
            isRead: {},
            createdAt: new Date().toISOString()
        };
        d.notifications.push(notif);
        saveAll();
        return notif;
    }

    function markNotificationRead(notifId, studentId) {
        const d = getDB();
        const notif = d.notifications.find(n => n.id === notifId);
        if (notif) {
            notif.isRead[studentId] = true;
            saveAll();
        }
    }

    function getUnreadCount(studentId, grade) {
        const notifs = getNotificationsForStudent(studentId, grade);
        return notifs.filter(n => !n.isRead[studentId]).length;
    }

    // ===================== ACTIVITY LOG =====================
    function addActivity(studentId, action, detail) {
        const d = getDB();
        d.activityLog.unshift({
            id: generateId(d.activityLog),
            studentId: studentId,
            action: action,
            detail: detail,
            device: detectDevice(),
            ip: generateFakeIP(),
            date: new Date().toISOString()
        });
        // حفظ آخر 500 نشاط فقط
        if (d.activityLog.length > 500) d.activityLog = d.activityLog.slice(0, 500);
        saveAll();
    }

    function getActivityLog() {
        return getDB().activityLog;
    }

    function detectDevice() {
        const ua = navigator.userAgent || '';
        if (/mobile/i.test(ua)) return '📱 Mobile';
        if (/tablet/i.test(ua)) return '📱 Tablet';
        return '💻 Desktop';
    }

    function generateFakeIP() {
        return `${Math.floor(Math.random() * 200 + 10)}.${Math.floor(Math.random() * 200 + 10)}.xx.xx`;
    }

    // ===================== SETTINGS =====================
    function getSettings() {
        return getDB().settings;
    }

    function updateSettings(data) {
        const d = getDB();
        d.settings = { ...d.settings, ...data };
        saveAll();
        return d.settings;
    }

    // ===================== STATISTICS =====================
    function getDashboardStats() {
        const d = getDB();
        const now = new Date();
        const thirtyDaysAgo = new Date(now - 30 * 86400000);

        const totalStudents = d.students.length;
        const activeStudents = d.students.filter(s =>
            s.status === 'active' && new Date(s.lastLogin) > thirtyDaysAgo
        ).length;
        const totalSubs = d.students.reduce((a, s) => a + s.courses.length, 0);
        const totalRevenue = d.courses.reduce((a, c) => a + (c.price * c.subscribersCount), 0);

        const allResults = d.examResults;
        const passedResults = allResults.filter(r => r.passed);
        const successRate = allResults.length > 0
            ? Math.round(passedResults.length / allResults.length * 100) : 0;

        return {
            totalStudents,
            activeStudents,
            totalSubs,
            totalRevenue,
            successRate: successRate + '%',
            todayVisits: Math.floor(Math.random() * 3000 + 500)
        };
    }

    function getMonthlySubscriptions() {
        return getDB().monthlySubscriptions;
    }

    function getGovernorateStats() {
        return getDB().governorateStats;
    }

    function getStudentRankings() {
        const d = getDB();
        return d.students.map(s => {
            const results = d.examResults.filter(r => r.studentId === s.id);
            const avg = results.length > 0
                ? Math.round(results.reduce((a, r) => a + r.score, 0) / results.length) : 0;
            return { ...s, avgScore: avg, examsCount: results.length };
        }).sort((a, b) => b.avgScore - a.avgScore);
    }

    // ===================== EXPORT =====================
    function exportStudentsCSV() {
        const d = getDB();
        let csv = '\uFEFF' + 'الاسم,الموبايل,البريد,المرحلة,النوع,المحافظة,المدينة,الكورسات,الحالة\n';
        d.students.forEach(s => {
            const courseNames = s.courses.map(cId => {
                const c = d.courses.find(co => co.id === cId);
                return c ? c.title : cId;
            }).join(' | ');
            csv += `${s.name},${s.phone},${s.email},${s.grade},${s.type},${s.governorate},${s.city},"${courseNames}",${s.status}\n`;
        });
        return csv;
    }

    function exportAllData() {
        return JSON.stringify(getDB(), null, 2);
    }

    // ========== التصدير العام ==========
    global.API = {
        // Auth
        login, register, updateUser,
        // Students
        getAllStudents, getStudent, toggleStudentStatus,
        activateCourseForStudent, deleteStudentExamResult,
        // Courses
        getAllCourses, getCourse, createCourse, updateCourse, deleteCourse,
        // Content
        getUnitsForCourse, getLessonsForUnit, createUnit, createLesson,
        // Exams
        getAllExams, getExam, createExam, updateExam, deleteExam,
        addQuestionToExam, getExamStats, getStudentExamAttempt,
        saveExamResult, getExamResultsForStudent, getAllExamResults,
        // Codes
        getAllCodes, generateCodes, activateCode, deleteCode,
        // Notifications
        getAllNotifications, getNotificationsForStudent,
        createNotification, markNotificationRead, getUnreadCount,
        // Activity
        addActivity, getActivityLog,
        // Settings
        getSettings, updateSettings,
        // Statistics
        getDashboardStats, getMonthlySubscriptions,
        getGovernorateStats, getStudentRankings,
        // Export
        exportStudentsCSV, exportAllData
    };

})(typeof window !== 'undefined' ? window : global);











