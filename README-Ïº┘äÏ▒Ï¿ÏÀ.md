# ربط سجل القيود (بنات) بـ Firebase — بدون تسجيل دخول

1. Firebase Console ← مشروع `nahj-girls` ← **Build ← Firestore Database ← Create database** (Production mode).
2. تبويب **Rules** ← الصق محتوى `firestore.rules` ← **Publish**.
3. ارفع محتوى المجلد إلى الاستضافة (Firebase Hosting أو GitHub Pages).
4. افتح التطبيق: عند أول مزامنة تُرفع 286 طالبة تلقائياً إلى مجموعة `girls2_students`.

لا حاجة لـ Authentication. لتفعيل كلمة مرور لاحقاً: `REQUIRE_LOGIN = true` في index.html، وأنشئ مستخدماً `admin@nahj-girls.com`، وعدّل القواعد إلى `request.auth != null`.
