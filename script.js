const translations = {
 en: { navHome:"Home",navAbout:"About",navAlgorithms:"Algorithms",navCta:"Enter the lab",languageLabel:"Language",heroKicker:"SMARTER SECURITY STARTS HERE",heroTitle:"Explore the world of <span>cryptography<span class=\"title-period\">.</span></span>",heroDescription:"Discover how secret messages, digital keys and secure fingerprints work. Learn cybersecurity through hands-on experiments.",heroButton:"Explore the lab",heroAboutLink:"Discover Cyber Shield",heroProof:"12 interactive cryptography tools",heroPrivate:"100% in your browser",aboutEyebrow:"ABOUT CYBER SHIELD",aboutTitle:"Understand the code behind your <em>digital world.</em>",aboutDescription:"Cyber Shield turns cryptography into something you can see and try. Explore how classic ciphers transform a message, how modern keys protect it, and how a hash can verify it.",aboutPoint1:"Learn by doing",aboutPoint1Text:"Try each algorithm with your own sample text.",aboutPoint2:"See the difference",aboutPoint2Text:"Compare encryption, decryption and one-way hashing.",aboutPoint3:"Made for curious minds",aboutPoint3Text:"Clear explanations make the ideas easier to follow.",teamKicker:"THE TEAM BEHIND THE SHIELD",teamName:"Cyber Shield Team",teamDescription:"We are a student team building a friendly website that explains ciphers, encryption and digital safety through simple, interactive examples. Our goal is to make learning cryptography clear, useful and fun for everyone.",aboutButton:"View all algorithms",labEyebrow:"THE CYBER SHIELD TOOLKIT",labTitle:"Explore the algorithms",labDescription:"Choose a module to start experimenting. Each tool has a short explanation and its own controls.",allReady:"ALL MODULES READY",footerTagline:"LEARN · EXPERIMENT · DISCOVER",introKicker:"SECURE NETWORK // INITIALIZING",introCaption:"ENTERING THE CRYPTOGRAPHY LAB",skipIntro:"Skip intro",heroStatus:"SYSTEM STATUS: READY",heroMotto:"LEARN · EXPERIMENT · DISCOVER",heroScroll:"SCROLL TO EXPLORE",cardButton:"Open module",toolBadge:"INTERACTIVE TOOL",back:"← All ciphers",inputLabel:"Message or ciphertext",inputPlaceholder:"Type or paste your message here",outputLabel:"Result",outputPlaceholder:"Your result will appear here",decryptHelp:"For decryption, paste the ciphertext into the message box and choose Decrypt.",copy:"Copy result",copyEmpty:"There is no result to copy yet.",copySuccess:"Result copied.",copyFail:"Could not copy. Select the result and copy it manually.",encrypt:"Encrypt",decrypt:"Decrypt",createHash:"Create hash",working:"Working…",encryptDone:"Encryption complete.",decryptDone:"Decryption complete.",hashDone:"Hash created. Hashing is one-way; there is no decryption step.",otpGenerated:"Random key created. Keep it secret and never reuse it.",otpNeedMessage:"Enter a message with at least one English letter, then generate its matching key.",rsaGenerating:"Generating a 2048-bit key pair in this browser…",rsaReady:"Key pair ready. It will be cleared when you leave or refresh this page.",rsaMissing:"No key pair yet. Generate keys before encrypting or decrypting.",caesarTitle:"Caesar Cipher",caesarDesc:"A classical cipher that moves every English letter by the same number of places. Punctuation and case are preserved.",caesarNote:"Use the same shift number to decrypt. This historical cipher is easy to break and is only for learning.",playfairTitle:"Playfair Cipher",playfairDesc:"Encrypt letter pairs using a 5×5 keyword square. I and J share one square.",playfairNote:"Spaces and punctuation are removed and J becomes I. X (or Q) is added to split repeated letters and pad an odd message; filler letters may remain after decryption.",vigTitle:"Vigenère Cipher",vigDesc:"A repeating keyword shifts each letter by a different amount. Spaces and punctuation are preserved.",vigNote:"This historical learning example is not safe for protecting real information.",otpTitle:"One-Time Pad / Vernam",otpDesc:"Combine each English letter with a matching key letter. Other characters stay in place.",otpNote:"For perfect secrecy, the key must be truly random, message-length, secret and never reused. This A–Z version is a classroom demonstration.",hillTitle:"Hill Cipher",hillDesc:"Pairs of letters become numbers from 0 to 25, then a 2×2 key matrix transforms each pair modulo 26.",hillNote:"The matrix must have an inverse modulo 26. English letters only; an X is added to an odd-length message and remains after decryption.",rsaTitle:"RSA Public-Key Encryption",rsaDesc:"RSA encrypts with a public key and decrypts with a matching private key. This page makes a temporary 2048-bit pair in your browser.",rsaNote:"Keys stay in page memory and disappear on refresh or close. This demo handles short messages only; do not use it for private information.",aesTitle:"AES-GCM Encryption",aesDesc:"AES is a modern symmetric cipher. This demo derives a key from your password, then encrypts with AES-GCM.",aesNote:"Use the same password to decrypt. The output includes a random salt and nonce. Everything runs in your browser; use HTTPS or localhost if Web Crypto is unavailable.",railTitle:"Rail Fence Cipher",railDesc:"Characters travel down and up across chosen rails, then are read row by row.",railNote:"Spaces and punctuation are included. This classical cipher is useful for learning, not real security.",jeffTitle:"Jefferson Disk Cylinder",jeffDesc:"Try a simplified one-wheel model inspired by the historic Jefferson disk cylinder.",jeffNote:"The historical device used many differently ordered disks. This one-wheel model is for learning; keep the wheel and rotation the same.",sha2Title:"SHA-2 Family",sha2Desc:"SHA-2 turns input into a fixed-length digest. Compare SHA-256, SHA-384 and SHA-512.",sha2Note:"Hashing is one-way: there is no decryption button. A plain hash is not a safe way to store passwords.",sha256Title:"SHA-256",sha256Desc:"SHA-256 creates a 256-bit (64 hexadecimal character) digest.",sha256Note:"Hashing is one-way, so SHA-256 cannot be decrypted.",sha512Title:"SHA-512",sha512Desc:"SHA-512 creates a 512-bit (128 hexadecimal character) digest.",sha512Note:"Hashing is one-way, so SHA-512 cannot be decrypted.",caesarShift:"Shift number",caesarShiftHelp:"Choose a whole number from 0 to 25.",playfairKey:"Keyword",playfairKeyHelp:"English letters A–Z only. Example: MONARCHY.",keyword:"Keyword",keywordHelp:"Enter one or more English letters, for example LEMON.",otpKey:"One-time key",otpKeyPlaceholder:"Generate a random key or enter A–Z letters",otpKeyHelp:"The key needs one letter for every English letter in the message.",generateKey:"Generate random key",hillKey:"Matrix key",hillKeyHelp:"Enter a,b,c,d for [a b; c d]. Example: 3,3,2,5.",generateRsa:"Generate RSA keys",hashFunction:"Hash function",selectedSha256:"Selected algorithm: SHA-256",selectedSha512:"Selected algorithm: SHA-512",password:"Password",passwordPlaceholder:"Enter a password",passwordHelp:"You need the same password to decrypt.",railCount:"Number of rails",railHelp:"Choose a whole number from 2 to 100.",wheelAlphabet:"Wheel alphabet",wheelHelp:"Use every English letter A–Z exactly once.",wheelRotation:"Wheel rotation",wheelRotationHelp:"Choose a whole number from 1 to 25." },
 ar: { navHome:"الرئيسية",navAbout:"من نحن",navAlgorithms:"الخوارزميات",navCta:"ابدأ التجربة",languageLabel:"اللغة",heroKicker:"الأمان الرقمي يبدأ من هنا",heroTitle:"اكتشف عالم <span>التشفير<span class=\"title-period\">.</span></span>",heroDescription:"اكتشف كيف تعمل الرسائل السرية والمفاتيح الرقمية والبصمات الآمنة. تعلّم أساسيات الأمن السيبراني من خلال تجارب تفاعلية.",heroButton:"اكتشف المختبر",heroAboutLink:"اعرف عن Cyber Shield",heroProof:"١٢ أداة تفاعلية للتشفير",heroPrivate:"كل شيء يعمل في متصفحك",aboutEyebrow:"عن Cyber Shield",aboutTitle:"افهم الشيفرات وراء <em>عالمك الرقمي.</em>",aboutDescription:"يحوّل Cyber Shield التشفير إلى تجربة يمكنك مشاهدتها وتجربتها. تعرّف على الشفرات الكلاسيكية والمفاتيح الحديثة وكيف تساعد البصمة الرقمية على التحقق من البيانات.",aboutPoint1:"تعلّم بالتجربة",aboutPoint1Text:"جرّب كل خوارزمية باستخدام نص من اختيارك.",aboutPoint2:"اكتشف الفرق",aboutPoint2Text:"قارن بين التشفير وفك التشفير والتجزئة أحادية الاتجاه.",aboutPoint3:"مصمم للعقول الفضولية",aboutPoint3Text:"شروحات واضحة تجعل الأفكار أسهل.",teamKicker:"الفريق وراء الدرع",teamName:"فريق Cyber Shield",teamDescription:"نحن فريق طلابي نصمم موقعًا سهل الاستخدام لشرح الشفرات والتشفير والأمان الرقمي بأمثلة بسيطة وتفاعلية. هدفنا أن نجعل تعلّم التشفير واضحًا ومفيدًا وممتعًا للجميع.",aboutButton:"شاهد كل الخوارزميات",labEyebrow:"أدوات Cyber Shield",labTitle:"استكشف الخوارزميات",labDescription:"اختر أداة لبدء التجربة. لكل أداة شرح مختصر وخيارات خاصة بها.",allReady:"كل الأدوات جاهزة",footerTagline:"تعلّم · جرّب · اكتشف",introKicker:"شبكة آمنة // جارٍ التشغيل",introCaption:"مرحبًا بك في مختبر التشفير",skipIntro:"تخطي المقدمة",heroStatus:"حالة النظام: جاهز",heroMotto:"تعلّم · جرّب · اكتشف",heroScroll:"تابع لاستكشاف الموقع",cardButton:"افتح الأداة",toolBadge:"أداة تفاعلية",back:"← كل الشفرات",inputLabel:"الرسالة أو النص المشفّر",inputPlaceholder:"اكتب رسالتك أو الصقها هنا",outputLabel:"النتيجة",outputPlaceholder:"ستظهر النتيجة هنا",decryptHelp:"لفك التشفير، الصق النص المشفّر في خانة الرسالة ثم اختر فك التشفير.",copy:"انسخ النتيجة",copyEmpty:"لا توجد نتيجة لنسخها بعد.",copySuccess:"تم نسخ النتيجة.",copyFail:"تعذر النسخ. حدّد النتيجة وانسخها يدويًا.",encrypt:"تشفير",decrypt:"فك التشفير",createHash:"إنشاء بصمة",working:"جارٍ التنفيذ…",encryptDone:"اكتمل التشفير.",decryptDone:"اكتمل فك التشفير.",hashDone:"تم إنشاء البصمة. التجزئة أحادية الاتجاه ولا يمكن فكها.",otpGenerated:"تم إنشاء مفتاح عشوائي. احتفظي به سرًا ولا تستخدميه مرة أخرى.",otpNeedMessage:"اكتبي رسالة تحتوي على حرف إنجليزي واحد على الأقل قبل إنشاء المفتاح.",rsaGenerating:"جارٍ إنشاء مفاتيح RSA في هذا المتصفح…",rsaReady:"المفتاحان جاهزان. سيُحذفان عند مغادرة الصفحة أو تحديثها.",rsaMissing:"لا توجد مفاتيح بعد. أنشئي المفاتيح قبل التشفير أو فكّه.",caesarTitle:"شفرة قيصر Caesar",caesarDesc:"شفرة كلاسيكية تحرّك كل حرف إنجليزي بالعدد نفسه من المواقع. تحافظ على علامات الترقيم وحالة الأحرف.",caesarNote:"استخدمي رقم الإزاحة نفسه لفك التشفير. هذه الشفرة التاريخية يسهل كسرها وهي للتعلّم فقط.",playfairTitle:"شفرة Playfair",playfairDesc:"تشفّر أزواج الحروف باستخدام مربع ٥×٥ يُنشأ من كلمة مفتاحية. يشترك I وJ في خانة واحدة.",playfairNote:"تُحذف المسافات والرموز ويُستبدل J بحرف I. تضيف الشفرة X أو Q للفصل بين الحروف المتكررة وإكمال العدد الزوجي؛ وقد تبقى هذه الحروف بعد فك التشفير.",vigTitle:"شفرة Vigenère",vigDesc:"كلمة متكررة تحرّك كل حرف بمقدار مختلف. تبقى المسافات وعلامات الترقيم كما هي.",vigNote:"هذا مثال تاريخي للتعلّم، وليس آمنًا لحماية المعلومات الحقيقية.",otpTitle:"المفتاح لمرة واحدة / Vernam",otpDesc:"ادمجي كل حرف إنجليزي مع حرف مقابل من المفتاح. تبقى الرموز الأخرى كما هي.",otpNote:"للأمان الكامل يجب أن يكون المفتاح عشوائيًا فعلًا وبطول الرسالة وسريًا ولا يُعاد استخدامه. هذه نسخة تعليمية بأحرف A–Z.",hillTitle:"شفرة Hill",hillDesc:"تتحول أزواج الحروف إلى أرقام من ٠ إلى ٢٥، ثم تحوّلها مصفوفة ٢×٢ بحساب باقي القسمة على ٢٦.",hillNote:"يجب أن يكون للمصفوفة معكوس بترديد ٢٦. تستخدم الأداة الحروف الإنجليزية فقط وتضيف X إذا كان طول الرسالة فرديًا؛ ويبقى بعد فك التشفير.",rsaTitle:"تشفير RSA بالمفتاح العام",rsaDesc:"يستخدم RSA مفتاحًا عامًا للتشفير ومفتاحًا خاصًا مطابقًا لفكّه. تنشئ الصفحة زوج مفاتيح مؤقتًا داخل المتصفح.",rsaNote:"تبقى المفاتيح في ذاكرة الصفحة وتختفي عند تحديثها أو إغلاقها. هذه تجربة للرسائل القصيرة فقط؛ لا تستخدميها للمعلومات الخاصة.",aesTitle:"تشفير AES-GCM",aesDesc:"AES شفرة حديثة بمفتاح مشترك. تنشئ هذه التجربة مفتاحًا من كلمة المرور ثم تشفّر الرسالة باستخدام AES-GCM.",aesNote:"استخدمي كلمة المرور نفسها لفك التشفير. تتضمن النتيجة بيانات عشوائية لازمة لفكّها لاحقًا. كل شيء يعمل في المتصفح؛ قد تتطلب Web Crypto اتصال HTTPS أو localhost.",railTitle:"شفرة السياج Rail Fence",railDesc:"تتحرك الأحرف صعودًا وهبوطًا على مسارات محددة ثم تُقرأ صفًا بعد صف.",railNote:"تُعامل المسافات والرموز كأحرف. هذه الشفرة الكلاسيكية للتعلّم وليست لحماية الرسائل الحقيقية.",jeffTitle:"أسطوانة أقراص Jefferson",jeffDesc:"جرّبي نموذجًا مبسطًا بعجلة واحدة مستوحى من أسطوانة Jefferson التاريخية.",jeffNote:"كان الجهاز التاريخي يستخدم أقراصًا كثيرة بترتيبات مختلفة. هذا النموذج للتعلّم؛ استخدمي العجلة والإزاحة نفسيهما دائمًا.",sha2Title:"عائلة SHA-2",sha2Desc:"تحوّل SHA-2 أي نص إلى بصمة بطول ثابت. قارني SHA-256 وSHA-384 وSHA-512.",sha2Note:"التجزئة أحادية الاتجاه ولا يوجد زر لفكها. التجزئة العادية ليست آمنة لتخزين كلمات المرور.",sha256Title:"SHA-256",sha256Desc:"تنشئ SHA-256 بصمة بطول ٢٥٦ بت (٦٤ خانة بالنظام الست عشري).",sha256Note:"التجزئة أحادية الاتجاه، لذلك لا يمكن فك SHA-256.",sha512Title:"SHA-512",sha512Desc:"تنشئ SHA-512 بصمة بطول ٥١٢ بت (١٢٨ خانة بالنظام الست عشري).",sha512Note:"التجزئة أحادية الاتجاه، لذلك لا يمكن فك SHA-512.",caesarShift:"رقم الإزاحة",caesarShiftHelp:"اختاري عددًا صحيحًا من ٠ إلى ٢٥.",playfairKey:"الكلمة المفتاحية",playfairKeyHelp:"حروف إنجليزية A–Z فقط. مثال: MONARCHY.",keyword:"الكلمة المفتاحية",keywordHelp:"اكتبي حروفًا إنجليزية، مثل LEMON.",otpKey:"مفتاح لمرة واحدة",otpKeyPlaceholder:"أنشئي مفتاحًا عشوائيًا أو أدخلي حروف A–Z",otpKeyHelp:"يحتاج المفتاح حرفًا مقابل كل حرف إنجليزي في الرسالة.",generateKey:"إنشاء مفتاح عشوائي",hillKey:"مفتاح المصفوفة",hillKeyHelp:"أدخلي a,b,c,d للمصفوفة [a b; c d]. مثال: 3,3,2,5.",generateRsa:"إنشاء مفاتيح RSA",hashFunction:"دالة البصمة",selectedSha256:"الخوارزمية المختارة: SHA-256",selectedSha512:"الخوارزمية المختارة: SHA-512",password:"كلمة المرور",passwordPlaceholder:"أدخلي كلمة المرور",passwordHelp:"استخدمي كلمة المرور نفسها لفك التشفير.",railCount:"عدد المسارات",railHelp:"اختاري عددًا صحيحًا من ٢ إلى ١٠٠.",wheelAlphabet:"أبجدية العجلة",wheelHelp:"استخدمي كل حرف إنجليزي A–Z مرة واحدة.",wheelRotation:"دوران العجلة",wheelRotationHelp:"اختاري عددًا صحيحًا من ١ إلى ٢٥." }
};

const cardText = {
 en:[["CLASSICAL","Caesar Cipher","A fixed shift moves every letter by the same number of places."],["CLASSICAL","Playfair Cipher","Encrypt letter pairs using a 5×5 keyword square."],["CLASSICAL","Vigenère Cipher","A repeating keyword shifts each letter by a different amount."],["SYMMETRIC","One-Time Pad","Combine each letter with a matching random, single-use key."],["MATRIX","Hill Cipher","Transform pairs of letters with a 2×2 mathematical key."],["PUBLIC KEY","RSA","Explore public-key encryption with a generated key pair."],["AES-GCM","AES Encryption","Encrypt with a password-derived key and built-in integrity check."],["TRANSPOSITION","Rail Fence","Rearrange characters along a zigzag of rails."],["HISTORICAL","Jefferson Disk","Try a one-wheel simulation of the historic cipher cylinder."],["HASH FAMILY","SHA-2 Family","Compare SHA-256, SHA-384 and SHA-512 digest outputs."],["256-BIT HASH","SHA-256","Create a 256-bit fingerprint for any text you enter."],["512-BIT HASH","SHA-512","See the longer 512-bit digest from the SHA-2 family."]],
 ar:[["كلاسيكية","شفرة قيصر Caesar","إزاحة ثابتة تحرّك كل حرف العدد نفسه من المواقع."],["كلاسيكية","شفرة Playfair","تشفّر أزواج الحروف باستخدام مربع ٥×٥ وكلمة مفتاحية."],["كلاسيكية","شفرة Vigenère","كلمة متكررة تحرّك كل حرف بمقدار مختلف."],["مفتاح مشترك","المفتاح لمرة واحدة","ادمجي كل حرف مع حرف مقابل من مفتاح عشوائي."],["مصفوفة","شفرة Hill","تحوّل أزواج الحروف باستخدام مفتاح رياضي ٢×٢."],["مفتاح عام","RSA","تعرّفي على التشفير بالمفتاح العام وزوج المفاتيح."],["AES-GCM","تشفير AES","تشفير بكلمة مرور مع التحقق من سلامة البيانات."],["تبديل","شفرة Rail Fence","تعيد ترتيب الأحرف على مسارات متعرجة."],["تاريخية","قرص Jefferson","نموذج بعجلة واحدة من أسطوانة التشفير التاريخية."],["عائلة البصمات","عائلة SHA-2","قارني نتائج SHA-256 وSHA-384 وSHA-512."],["بصمة ٢٥٦ بت","SHA-256","أنشئي بصمة رقمية بطول ٢٥٦ بت لأي نص."],["بصمة ٥١٢ بت","SHA-512","شاهدي البصمة الأطول من عائلة SHA-2."]]
};
const toolDetails = {caesar:["caesarTitle","caesarDesc","caesarNote"],playfair:["playfairTitle","playfairDesc","playfairNote"],vigenere:["vigTitle","vigDesc","vigNote"],otp:["otpTitle","otpDesc","otpNote"],hill:["hillTitle","hillDesc","hillNote"],rsa:["rsaTitle","rsaDesc","rsaNote"],aes:["aesTitle","aesDesc","aesNote"],railfence:["railTitle","railDesc","railNote"],jefferson:["jeffTitle","jeffDesc","jeffNote"],sha2:["sha2Title","sha2Desc","sha2Note"],sha256:["sha256Title","sha256Desc","sha256Note"],sha512:["sha512Title","sha512Desc","sha512Note"]};
let activeCipher = null, rsaKeyPair = null, language = "en";
function tr(key) { return translations[language][key] || translations.en[key] || key; }

function applyLanguage(nextLanguage) {
 language = nextLanguage === "ar" ? "ar" : "en";
 document.documentElement.lang = language;
 document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
 try { localStorage.setItem("cyberShieldLanguage", language); } catch (error) {}
 document.querySelectorAll("[data-i18n]").forEach(function(el){ const k=el.dataset.i18n; if(translations[language][k]) el.textContent=tr(k); });
 document.querySelectorAll("[data-i18n-html]").forEach(function(el){ const k=el.dataset.i18nHtml; if(translations[language][k]) el.innerHTML=tr(k); });
 document.querySelectorAll(".cipher-card").forEach(function(card,i){ const a=cardText[language][i]; if(!a)return; card.querySelector(".card-tag").textContent=a[0]; card.querySelector("h3").textContent=a[1]; card.querySelector("p").textContent=a[2]; card.querySelector("button").innerHTML=tr("cardButton")+" <span>↗</span>"; });
 const foot=document.querySelector(".hero-footer");
 if(foot){ foot.children[0].lastChild.textContent=" "+tr("heroStatus"); foot.children[1].textContent=tr("heroMotto"); foot.children[2].innerHTML=tr("heroScroll")+" <b>↓</b>"; }
 document.getElementById("languageSelect").value=language;
 document.getElementById("languageSelect").setAttribute("aria-label",tr("languageLabel"));
 const introKicker=document.querySelector(".intro-kicker"),introCaption=document.querySelector(".intro-caption"),skip=document.getElementById("skipIntro");
 if(introKicker)introKicker.textContent=tr("introKicker");
 if(introCaption)introCaption.textContent=tr("introCaption");
 if(skip)skip.innerHTML=tr("skipIntro")+' <span aria-hidden="true">↗</span>';
 const teamList=document.querySelector(".team-list");
 if(teamList)teamList.setAttribute("aria-label",language==="ar"?"أعضاء فريق Cyber Shield":"Cyber Shield team members");
 document.title=language==="ar"?"Cyber Shield | مختبر التشفير":"Cyber Shield | Cryptography Lab";
 if(activeCipher) renderCipher(activeCipher,false);
}

function controlsFor(name) {
 const field=function(label,id,value,help,type){return '<label class="field">'+tr(label)+'<input id="'+id+'" type="'+(type||"text")+'" value="'+(value||"")+'" autocomplete="off"><small>'+tr(help)+'</small></label>';};
 if(name==="caesar") return field("caesarShift","caesarShift","3","caesarShiftHelp","number").replace('value="3"','value="3" min="0" max="25"');
 if(name==="playfair") return field("playfairKey","playfairKey","MONARCHY","playfairKeyHelp");
 if(name==="vigenere") return field("keyword","toolKey","LEMON","keywordHelp");
 if(name==="otp") return '<label class="field">'+tr("otpKey")+'<input id="toolKey" placeholder="'+tr("otpKeyPlaceholder")+'" autocomplete="off"><small>'+tr("otpKeyHelp")+'</small></label><div class="button-row"><button class="secondary" data-action="generate-otp" type="button">'+tr("generateKey")+'</button></div>';
 if(name==="hill") return field("hillKey","hillKey","3,3,2,5","hillKeyHelp");
 if(name==="rsa") return '<div class="button-row"><button data-action="rsa-generate" type="button">'+tr("generateRsa")+'</button></div><p id="rsaKeyStatus" class="status '+(rsaKeyPair?"success":"")+'">'+tr(rsaKeyPair?"rsaReady":"rsaMissing")+'</p>';
 if(name==="aes") return '<label class="field">'+tr("password")+'<input id="toolKey" type="password" placeholder="'+tr("passwordPlaceholder")+'" autocomplete="new-password"><small>'+tr("passwordHelp")+'</small></label>';
 if(name==="railfence") return field("railCount","railCount","3","railHelp","number").replace('value="3"','value="3" min="2" max="100"');
 if(name==="jefferson") return field("wheelAlphabet","wheelAlphabet","QWERTYUIOPASDFGHJKLZXCVBNM","wheelHelp") + field("wheelRotation","wheelShift","7","wheelRotationHelp","number");
 if(name==="sha2") return '<label class="field">'+tr("hashFunction")+'<select id="hashChoice"><option>SHA-256</option><option>SHA-384</option><option>SHA-512</option></select></label>';
 return '<p class="learning-note">'+tr(name==="sha256"?"selectedSha256":"selectedSha512")+'</p>';
}
function actionButtons(name){return ["sha2","sha256","sha512"].includes(name)?'<button data-action="hash" type="button">'+tr("createHash")+'</button>':'<button data-action="encrypt" type="button">'+tr("encrypt")+'</button><button class="secondary" data-action="decrypt" type="button">'+tr("decrypt")+'</button>';}

function renderCipher(name,scroll) {
 const d=toolDetails[name]; if(!d)return; activeCipher=name;
 const w=document.getElementById("toolWorkspace");
 w.innerHTML='<div class="tool-shell"><div class="tool-top"><div class="tool-heading"><p class="small-title">'+tr("toolBadge")+'</p><h2>'+tr(d[0])+'</h2><p>'+tr(d[1])+'</p></div><button class="back-button" type="button" onclick="closeCipher()">'+tr("back")+'</button></div><div class="learning-note">'+tr(d[2])+'</div><div class="tool-grid"><div><label class="field">'+tr("inputLabel")+'<textarea id="toolInput" spellcheck="false" placeholder="'+tr("inputPlaceholder")+'"></textarea></label>'+controlsFor(name)+'<div class="button-row">'+actionButtons(name)+'</div><p id="toolStatus" class="status" role="status"></p></div><div><label class="field">'+tr("outputLabel")+'<textarea class="output" id="toolOutput" spellcheck="false" placeholder="'+tr("outputPlaceholder")+'"></textarea></label><div class="button-row"><button class="secondary copy-button" data-action="copy" type="button">'+tr("copy")+'</button></div><small>'+tr("decryptHelp")+'</small></div></div></div>';
 w.hidden=false; if(scroll)w.scrollIntoView({behavior:"smooth",block:"start"});
}
function openCipher(name){renderCipher(name,true);}
function closeCipher(){activeCipher=null;const w=document.getElementById("toolWorkspace");w.hidden=true;w.innerHTML="";document.getElementById("ciphers").scrollIntoView({behavior:"smooth",block:"start"});}
function setStatus(message,kind){const e=document.getElementById("toolStatus");if(e){e.textContent=message;e.className="status "+(kind||"");}}

function requireLettersKey(value,label){
 if(!/^[A-Za-z]+$/.test(value))throw new Error(label+" must contain English letters A–Z only.");
 return value.toUpperCase();
}
function caesarCipher(text,rawShift,decrypt){
 const shift=Number(rawShift);if(!Number.isInteger(shift)||shift<0||shift>25)throw new Error("Choose a whole number from 0 to 25.");
 const amount=decrypt?-shift:shift;
 return [...text].map(function(ch){const upper=ch.toUpperCase(),code=upper.charCodeAt(0);if(code<65||code>90||upper.length!==1)return ch;const out=String.fromCharCode(65+((code-65+amount+26)%26));return ch===ch.toLowerCase()?out.toLowerCase():out;}).join("");
}
function playfairSquare(key){
 const alphabet="ABCDEFGHIKLMNOPQRSTUVWXYZ",combined=requireLettersKey(key,"Keyword").replace(/J/g,"I")+alphabet,square=[];
 for(const ch of combined)if(!square.includes(ch))square.push(ch);
 return square;
}
function playfairCipher(text,key,decrypt){
 const square=playfairSquare(key);let letters=text.toUpperCase().replace(/J/g,"I").replace(/[^A-Z]/g,"");
 if(!letters)throw new Error("Enter at least one English letter.");
 const pairs=[];
 if(decrypt){if(letters.length%2)throw new Error("Playfair decryption needs an even number of letters.");for(let i=0;i<letters.length;i+=2)pairs.push([letters[i],letters[i+1]]);}
 else for(let i=0;i<letters.length;){const a=letters[i],b=letters[i+1];if(!b){pairs.push([a,a==="X"?"Q":"X"]);i++;}else if(a===b){pairs.push([a,a==="X"?"Q":"X"]);i++;}else{pairs.push([a,b]);i+=2;}}
 return pairs.map(function(pair){
  const x=square.indexOf(pair[0]),y=square.indexOf(pair[1]);if(x<0||y<0)throw new Error("Use English letters A–Z only.");
  const ra=Math.floor(x/5),ca=x%5,rb=Math.floor(y/5),cb=y%5,step=decrypt?4:1;let a,b;
  if(ra===rb){a=square[ra*5+(ca+step)%5];b=square[rb*5+(cb+step)%5];}
  else if(ca===cb){a=square[((ra+step)%5)*5+ca];b=square[((rb+step)%5)*5+cb];}
  else{a=square[ra*5+cb];b=square[rb*5+ca];}
  return a+b;
 }).join("");
}
function shiftLetters(text,key,decrypt){
 const normalized=requireLettersKey(key,"Keyword");let position=0;
 return [...text].map(function(ch){const code=ch.toUpperCase().charCodeAt(0);if(code<65||code>90)return ch;const direction=decrypt?-1:1,value=(code-65+direction*(normalized.charCodeAt(position%normalized.length)-65)+26)%26;position++;const result=String.fromCharCode(65+value);return ch===ch.toLowerCase()?result.toLowerCase():result;}).join("");
}
function randomPad(length){
 const output=[];while(output.length<length){const batch=new Uint8Array(Math.max(16,Math.ceil((length-output.length)*1.2)));crypto.getRandomValues(batch);for(const v of batch){if(v<234)output.push(String.fromCharCode(65+v%26));if(output.length===length)break;}}return output.join("");
}
function oneTimePad(text,key,decrypt){
 const normalized=requireLettersKey(key,"One-time key"),count=[...text].filter(function(ch){return/[A-Za-z]/.test(ch);}).length;
 if(normalized.length!==count)throw new Error("The key must contain exactly one letter for each English letter in the message.");
 let index=0;return [...text].map(function(ch){const code=ch.toUpperCase().charCodeAt(0);if(code<65||code>90)return ch;const amount=normalized.charCodeAt(index++)-65,value=(code-65+(decrypt?-amount:amount)+26)%26,out=String.fromCharCode(65+value);return ch===ch.toLowerCase()?out.toLowerCase():out;}).join("");
}
function mod(value,base){return((value%base)+base)%base;}
function modularInverse(value,base){for(let candidate=1;candidate<base;candidate++)if(mod(value*candidate,base)===1)return candidate;throw new Error("This matrix has no inverse modulo 26. Try a different key, such as 3,3,2,5.");}
function hillCipher(text,rawKey,decrypt){
 const parts=rawKey.split(",").map(function(x){return Number(x.trim());});if(parts.length!==4||parts.some(function(x){return!Number.isInteger(x);}))throw new Error("Enter four whole numbers separated by commas, for example 3,3,2,5.");
 const [a,b,c,d]=parts.map(function(x){return mod(x,26);}),det=mod(a*d-b*c,26),inv=modularInverse(det,26);
 const m=decrypt?[mod(d*inv,26),mod(-b*inv,26),mod(-c*inv,26),mod(a*inv,26)]:[a,b,c,d];
 let letters=text.toUpperCase().replace(/[^A-Z]/g,"");if(!letters)throw new Error("Enter at least one English letter.");if(!decrypt&&letters.length%2)letters+="X";if(decrypt&&letters.length%2)throw new Error("Hill Cipher decryption needs an even number of letters.");
 let out="";for(let i=0;i<letters.length;i+=2){const x=letters.charCodeAt(i)-65,y=letters.charCodeAt(i+1)-65;out+=String.fromCharCode(65+mod(m[0]*x+m[1]*y,26));out+=String.fromCharCode(65+mod(m[2]*x+m[3]*y,26));}return out;
}
function railPattern(length,rails){const p=[];let rail=0,dir=1;for(let i=0;i<length;i++){p.push(rail);if(rail===0)dir=1;else if(rail===rails-1)dir=-1;rail+=dir;}return p;}
function railFence(text,rawRails,decrypt){
 const rails=Number(rawRails);if(!Number.isInteger(rails)||rails<2||rails>100)throw new Error("Choose a whole number of rails from 2 to 100.");if(!text.length||rails>=text.length)return text;const p=railPattern(text.length,rails);
 if(!decrypt){const rows=Array.from({length:rails},function(){return[];});[...text].forEach(function(ch,i){rows[p[i]].push(ch);});return rows.flat().join("");}
 const sizes=Array(rails).fill(0);p.forEach(function(r){sizes[r]++;});const rows=[];let offset=0;for(const size of sizes){rows.push([...text.slice(offset,offset+size)]);offset+=size;}const used=Array(rails).fill(0);return p.map(function(r){return rows[r][used[r]++];}).join("");
}
function jeffersonWheel(text,rawWheel,rawShift,decrypt){
 const wheel=rawWheel.toUpperCase();if(wheel.length!==26||new Set(wheel).size!==26||!/^[A-Z]{26}$/.test(wheel))throw new Error("The wheel must contain every English letter A–Z exactly once.");
 const shift=Number(rawShift);if(!Number.isInteger(shift)||shift<1||shift>25)throw new Error("Choose a wheel rotation from 1 to 25.");const dir=decrypt?-1:1;
 return [...text].map(function(ch){const pos=wheel.indexOf(ch.toUpperCase());if(pos<0)return ch;const out=wheel[mod(pos+dir*shift,26)];return ch===ch.toLowerCase()?out.toLowerCase():out;}).join("");
}
function bytesToBase64(bytes){let binary="";for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(binary);}
function base64ToBytes(value){const binary=atob(value);return Uint8Array.from(binary,function(ch){return ch.charCodeAt(0);});}
function bytesToHex(bytes){return [...new Uint8Array(bytes)].map(function(v){return v.toString(16).padStart(2,"0");}).join("");}
function requireWebCrypto(){if(!window.crypto||!window.crypto.subtle)throw new Error("Web Crypto is unavailable. Use a modern browser on HTTPS or localhost.");}
async function hashMessage(text,algorithm){requireWebCrypto();return bytesToHex(await crypto.subtle.digest(algorithm,new TextEncoder().encode(text)));}
async function deriveAesKey(password,salt){
 requireWebCrypto();if(!password)throw new Error("Enter a password first.");const raw=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveKey"]);
 return crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:150000,hash:"SHA-256"},raw,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function aesEncrypt(text,password){
 requireWebCrypto();const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),key=await deriveAesKey(password,salt);
 const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv:iv},key,new TextEncoder().encode(text));
 return JSON.stringify({format:"CipherLab-AES-GCM-v1",salt:bytesToBase64(salt),iv:bytesToBase64(iv),ciphertext:bytesToBase64(new Uint8Array(encrypted))},null,2);
}
async function aesDecrypt(payload,password){
 requireWebCrypto();let packet;try{packet=JSON.parse(payload);}catch(error){throw new Error("Paste the complete AES JSON result into the message box first.");}
 if(packet.format!=="CipherLab-AES-GCM-v1"||!packet.salt||!packet.iv||!packet.ciphertext)throw new Error("This does not look like a CipherLab AES-GCM result.");
 const key=await deriveAesKey(password,base64ToBytes(packet.salt)),plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:base64ToBytes(packet.iv)},key,base64ToBytes(packet.ciphertext));
 return new TextDecoder().decode(plain);
}
async function rsaGenerate(){
 requireWebCrypto();const button=document.querySelector('[data-action="rsa-generate"]'),status=document.getElementById("rsaKeyStatus");button.disabled=true;status.textContent=tr("rsaGenerating");
 try{rsaKeyPair=await crypto.subtle.generateKey({name:"RSA-OAEP",modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:"SHA-256"},false,["encrypt","decrypt"]);status.textContent=tr("rsaReady");status.className="status success";}finally{button.disabled=false;}
}
async function rsaEncrypt(text){
 requireWebCrypto();if(!rsaKeyPair)throw new Error("Generate a key pair first.");const bytes=new TextEncoder().encode(text);if(bytes.length>190)throw new Error("This RSA demo accepts short messages up to about 190 UTF-8 bytes.");
 return bytesToBase64(new Uint8Array(await crypto.subtle.encrypt({name:"RSA-OAEP"},rsaKeyPair.publicKey,bytes)));
}
async function rsaDecrypt(text){
 requireWebCrypto();if(!rsaKeyPair)throw new Error("Generate the same key pair first. Refreshing clears it.");
 try{return new TextDecoder().decode(await crypto.subtle.decrypt({name:"RSA-OAEP"},rsaKeyPair.privateKey,base64ToBytes(text.trim())));}catch(error){throw new Error("Could not decrypt this text. Check that you used the same key pair.");}
}

function localizedError(message){
 if(language!=="ar")return message||"Something went wrong. Check the inputs and try again.";
 const known=[
  [/must contain English letters|Use English letters/,"استخدمي الحروف الإنجليزية A–Z فقط."],
  [/whole number from 0 to 25/,"أدخلي عددًا صحيحًا من ٠ إلى ٢٥."],
  [/even number of letters/,"يجب أن يكون عدد الحروف زوجيًا."],
  [/at least one English letter/,"أدخلي حرفًا إنجليزيًا واحدًا على الأقل."],
  [/no inverse modulo 26/,"هذا المفتاح لا يصلح لفك التشفير. جرّبي 3,3,2,5."],
  [/four whole numbers/,"أدخلي أربعة أعداد صحيحة مفصولة بفواصل، مثل 3,3,2,5."],
  [/exactly one letter|key must contain exactly/,"يجب أن يحتوي المفتاح على حرف مقابل لكل حرف إنجليزي في الرسالة."],
  [/wheel must contain/,"يجب أن تحتوي العجلة على كل حروف A–Z مرة واحدة."],
  [/wheel rotation/,"اختاري دورانًا صحيحًا من ١ إلى ٢٥."],
  [/rails from 2 to 100/,"اختاري عدد مسارات صحيحًا من ٢ إلى ١٠٠."],
  [/password first/,"أدخلي كلمة المرور أولًا."],
  [/Generate a key pair|same key pair/,"أنشئي زوج المفاتيح أولًا، واستخدمي الزوج نفسه لفك التشفير."],
  [/short messages|190 UTF-8/,"هذه التجربة تقبل رسائل قصيرة فقط."],
  [/Web Crypto/,"افتحي الصفحة في متصفح حديث باستخدام HTTPS أو localhost."]
 ];
 for(const entry of known)if(entry[0].test(message))return entry[1];
 return "تعذر إكمال العملية. راجعي المدخلات وحاولي مرة أخرى.";
}
async function copyResult(){
 const output=document.getElementById("toolOutput");
 if(!output||!output.value){setStatus(tr("copyEmpty"),"error");return;}
 try{
  if(navigator.clipboard&&window.isSecureContext){
   try{await navigator.clipboard.writeText(output.value);}
   catch(error){output.focus();output.select();if(!document.execCommand("copy"))throw error;}
  }else{output.focus();output.select();if(!document.execCommand("copy"))throw new Error("copy failed");}
  setStatus(tr("copySuccess"),"success");
 }catch(error){setStatus(tr("copyFail"),"error");}
}
async function runAction(action){
 const input=document.getElementById("toolInput").value,output=document.getElementById("toolOutput");
 try{
  setStatus(tr("working"),"");let result;
  if(["sha2","sha256","sha512"].includes(activeCipher)){
   const algorithm=activeCipher==="sha2"?document.getElementById("hashChoice").value:activeCipher.toUpperCase().replace("SHA","SHA-");
   output.value=await hashMessage(input,algorithm);setStatus(tr("hashDone"),"success");return;
  }
  if(activeCipher==="caesar")result=caesarCipher(input,document.getElementById("caesarShift").value,action==="decrypt");
  else if(activeCipher==="playfair")result=playfairCipher(input,document.getElementById("playfairKey").value.trim(),action==="decrypt");
  else if(activeCipher==="vigenere")result=shiftLetters(input,document.getElementById("toolKey").value.trim(),action==="decrypt");
  else if(activeCipher==="otp")result=oneTimePad(input,document.getElementById("toolKey").value.trim(),action==="decrypt");
  else if(activeCipher==="hill")result=hillCipher(input,document.getElementById("hillKey").value,action==="decrypt");
  else if(activeCipher==="railfence")result=railFence(input,document.getElementById("railCount").value,action==="decrypt");
  else if(activeCipher==="jefferson")result=jeffersonWheel(input,document.getElementById("wheelAlphabet").value.trim(),document.getElementById("wheelShift").value,action==="decrypt");
  else if(activeCipher==="aes")result=action==="decrypt"?await aesDecrypt(input,document.getElementById("toolKey").value):await aesEncrypt(input,document.getElementById("toolKey").value);
  else if(activeCipher==="rsa")result=action==="decrypt"?await rsaDecrypt(input):await rsaEncrypt(input);
  output.value=result;setStatus(action==="decrypt"?tr("decryptDone"):tr("encryptDone"),"success");
 }catch(error){setStatus(localizedError(error.message),"error");}
}

document.getElementById("toolWorkspace").addEventListener("click",async function(event){
 const button=event.target.closest("button[data-action]");if(!button)return;const action=button.dataset.action;
 if(action==="copy"){await copyResult();return;}
 if(action==="generate-otp"){
  const text=document.getElementById("toolInput").value,count=[...text].filter(function(ch){return/[A-Za-z]/.test(ch);}).length;
  if(!count){setStatus(tr("otpNeedMessage"),"error");return;}
  try{document.getElementById("toolKey").value=randomPad(count);setStatus(tr("otpGenerated")+" ("+count+")","success");}catch(error){setStatus(localizedError(error.message),"error");}return;
 }
 if(action==="rsa-generate"){try{await rsaGenerate();}catch(error){setStatus(localizedError(error.message),"error");}return;}
 await runAction(action);
});

window.openCipher=openCipher;
window.closeCipher=closeCipher;

function startIntro(){
 const intro=document.getElementById("introScreen");if(!intro)return;
 try{if(sessionStorage.getItem("cyberShieldIntroSeen")==="yes"){intro.remove();return;}}catch(error){}
 let closing=false;
 const close=function(){if(closing)return;closing=true;try{sessionStorage.setItem("cyberShieldIntroSeen","yes");}catch(error){}intro.classList.add("intro-leaving");window.setTimeout(function(){intro.remove();},700);};
 document.getElementById("skipIntro").addEventListener("click",close);
 const delay=window.matchMedia("(prefers-reduced-motion: reduce)").matches?500:2500;window.setTimeout(close,delay);
}
function startRevealAnimations(){
 const items=document.querySelectorAll(".reveal,.cipher-card");
 document.querySelectorAll(".cipher-card").forEach(function(card,index){card.style.setProperty("--delay",((index%4)*65)+"ms");});
 if(!("IntersectionObserver" in window)){items.forEach(function(item){item.classList.add("is-visible");});return;}
 const observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});},{threshold:.12});
 items.forEach(function(item){observer.observe(item);});
}
document.getElementById("languageSelect").addEventListener("change",function(event){
 const workspace=document.getElementById("toolWorkspace"),saved={};
 if(activeCipher)workspace.querySelectorAll("input,textarea,select").forEach(function(el){if(el.id)saved[el.id]=el.value;});
 applyLanguage(event.target.value);
 if(activeCipher){Object.keys(saved).forEach(function(id){const el=document.getElementById(id);if(el)el.value=saved[id];});}
});
let savedLanguage="en";try{savedLanguage=localStorage.getItem("cyberShieldLanguage")||"en";}catch(error){}
applyLanguage(savedLanguage);
const select=document.getElementById("languageSelect");if(select)select.value=savedLanguage;
startIntro();
startRevealAnimations();