
let lang='ja';try{lang=localStorage.getItem('yatsuo-language')==='en'?'en':'ja'}catch(_){}
const requested=new URLSearchParams(location.search).get('lang');if(['ja','en'].includes(requested))lang=requested;
const $=s=>document.querySelector(s);const translations={"運用検討用の試作です。実際の予約受付・決済・メール送信は行いません。料金・定員・キャンセルポリシーは未決定です。実在する個人情報を入力しないでください。": "Local prototype only. No real reservations, payments or emails. Rates, capacity rules and cancellation terms are not finalized. Please use fictional personal details.", "宿泊の申込み": "Booking request", "管理画面（試作）": "Admin (prototype)", "空室カレンダー": "Availability calendar", "緑：申込可 ／ 茶：イベント休止 ／ 灰：申込み・予約あり": "Green: available / Tan: closed for an event / Gray: held or booked", "日付は「その日にチェックインする1泊」を表します。": "Each date represents the night starting on that date.", "イベント前日も休止する仮設定です。管理画面で行事ごとに変更できます。": "Currently closed on event nights and the preceding night. This can be changed for each event in Admin.", "宿泊を申し込む": "Request a stay", "一棟貸し・管理者承認制の仮設定。申込み中も他の申込みを止めます。": "Private whole house. Requests require approval in this prototype. Pending requests also hold availability.", "チェックイン": "Check-in", "チェックアウト": "Check-out", "宿泊人数（定員は要確認）": "Guests (capacity rules to be confirmed)", "氏名（テスト用）": "Name (fictional)", "メール（テスト用）": "Email (fictional)", "キャンセル条件は検討中です。正式運用では確定した条件への同意が必要です。": "Cancellation terms are being prepared. Agreement to finalized terms will be required before launch.", "空室確認": "Check availability", "テスト申込みを保存": "Save test request", "2027年 結農業クラブの行事": "Yui Agriculture Club · 2027 events", "宿泊申込み": "Booking requests", "この画面は認証のないローカル試作です。一般公開はできません。キャンセル操作は取消料の請求を行いません。": "Local prototype without authentication. Do not publish it. Cancelling a request does not charge a cancellation fee.", "宿泊日": "Stay dates", "申込者": "Guest", "人数": "Guests", "状態・操作": "Status / actions", "登録済みの行事": "Registered events", "行事・休止期間の登録": "Add or edit a closure", "行事名・休止理由": "Event name / reason", "初日": "First day", "最終日（1日の行事は同じ日）": "Last day (same date for a one-day event)", "宿泊を止める範囲": "Nights to close", "前日と当日の宿泊": "Event nights and the preceding night", "当日の宿泊のみ": "Event nights only", "最終日の宿泊まで止めます。既存の申込みと重なる変更は保存できません。": "Closed through the night of the last day. Changes overlapping existing requests cannot be saved.", "保存": "Save", "新規入力に戻す": "Clear form", "日": "Sun", "月": "Mon", "火": "Tue", "水": "Wed", "木": "Thu", "金": "Fri", "土": "Sat", "申込可": "Available", "行事による休止": "Closed for event", "申込み・予約あり": "Held or booked", "休止": "Closed", "予約あり": "Booked", "前日から休止": "Closed from the preceding night", "当日の宿泊を休止": "Closed on event nights", "編集": "Edit", "承認待ち": "Pending", "確定": "Confirmed", "取消済み": "Cancelled", "承認": "Approve", "取消": "Cancel", "申込みはまだありません。": "No booking requests yet.", "宿泊日を指定してください。": "Please select your stay dates.", "接続できません。サーバーの起動状態を確認してください。": "Cannot connect. Check that the server is running.", "データを読み込めません。サーバーを確認してください。": "Cannot load data. Please check the server.", "保存しました。": "Saved.", "申込み可能です（料金・定員などは要確認）。": "Available to request (rates and capacity rules need confirmation).", "イベントによる受付停止期間と重なっています。": "Your stay overlaps a closure for an event.", "申込受付中または確定済みの予約と重なっています。": "Your stay overlaps a pending or confirmed booking.", "チェックアウト日はチェックイン日より後、365泊以内で指定してください。": "Check-out must be after check-in, with a maximum of 365 nights.", "過去の日付では申し込めません。": "You cannot request dates in the past.", "氏名・メール・人数を確認してください。定員は別途確認が必要です。": "Please check your name, email and number of guests. Capacity rules require separate confirmation.", "状態が不正です。": "Invalid status.", "申込受付中の予約のみ変更できます。": "Only pending requests can be changed.", "行事名と日付を確認してください。": "Please check the event name and dates.", "既存の申込み・予約と重なります。先に予約者と調整してください。": "This overlaps an existing request or booking. Please coordinate with the guest first.", "シイタケ菌打ち＆餅つき": "Shiitake log inoculation & mochi making", "味噌づくり": "Miso making", "ピザづくりワークショップ": "Pizza-making workshop", "田植え": "Rice planting", "梅仕事": "Seasonal ume preserving", "夏休みイベント": "Summer holiday event", "稲刈り": "Rice harvesting", "真菰収穫": "Makomo harvesting", "新嘗祭": "Niinamesai harvest celebration", "しめ縄づくり": "Shimenawa rope making", "宿泊予約の受付準備中です。現在は行事による休止予定をご案内しています。予約申込み・決済・個人情報の入力はできません。": "Bookings are coming soon. This page currently shows planned event closures only. Booking requests, payments and personal information entry are not available.", "宿泊受付の休止予定": "Planned event closures", "緑：要確認 ／ 茶：行事による休止予定": "Green: to be confirmed / Tan: planned event closure", "日付は「その日にチェックインする1泊」を表します。空室状況はまだ公開していません。": "Each date represents the night starting on that date. Live availability is not yet published.", "行事の前日・当日の宿泊を休止する予定です。日程は変更になる場合があります。": "Event nights and the preceding night are planned to be closed. Dates may change."};
const originalText=new WeakMap();function t(s){return lang==='en'?(translations[s]||s):s}
function translate(){document.documentElement.lang=lang;document.title=lang==='en'?'Yatsuo Sanroku-an | Plan your stay':'八ツ尾山麓庵｜一棟貸し・宿泊のご案内';document.querySelectorAll('[data-en]').forEach(el=>{if(!el.dataset.ja)el.dataset.ja=el.innerHTML;el.innerHTML=lang==='en'?el.dataset.en:el.dataset.ja});const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('script,style,[data-en],#language'))continue;if(!originalText.has(n))originalText.set(n,n.textContent);const raw=originalText.get(n),key=raw.trim();if(translations[key])n.textContent=raw.replace(key,t(key))}$('#language').textContent=lang==='ja'?'English':'日本語'}
function setLanguage(next){lang=next;try{localStorage.setItem('yatsuo-language',lang);const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)}catch(_){}render()}
const events=[["2027-03-14", "2027-03-14", "シイタケ菌打ち＆餅つき"], ["2027-03-15", "2027-03-15", "味噌づくり"], ["2027-04-17", "2027-04-17", "ピザづくりワークショップ"], ["2027-05-03", "2027-05-04", "田植え"], ["2027-06-12", "2027-06-12", "梅仕事"], ["2027-08-07", "2027-08-07", "夏休みイベント"], ["2027-09-04", "2027-09-05", "稲刈り"], ["2027-10-16", "2027-10-16", "真菰収穫"], ["2027-11-23", "2027-11-23", "新嘗祭"], ["2027-12-11", "2027-12-11", "しめ縄づくり"]];
function shift(s,n){const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}

const currentYear=new Date().getFullYear(),minYear=currentYear-1,maxYear=currentYear+10;
function updateMonthControls(){
 const [year,month]=$('#month').value.split('-').map(Number);
 $('#monthHeading').textContent=new Intl.DateTimeFormat(lang==='en'?'en-US':'ja-JP',{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(year,month-1,1)));
 $('#yearJump').replaceChildren(...Array.from({length:maxYear-minYear+1},(_,i)=>{const o=document.createElement('option');o.value=minYear+i;o.textContent=minYear+i;return o}));
 $('#monthJump').replaceChildren(...Array.from({length:12},(_,i)=>{const o=document.createElement('option');o.value=i+1;o.textContent=lang==='en'?new Intl.DateTimeFormat('en-US',{month:'short',timeZone:'UTC'}).format(new Date(Date.UTC(2027,i,1))):(i+1)+'月';return o}));
 $('#yearJump').value=year;$('#monthJump').value=month;
 document.querySelector('[onclick="moveMonth(-1)"]').disabled=year<=minYear&&month===1;
 document.querySelector('[onclick="moveMonth(1)"]').disabled=year>=maxYear&&month===12;
}
function showMonth(year,month){if(year<minYear||year>maxYear)return;$('#month').value=year+'-'+String(month).padStart(2,'0');render()}
function moveMonth(offset){const [year,month]=$('#month').value.split('-').map(Number),d=new Date(Date.UTC(year,month-1+offset,1));showMonth(d.getUTCFullYear(),d.getUTCMonth()+1)}
function jumpMonth(){showMonth(Number($('#yearJump').value),Number($('#monthJump').value))}
function goToCurrentMonth(){const d=new Date();showMonth(d.getFullYear(),d.getMonth()+1)}

let hasCheckedDates=false;
function parseTypedDate(raw){
 let value=raw.trim().replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0));
 if(/^\d{8}$/.test(value))value=value.slice(0,4)+'/'+value.slice(4,6)+'/'+value.slice(6);
 const m=/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/.exec(value);if(!m)return null;
 const year=Number(m[1]),month=Number(m[2]),day=Number(m[3]);
 if(year<1000||year>9999)return null;
 const d=new Date(Date.UTC(year,month-1,day));
 if(d.getUTCFullYear()!==year||d.getUTCMonth()!==month-1||d.getUTCDate()!==day)return null;
 return `${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}
function checkDates(moveCalendar=true){
 hasCheckedDates=true;const arrival=parseTypedDate($('#arrival').value),departure=parseTypedDate($('#departure').value),result=$('#dateResult');
 const invalidStart=!arrival,invalidEnd=!departure||(arrival&&departure<=arrival);
 $('#arrival').setAttribute('aria-invalid',String(invalidStart));$('#departure').setAttribute('aria-invalid',String(invalidEnd));
 result.classList.add('warning');
 if(invalidStart||invalidEnd){result.textContent=lang==='en'?'Enter valid dates as YYYY/MM/DD or YYYYMMDD. Check-out must be after check-in.':'日付を「2027/03/20」または「20270320」で入力してください。チェックアウトはチェックインより後の日付を指定してください。';return}
 $('#arrival').value=arrival.replaceAll('-','/');$('#departure').value=departure.replaceAll('-','/');
 const matches=events.filter(e=>arrival<=e[1]&&departure>shift(e[0],-1));
 result.classList.toggle('warning',matches.length>0);
 const nights=Math.round((new Date(departure+'T00:00:00Z')-new Date(arrival+'T00:00:00Z'))/86400000);
 const summary=lang==='en'?`${arrival} – ${departure} · ${nights} night${nights===1?'':'s'}. `:`${arrival} 〜 ${departure}・${nights}泊。`;
 result.textContent=summary+(matches.length?(lang==='en'?'Overlaps planned event closures: ':'行事による休止予定と重なります：')+matches.map(e=>t(e[2])).join(lang==='en'?', ':'、'):(lang==='en'?'No overlap with registered event closures. Availability still requires confirmation; bookings are not open yet.':'登録済みの行事による休止予定とは重なりません。空室は要確認です。現在は予約受付前です。'));
 if(moveCalendar){const [y,m]=arrival.split('-').map(Number);showMonth(y,m)}
}
function render(){
 const month=$('#month').value;if(!month)return;updateMonthControls();
 const first=month+'-01',count=new Date(Number(month.slice(0,4)),Number(month.slice(5)),0).getDate(),last=month+'-'+String(count).padStart(2,'0');
 let html=['日','月','火','水','木','金','土'].map(x=>`<div class="day week">${t(x)}</div>`).join('');
 html+='<div></div>'.repeat(new Date(first+'T00:00:00Z').getUTCDay());
 for(let i=1;i<=count;i++){const d=month+'-'+String(i).padStart(2,'0'),event=events.find(e=>d>=shift(e[0],-1)&&d<=e[1]);html+=`<div class="day ${event?'blocked':''}">${i}<small>${event?(lang==='en'?'Closed':'休止'):(lang==='en'?'Check':'要確認')}</small></div>`}
 $('#calendar').innerHTML=html;
 const visible=events.filter(e=>shift(e[0],-1)<=last&&e[1]>=first);
 $('#monthClosures').replaceChildren(...(visible.length?visible.map(e=>{const li=document.createElement('li');li.textContent=`${shift(e[0],-1)} – ${e[1]} : ${t(e[2])}`;return li}):[Object.assign(document.createElement('li'),{textContent:lang==='en'?'No registered event closures this month. Availability requires confirmation.':'この月の行事による休止予定は登録されていません。空室は要確認です。'})]));
 $('#publicEvents').replaceChildren(...events.map(e=>{
 const li=document.createElement('li'),text=document.createElement('span'),button=document.createElement('button');
 text.textContent=e[0]+(e[1]!==e[0]?' – '+e[1]:'')+'　'+t(e[2]);button.type='button';button.className='secondary event-month-button';button.textContent=lang==='en'?'View month →':'この月を見る →';button.setAttribute('aria-label',(lang==='en'?'View month for ':'この月を見る：')+t(e[2]));
 button.addEventListener('click',()=>{const [y,m]=e[0].split('-').map(Number);showMonth(y,m);$('#calendarPanel').scrollIntoView({behavior:'smooth',block:'start'});$('#monthHeading').focus({preventScroll:true})});li.append(text,button);return li;
 }));
 translate();if(hasCheckedDates)checkDates(false);
}
$('#dateCheck').addEventListener('submit',event=>{event.preventDefault();checkDates()});
render();
