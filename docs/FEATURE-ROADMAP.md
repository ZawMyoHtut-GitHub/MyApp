# PPAS Feature Roadmap

ဒီဖိုင်က PPAS application အတွက် လက်ရှိလုပ်ဆောင်နေသော feature များနှင့် နောက်တစ်ဆင့်လုပ်ဆောင်မည့် feature များကို စနစ်တကျမှတ်တမ်းတင်ရန် အသုံးပြုသည်။

## Product Direction

စာရွက်စာတမ်းများကို scan ဖတ်ခြင်း၊ စာသားနှင့် အရေးကြီးသောအချက်အလက်များကို ခွဲထုတ်ခြင်း၊ စနစ်တကျသိမ်းဆည်းခြင်းနှင့် အသုံးပြုသူအခွင့်အရေးအလိုက် စီမံခန့်ခွဲခြင်းတို့ကို ပံ့ပိုးပေးသော PPAS document management workflow တစ်ခု တည်ဆောက်ရန်။

## Phase 1 — Document Scanning (In progress)

- [ ] စာရွက်စာတမ်း scan ဖတ်နိုင်ခြင်း
- [ ] Document corner detection နှင့် perspective correction
- [ ] Background ဖယ်ရှားခြင်းနှင့် document enhancement
- [ ] စာမျက်နှာများစွာ scan ဖတ်နိုင်ခြင်း
- [ ] Optimized image အဖြစ် သိမ်းဆည်းခြင်း
- [ ] Scan image များကို မထပ်သော filename ဖြင့် သိမ်းဆည်းခြင်း

## Phase 2 — OCR and Data Extraction (Planned)

Scan ဖတ်ပြီးသော document ထဲမှ စာသားများကို OCR ဖြင့်ဖတ်ပြီး အောက်ပါအချက်အလက်များကို ရွေးထုတ်မည်။

- [ ] အမည် (Name)
- [ ] လိပ်စာ (Address)
- [ ] အိုင်ဒီကုဒ် / မှတ်ပုံတင်အမှတ် (ID Code)
- [ ] ရက်စွဲများ (Dates)
- [ ] ပင်စင်အမျိုးအစား (Pension Type)
- [ ] အခြားလိုအပ်သော စာရွက်စာတမ်းအချက်အလက်များ
- [ ] OCR ရလာဒ်ကို အသုံးပြုသူက ပြန်လည်စစ်ဆေး၊ ပြင်ဆင်နိုင်ခြင်း
- [ ] Extracted data နှင့် မူရင်း scan image ကို ချိတ်ဆက်သိမ်းဆည်းခြင်း
- [ ] ID code သို့မဟုတ် document name အပေါ်မူတည်၍ image filename အလိုအလျောက်ပေးခြင်း

## Phase 3 — Document and Data Storage (Planned)

- [ ] Extracted data သိမ်းဆည်းခြင်း
- [ ] Scan image နှင့် extracted record ဆက်စပ်မှုထားခြင်း
- [ ] ID code, အမည်, ရက်စွဲနှင့် pension type ဖြင့် ရှာဖွေခြင်း
- [ ] Record အသေးစိတ်ကြည့်ရှုခြင်း
- [ ] Document/image ကို ပြန်လည်ဖွင့်ကြည့်ခြင်း
- [ ] Data ပြင်ဆင်ခြင်းနှင့် မှတ်တမ်းတင်ခြင်း

## Phase 4 — Authentication (Planned)

- [ ] Login
- [ ] Logout
- [ ] Session management
- [ ] Password validation နှင့် secure credential handling
- [ ] Login မအောင်မြင်မှုနှင့် account state များကို စီမံခြင်း

## Phase 5 — Roles and Permissions (Planned)

အသုံးပြုသူ၏ role အလိုက် လုပ်ဆောင်နိုင်သောအဆင့်များကို သတ်မှတ်မည်။

- [ ] Role definition တည်ဆောက်ခြင်း
- [ ] Role အလိုက် permission သတ်မှတ်ခြင်း
- [ ] Scan ဖတ်ခွင့်
- [ ] OCR data ပြင်ဆင်ခွင့်
- [ ] Record ကြည့်ရှုခွင့်
- [ ] Record ပြင်ဆင်/ဖျက်ခွင့်
- [ ] User နှင့် role စီမံခန့်ခွဲခွင့်
- [ ] လုပ်ဆောင်ချက်မှတ်တမ်း (audit trail)

## Suggested Initial Roles

| Role | အဓိကတာဝန် |
| --- | --- |
| Admin | User, role, permission နှင့် system setting များ စီမံခြင်း |
| Data Entry Staff | Scan ဖတ်ခြင်း၊ OCR data စစ်ဆေးခြင်းနှင့် record ဖြည့်သွင်းခြင်း |
| Reviewer | Data နှင့် document များ စစ်ဆေးအတည်ပြုခြင်း |
| Viewer | ခွင့်ပြုထားသော record များကိုသာ ကြည့်ရှုခြင်း |

## Implementation Notes

- OCR စနစ်မတည်ဆောက်မီ scan image quality နှင့် document storage workflow ကို တည်ငြိမ်အောင်လုပ်ရန်။
- OCR ရလာဒ်များကို အလိုအလျောက်အတည်မပြုဘဲ အသုံးပြုသူက စစ်ဆေးအတည်ပြုနိုင်ရန်။
- ID code၊ အမည်နှင့် အခြားကိုယ်ရေးအချက်အလက်များသည် sensitive data ဖြစ်နိုင်သောကြောင့် access control နှင့် audit trail ကို အစောပိုင်းကတည်းက ထည့်သွင်းစဉ်းစားရန်။
- Feature တစ်ခုချင်းစီကို implementation မစမီ acceptance criteria သတ်မှတ်ရန်။
