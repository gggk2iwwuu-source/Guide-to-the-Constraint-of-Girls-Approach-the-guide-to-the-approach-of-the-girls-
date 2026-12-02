# ربط سجل القيود (بنات) بقاعدة بيانات Firebase جديدة

1. افتح https://console.firebase.google.com ← **Add project** ← اسم مثل `nahj-girls` (لا تستخدم مشروع سجل البنين).
2. **Build ← Firestore Database ← Create database** (اختر Production mode وأقرب منطقة).
3. **Build ← Authentication ← Get started ← Email/Password ← Enable**، ثم من تبويب **Users** اضغط **Add user** وأنشئ بريداً وكلمة مرور للإدارة.
4. في **Firestore ← Rules** الصق محتوى ملف `firestore.rules` ثم **Publish**.
5. **Project settings (⚙) ← Your apps ← Web (</>)** سجّل تطبيقاً، وانسخ قيم `firebaseConfig`.
6. افتح `index.html` وابحث عن `PASTE_` واستبدل القيم الستة بما نسخته.
7. ارفع المجلد كاملاً إلى الاستضافة (Firebase Hosting أو GitHub Pages أو غيرها) على رابط مستقل عن سجل البنين.
8. افتح التطبيق ← **تسجيل الدخول** ← أدخل بريد الإدارة. عند أول مزامنة تُرفع 286 طالبة تلقائياً إلى مجموعة `girls_students`.

ملاحظات:
- إن أردت بلا تسجيل دخول: غيّر `REQUIRE_LOGIN` إلى `false` وعدّل القواعد إلى `allow read, write: if true;` (غير مفضّل لأنها بيانات طالبات).
- أي تعديل لاحق على الملفات: غيّر رقم `sijil-girls-v1` في `sw.js` لتصل النسخة الجديدة للأجهزة.
