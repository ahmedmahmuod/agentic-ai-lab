# CopilotKit Angular + Node demo

واجهة المحادثة تستخدم CopilotKit Popup مباشرة، من دون واجهة مخصصة أو طبقة SSE يدوية في Angular. وكيل Node يحاكي إجابة AI ويرسل أحداث AG-UI، ولا يحتاج إلى API key.

## التشغيل

Terminal أولى:

```powershell
cd server
npm run dev
```

Terminal ثانية:

```powershell
cd client
npm start
```

افتح `http://localhost:4200` واضغط زر CopilotKit العائم لإرسال سؤال. السيرفر على `http://localhost:3001`.

## الربط

- `client/src/app/app.config.ts` يضبط `provideCopilotKit` و`HttpAgent` على `/api/agent`.
- `client/src/app/app.html` يعرض `<copilot-popup />`، وهو Popup الجاهز من CopilotKit.
- `client/src/styles.scss` يستورد تنسيقات CopilotKit الرسمية.
- `server/index.ts` يستقبل AG-UI request ويرسل أحداث `RUN_STARTED` و`TEXT_MESSAGE_*` و`RUN_FINISHED` عبر SSE.

الوكيل محاكاة بسيطة. لا يتصل بنموذج حقيقي ولا ينفذ tools أو RAG. عند ربط AI حقيقي، استبدل منطق نص المحاكاة داخل `/api/agent` مع إبقاء تدفق أحداث AG-UI.

## تحقق من السيرفر

```powershell
curl.exe http://localhost:3001/health
```

## بناء Angular

```powershell
cd client
npm run build
```

اعتماد CopilotKit يزيد حجم الحزمة الأولية. راجع خرج البناء عند تقييم التطبيق للإنتاج.
