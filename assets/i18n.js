/* Japanese is the source language; switch text without replacing form controls. */
(() => {
  'use strict';
  const english = {
    '八ツ尾山麓庵': 'Yatsuo Sanroku-an',
    'コンセプト': 'Our Story', '施設': 'The House', '過ごし方': 'Experiences',
    '宿泊のご案内': 'Plan your stay', '景色': 'Scenery', 'ご利用シーン': 'For You', 'アクセス': 'Access', 'お問い合わせ': 'Contact',
    '滋賀県多賀町・藤瀬。耕作放棄地の開墾から生まれた、里山コミュニティの拠点となる一棟貸しの宿。':
      'A private, whole-house stay in Fujise, Taga, Shiga. A community gathering place rooted in the revival of local farmland.',
    '耕作放棄地から、': 'From forgotten fields', 'コミュニティの拠点へ': 'to a place of connection',
    'すべての始まりは、2025年3月でした。滋賀県犬上郡多賀町・藤瀬地区にある一枚の耕作放棄地を、開墾するところから、八ツ尾山麓庵の物語は始まりました。':
      'Our story began in March 2025, when we set out to restore a disused field in Fujise, a rural district of Taga in Shiga Prefecture.',
    'このままでは、地域の景観が少しずつ崩れていってしまう。そんな危機感から、地域の内外を問わずたくさんの方の力を借りながら、荒れていた田んぼに再び鍬を入れました。':
      'Concerned that the local landscape would gradually be lost, we joined forces with people from the village and beyond to bring the overgrown rice fields back to life.',
    '田植えをし、稲刈りをし、お米を収穫する。ひとつひとつの作業を、地域の人たちや手伝いに来てくれる人たちと一緒に行う中で、少しずつ「地域コミュニティの再構築」が進んでいきました。':
      'Planting rice, tending the fields and bringing in the harvest: working alongside local residents and visiting volunteers, we have gradually rebuilt a sense of community.',
    'そうして生まれた活動を支える交流拠点が、もともと空き家だった一軒の古民家——八ツ尾山麓庵です。':
      'Yatsuo Sanroku-an, a once-vacant traditional house, now serves as a gathering place for the community that grew from this work.',
    '耕作放棄地だった藤瀬の田んぼ': 'The disused fields of Fujise',
    '02 — 開墾': '02 — Restoration', '仲間と一緒に鍬を入れ、整地': 'Restoring the fields together',
    '03 — 稲作': '03 — Growing rice', '田植えを経て、青々と育つ稲': 'Young rice growing green after planting',
    '04 — 収穫': '04 — Harvest', 'みんなで迎える稲刈りの日': 'Sharing the joy of harvest day',
    '八ツ尾山麓庵について': 'A house with a new chapter',
    'もともと空き家だった、趣のある古民家を大切に手を入れました。キッチン・お風呂・トイレ・洗面台は新しく設え、古い梁や広々とした和室の風合いはそのままに——最大10名まで宿泊いただける一棟貸しの宿として整えています。':
      'We have carefully renewed this once-vacant traditional house. The kitchen, bath, toilet and washbasin are newly fitted, while the original beams and spacious tatami rooms retain their character. The whole house accommodates up to 10 guests.',
    '大広間の和室': 'Spacious tatami room', '新設のキッチン': 'Newly fitted kitchen',
    '浴室': 'Bathroom', '洗面・トイレ': 'Washbasin and toilet', 'ダイニングスペース': 'Dining area',
    '玄関まわり': 'Entrance', '和室の客室': 'Japanese-style guest room',
    'ツインベッドの客室': 'Twin guest room', '客室からの眺め': 'View from a guest room',
    '10名': '10 guests', '最大宿泊人数': 'Maximum capacity', '一棟貸し': 'Entire house',
    '他のお客様と同席しません': 'Exclusively for your group', '新設': 'New amenities',
    'キッチン・浴室・トイレ・洗面台': 'Kitchen, bath, toilet and washbasin',
    '古民家': 'Traditional house', '梁や和室はそのままに改修': 'Original beams and tatami rooms preserved',
    'ここに流れている時間': 'The rhythm of life here',
    '八ツ尾山麓庵の日々には、いつも誰かの手伝いがあります。田植え、稲刈り、収穫を祝うバーベキュー、収穫したお米でのおにぎりづくり——年齢も立場も違う人たちが、同じ田んぼに立ち、同じ釜の飯を囲んできました。':
      'Life at Yatsuo Sanroku-an is shaped by people lending a hand. Planting and harvesting rice, celebrating with a barbecue, making rice balls from our harvest: people of different ages and backgrounds have worked in the same fields and shared meals together.',
    '親子で参加した稲刈り': 'Rice harvesting with the family', '収穫米でおにぎりづくり': 'Making rice balls from our harvest',
    '庵の前で交流バーベキュー': 'A community barbecue outside the house', '藤瀬に集まった仲間たち': 'Friends brought together in Fujise',
    '犬上川の清流で川遊び': 'Enjoying the clear Inukami River', 'お餅つき': 'Mochi pounding',
    'かまどでのピザ焼き': 'Baking pizza in a wood-fired oven', '羽釜で炊いたご飯': 'Rice cooked in a traditional pot',
    '藤瀬に広がる景色': 'The landscapes of Fujise',
    '庵のまわりには、水をたたえた田んぼと山並みが広がっています。朝は光を映し、夕方は空を染めて——季節や時間によって、まったく違う表情を見せてくれます。':
      'Water-filled rice fields and mountain ridges surround the house. Reflecting the morning light and the colors of sunset, the landscape takes on a different character with every season and hour.',
    '水を張った田んぼと里山の朝': 'Morning over the flooded rice fields', '山際に沈む夕日': 'Sunset behind the mountains',
    '犬上川の清流': 'The clear waters of the Inukami River', '雪化粧した里山': 'The countryside under a blanket of snow',
    '犬上川の朝もや': 'Morning mist over the Inukami River', '収穫時期の田んぼ': 'Rice fields at harvest time',
    'こんな方に、': 'A place to gather,', '使ってほしい場所です': 'in your own way',
    'これまで八ツ尾山麓庵は、ご縁のあった方々に口コミで知っていただき、ご利用いただいてきました。これからは、もっと多くの方にこの場所を知っていただきたいと考えています。':
      'Until now, guests have found Yatsuo Sanroku-an through personal connections and word of mouth. We would love to share this place with more people.',
    '企業研修・': 'Company retreats &', 'チームビルディング': 'team building',
    '田んぼでの共同作業や古民家での寝食を通じて、部署や役職を越えたチームの結びつきを育む研修拠点として。最大10名での滞在に対応します。':
      'Bring your team together through shared work in the fields and meals under one roof. A setting for connections beyond job titles and departments, with space for up to 10 guests.',
    'リトリート・': 'Retreats &', 'ウェルビーイング合宿': 'wellbeing stays',
    '里山の暮らしのリズムに身を置き、心身を整える数日間を。一棟貸しだからこそできる、静かで濃密な時間をご用意できます。':
      'Spend a few days slowing down to the rhythm of rural life. With the whole house to yourselves, enjoy quiet time to rest and reconnect.',
    '地域体験・': 'Local experiences &', 'ワーケーション': 'workations',
    '多賀町の自然と人の営みを間近に感じながら、仕事と暮らしの新しい形を試す拠点として。田植えや稲刈りの時期には、農作業体験も可能です。':
      'Explore a different balance of work and everyday life, close to the nature and community of Taga. Farming experiences may also be available during planting and harvest seasons.',
    '企業研修・リトリート・団体でのご利用のご相談は、下記お問い合わせフォームより承っております。ご要望に応じて、農作業体験や交流会の企画もご相談いただけます。':
      'For company retreats, group stays and other gatherings, please contact us using the form below. We can also discuss farming experiences and community activities to suit your group.',
    '所在地': 'Location', '滋賀県犬上郡多賀町 藤瀬地区': 'Fujise, Taga, Inukami District, Shiga, Japan',
    '※詳しい住所はお問い合わせ時にご案内いたします。': 'The full address will be provided when you contact us.',
    '周辺環境': 'Surroundings',
    '多賀大社で知られる、鈴鹿山系の山あいの町・多賀町。田園と里山の風景が広がるエリアです。':
      'Taga, known for Taga Taisha Shrine, lies among the Suzuka Mountains. Rice fields and wooded hills shape the surrounding countryside.',
    '名神高速道路・近江鉄道多賀線など、複数のルートでお越しいただけます。詳細なアクセス方法はお問い合わせください。':
      'The area can be reached via the Meishin Expressway or the Ohmi Railway Taga Line, among other routes. Please contact us for detailed directions.',
    '定員': 'Capacity', '最大10名まで宿泊可能(一棟貸し)': 'Up to 10 overnight guests (entire house)',
    'ご宿泊・企業研修・リトリートなどのご相談は、下記フォームよりお気軽にお問い合わせください。内容を確認のうえ、担当より折り返しご連絡いたします。':
      'For stays, company retreats or other enquiries, please use the form below. Once the contact service is available, our team will review your enquiry and reply.',
    'お名前': 'Name', 'ご所属(会社名・団体名)': 'Company / organization', 'メールアドレス': 'Email address',
    'ご用件': 'Enquiry type', 'ご宿泊のご相談': 'Accommodation enquiry', '企業研修について': 'Company retreat',
    'リトリート・合宿について': 'Retreat / group stay', '地域活動・農作業体験について': 'Community activities / farming experiences',
    'その他': 'Other', 'メッセージ': 'Message', '送信する': 'Send enquiry',
    '※ このフォームは準備中です。送信機能を有効にするには、送信先メールアドレスの設定が必要です。':
      'This form is not yet connected and does not send enquiries. A destination email address must be configured before it can be used.',
    'ご希望の日程や人数、ご相談内容などをご記入ください': 'Please tell us your preferred dates, group size and any questions.',
    'メニュー': 'Menu',
    'お問い合わせありがとうございます。\n\n※このフォームはまだ送信設定が完了していません。設定完了までは、お手数ですが直接ご連絡ください。':
      'Your enquiry has not been sent.\n\nThis form is not yet connected. Until setup is complete, please contact the team directly.'
  };
  const imageAlts = [
    'Yatsuo Sanroku-an exterior', 'The disused fields of Fujise before restoration',
    'Clearing and leveling the fields', 'Green rice growing in the fields', 'Participants harvesting rice',
    'Spacious tatami room', 'Newly fitted kitchen', 'Bathroom', 'Washbasin and toilet',
    'Looking from the kitchen into the dining area', 'Entrance to Yatsuo Sanroku-an',
    'Japanese-style guest room with beds and shoji screens', 'Twin guest room',
    'Countryside view from a guest room', 'A family taking part in the rice harvest',
    'Making rice balls with freshly harvested rice', 'Community barbecue outside the house',
    'Group photo of community members', 'Enjoying the clear waters of the Inukami River',
    'Pounding mochi together', 'Handmade pizza in a wood-fired oven', 'Rice cooked in a traditional pot',
    'Rice fields and a bridge in Fujise on a sunny day', 'Sunset reflected in the rice fields',
    'The clear waters of the Inukami River', 'Snow-covered countryside in Fujise',
    'Morning mist over the Inukami River', 'Golden rice fields at harvest time',
    'Rice fields and mountains in Fujise at sunset', 'Fields and mountains in Fujise'
  ];
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, .language-switch')) continue;
    const key = node.textContent.trim();
    if (Object.prototype.hasOwnProperty.call(english, key)) {
      textNodes.push({ node, original: node.textContent, key });
    }
  }
  const images = [...document.querySelectorAll('img')].map((el, i) => ({ el, ja: el.alt, en: imageAlts[i] }));
  const placeholder = document.getElementById('message');
  const japanesePlaceholder = placeholder.placeholder;
  const navToggle = document.getElementById('navToggle');
  const titleJa = document.title;
  const description = document.querySelector('meta[name="description"]');
  const descriptionJa = description.content;
  // Keep submitted option values stable when the visible labels change.
  document.querySelectorAll('option').forEach(option => { option.value = option.textContent; });
  let language = 'ja';
  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'ja';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-stay-link]').forEach(link => { link.href = 'stay/?lang=' + language; });
    textNodes.forEach(({node, original, key}) => {
      node.textContent = language === 'en' ? original.replace(key, english[key]) : original;
    });
    images.forEach(({el, ja, en}) => { el.alt = language === 'en' ? en : ja; });
    placeholder.placeholder = language === 'en' ? english[japanesePlaceholder] : japanesePlaceholder;
    navToggle.setAttribute('aria-label', language === 'en' ? 'Menu' : 'メニュー');
    document.title = language === 'en' ? 'Yatsuo Sanroku-an | A whole-house stay in Taga, Shiga' : titleJa;
    description.content = language === 'en'
      ? 'A traditional Japanese house for up to 10 guests in Fujise, Taga, Shiga. Enjoy a private countryside stay, company retreat or community experience.'
      : descriptionJa;
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    try { localStorage.setItem('yatsuo-language', language); } catch (_) { /* Storage may be disabled. */ }
    // Explicit language links can be shared; preserve the current section.
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(null, '', url);
    } catch (_) { /* Local file previews may not support history updates. */ }
  }
  window.siteI18n = {
    get language() { return language; },
    t: text => language === 'en' ? (english[text] || text) : text
  };
  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });
  let saved;
  try { saved = localStorage.getItem('yatsuo-language'); } catch (_) { /* Use Japanese. */ }
  const requested = new URLSearchParams(location.search).get('lang');
  setLanguage(requested === 'en' || requested === 'ja' ? requested : saved);
})();
