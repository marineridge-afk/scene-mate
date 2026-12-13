/* SCENE MATE demo content — 모든 장면·대본은 데모용 창작 예시입니다. */
window.SM_DATA = (() => {
  const P = {
    purple: 'linear-gradient(150deg,#6A49C2 8%,#100A20 85%)',
    orange: 'linear-gradient(150deg,#E2833A 8%,#2A1306 85%)',
    rose: 'linear-gradient(150deg,#C2497F 8%,#22071A 85%)',
    teal: 'linear-gradient(150deg,#2F8C86 8%,#061A1A 85%)',
    red: 'linear-gradient(150deg,#C2443A 8%,#200808 85%)',
    blue: 'linear-gradient(150deg,#4A62C2 8%,#0A0F24 85%)',
    gold: 'linear-gradient(150deg,#B88A2E 8%,#1E1406 85%)',
    night: 'linear-gradient(150deg,#3A3F6E 8%,#08091A 85%)'
  };
  const GENRES = ['로맨스', '드라마', '코미디', '스릴러', '액션', '독백'];
  const GENRE_POSTER = { 로맨스: P.rose, 드라마: P.purple, 코미디: P.orange, 스릴러: P.teal, 액션: P.red, 독백: P.blue };

  const scenes = [
    {
      id: 'unsaid', title: '하지 못한 말', genre: '드라마', people: 2, level: '보통', collab: true, original: true,
      mins: 1, views: 164, poster: P.purple, featured: true,
      synopsis: '출발 전날 밤, 버스 정류장. 졸업 후 먼 도시로 떠나기로 한 지우와, 끝내 붙잡지 못하는 오랜 친구 서준이 마지막으로 마주합니다.',
      roles: [
        { k: 'A', name: '지우', desc: '말을 꺼내는 사람', trait: '담담한 척하지만 마음이 쉽게 흔들리는 사람. 중요한 말은 늘 마지막에 꺼낸다.', goal: '떠나기 전에 고마웠다는 말을 꼭 전하고 싶다.' },
        { k: 'B', name: '서준', desc: '대답을 기다리는 사람', trait: '장난으로 감정을 숨기는 오랜 친구. 붙잡고 싶지만 짐이 되기 싫다.', goal: '지우가 미련 없이 떠날 수 있게 웃으며 보내 주고 싶다.' }
      ],
      lines: [
        { r: 'A', t: '너한테 할 말이 있어.', d: '망설이며' },
        { r: 'B', t: '알아. 나도 기다리고 있었어.', d: '차분하게' },
        { r: 'A', t: '내일이면 정말 떠나는 거야?', d: '시선을 피하며' },
        { r: 'B', t: '응. 내일 아침 첫차로.', d: '애써 담담하게' },
        { r: 'A', t: '그동안 고마웠다는 말, 아직 못 했잖아.', d: '목이 메어' },
        { r: 'B', t: '그런 말은 다시 만날 때 해.', d: '웃으며' },
        { r: 'A', t: '그럼 꼭 다시 만나야겠네.', d: '눈물을 참으며' },
        { r: 'B', t: '약속할게. 잘 가, 지우야.', d: '부드럽게' }
      ]
    },
    {
      id: 'deadline', title: '마감 10분 전', genre: '코미디', people: 3, level: '쉬움', collab: true,
      mins: 1, views: 98, poster: P.orange,
      synopsis: '공모전 마감 10분 전, 파일이 열리지 않는다. 팀장 민서와 팀원 도윤, 하나는 각자의 방식으로 패닉에 빠진다.',
      roles: [
        { k: 'A', name: '도윤', desc: '모든 걸 기계 탓하는 사람', trait: '말이 빠르고 과장이 심하다. 위기일수록 변명이 늘어난다.', goal: '자기 잘못이 아님을 증명하고 싶다.' },
        { k: 'B', name: '하나', desc: '침착한 척하는 사람', trait: '겉으로는 차분하지만 속은 누구보다 급하다.', goal: '어떻게든 제출 버튼을 누르고 싶다.' },
        { k: 'C', name: '민서', desc: '팀을 지휘하는 사람', trait: '지쳐 있지만 마지막까지 팀을 놓지 않는 팀장.', goal: '10분 안에 모두를 진정시키고 제출하기.' }
      ],
      lines: [
        { r: 'C', t: '다들 진정해. 아직 10분 남았어.', d: '숨을 고르며' },
        { r: 'A', t: '파일이 안 열려요! 컴퓨터가 저를 싫어해요!', d: '과장되게' },
        { r: 'B', t: '백업은? 백업 했다고 했잖아.', d: '침착한 척' },
        { r: 'A', t: '했죠. 같은 폴더에.', d: '작은 목소리로' },
        { r: 'C', t: '도윤아, 그건 백업이 아니야.', d: '체념하며' },
        { r: 'B', t: '찾았다! 메일에 어제 버전 있어!', d: '벌떡 일어나며' },
        { r: 'C', t: '좋아, 그걸로 지금 바로 올려.', d: '단호하게' },
        { r: 'A', t: '역시 저 없으면 안 된다니까요.', d: '뻔뻔하게' }
      ]
    },
    {
      id: 'call3am', title: '새벽 세 시의 통화', genre: '로맨스', people: 2, level: '보통', collab: true,
      mins: 2, views: 211, poster: P.night,
      synopsis: '헤어진 지 일 년. 잠들지 못한 새벽, 서준에게 걸려 온 전화 한 통. 둘은 아무 일 없다는 듯 안부를 묻는다.',
      roles: [
        { k: 'A', name: '지우', desc: '전화를 받은 사람', trait: '아무렇지 않은 척 능숙하지만 목소리가 먼저 흔들린다.', goal: '왜 전화했는지 듣고 싶다.' },
        { k: 'B', name: '서준', desc: '전화를 건 사람', trait: '용기를 내 전화했지만 본론을 말하지 못한다.', goal: '보고 싶었다는 말을 꺼내고 싶다.' }
      ],
      lines: [
        { r: 'A', t: '여보세요? 이 시간에 웬일이야.', d: '잠긴 목소리로' },
        { r: 'B', t: '자고 있었어? 미안, 그냥 끊을게.', d: '서둘러' },
        { r: 'A', t: '아니야. 안 자고 있었어.', d: '조용히' },
        { r: 'B', t: '거기도 비 와? 여긴 계속 오네.', d: '어색하게' },
        { r: 'A', t: '그거 물어보려고 전화한 거 아니잖아.', d: '천천히' },
        { r: 'B', t: '응. 그냥, 네 목소리 듣고 싶었어.', d: '진심으로' }
      ]
    },
    {
      id: 'interrogation', title: '취조실', genre: '스릴러', people: 2, level: '어려움', collab: false,
      mins: 2, views: 143, poster: P.teal,
      synopsis: '실종 사건의 마지막 목격자. 형사 하린은 무언가 숨기고 있는 참고인 태오를 압박한다.',
      roles: [
        { k: 'A', name: '하린', desc: '진실을 쫓는 형사', trait: '감정을 드러내지 않고 상대의 빈틈을 기다린다.', goal: '태오의 거짓말을 무너뜨리기.' },
        { k: 'B', name: '태오', desc: '무언가 숨기는 참고인', trait: '협조적인 척하지만 대답이 늘 반 박자 늦다.', goal: '마지막까지 들키지 않기.' }
      ],
      lines: [
        { r: 'A', t: '그날 밤 열한 시, 어디 있었죠?', d: '낮고 단호하게' },
        { r: 'B', t: '집에 있었다고 몇 번을 말해요.', d: '짜증을 숨기며' },
        { r: 'A', t: '그런데 왜 정류장 카메라에 찍혀 있을까요.', d: '사진을 밀어 놓으며' },
        { r: 'B', t: '그건… 잠깐 나갔던 거예요.', d: '말을 고르며' },
        { r: 'A', t: '잠깐이 두 시간이에요?', d: '차갑게' },
        { r: 'B', t: '변호사 부르기 전엔 더 말 안 할게요.', d: '시선을 피하며' }
      ]
    },
    {
      id: 'mirror', title: '거울 앞에서', genre: '독백', people: 1, level: '보통', collab: false,
      mins: 1, views: 77, poster: P.blue,
      synopsis: '첫 오디션 직전, 대기실 거울 앞. 유나는 떨리는 자신에게 마지막으로 말을 건다.',
      roles: [
        { k: 'A', name: '유나', desc: '오디션을 앞둔 배우 지망생', trait: '겁이 많지만 포기만큼은 하지 않는 사람.', goal: '떨림을 인정하고 무대에 오르기.' }
      ],
      lines: [
        { r: 'A', t: '괜찮아. 손이 떨리는 건 당연한 거야.', d: '거울을 보며' },
        { r: 'A', t: '삼 년을 이 순간만 기다렸잖아.', d: '스스로 다독이며' },
        { r: 'A', t: '틀려도 돼. 멈추지만 않으면 돼.', d: '숨을 크게 쉬고' },
        { r: 'A', t: '좋아. 이제 나가자, 유나야.', d: '미소 지으며' }
      ]
    },
    {
      id: 'rooftop', title: '옥상 추격', genre: '액션', people: 2, level: '어려움', collab: true,
      mins: 1, views: 120, poster: P.red,
      synopsis: '건물 옥상 끝, 더는 도망칠 곳이 없다. 경호원 강이와 정체불명의 도둑 레오가 대치한다.',
      roles: [
        { k: 'A', name: '강이', desc: '끝까지 쫓는 경호원', trait: '짧고 정확하게 말한다. 숨이 차도 흔들리지 않는다.', goal: '훔친 물건을 되찾기.' },
        { k: 'B', name: '레오', desc: '여유로운 도둑', trait: '궁지에 몰려도 농담을 멈추지 않는다.', goal: '시간을 끌어 탈출 경로 확보.' }
      ],
      lines: [
        { r: 'A', t: '거기까지야. 더 갈 데 없어.', d: '숨을 몰아쉬며' },
        { r: 'B', t: '경치 좋은데? 같이 구경할래?', d: '느긋하게' },
        { r: 'A', t: '가방 내려놓고 손 들어.', d: '한 걸음 다가서며' },
        { r: 'B', t: '미안. 난 내려가는 길을 따로 준비했거든.', d: '씩 웃으며' }
      ]
    },
    {
      id: 'kitchen', title: '엄마의 레시피', genre: '드라마', people: 3, level: '쉬움', collab: false,
      mins: 2, views: 59, poster: P.gold,
      synopsis: '엄마가 떠난 뒤 처음 맞는 명절. 세 남매가 엄마의 손글씨 레시피를 펼쳐 놓고 서툴게 요리를 시작한다.',
      roles: [
        { k: 'A', name: '수아', desc: '첫째, 책임감 강한 언니', trait: '울지 않으려고 일부터 챙긴다.', goal: '엄마 맛을 그대로 재현하기.' },
        { k: 'B', name: '민규', desc: '둘째, 분위기 메이커', trait: '어색한 공기를 농담으로 메운다.', goal: '누나와 막내를 웃게 하기.' },
        { k: 'C', name: '다은', desc: '막내, 솔직한 아이', trait: '생각나는 대로 말하고 금방 운다.', goal: '엄마 이야기를 마음껏 하고 싶다.' }
      ],
      lines: [
        { r: 'A', t: '간장 두 숟갈, 그리고… 적당히?', d: '레시피를 읽으며' },
        { r: 'B', t: '엄마는 적당히가 제일 어렵다니까.', d: '웃으며' },
        { r: 'C', t: '이 글씨 봐. 엄마 글씨 맞지?', d: '종이를 쓰다듬으며' },
        { r: 'A', t: '응. 끝에 별표까지 그려 놨네.', d: '조용히' },
        { r: 'B', t: '별표는 꼭 맛있게 하라는 뜻이래.', d: '목이 메지만 장난스럽게' },
        { r: 'C', t: '그럼 우리 진짜 맛있게 만들자.', d: '눈물을 닦으며' }
      ]
    },
    {
      id: 'confession', title: '도서관 마지막 자리', genre: '로맨스', people: 2, level: '쉬움', collab: true,
      mins: 1, views: 188, poster: P.rose,
      synopsis: '시험 기간, 늘 같은 자리에 앉던 두 사람. 오늘은 처음으로 서로에게 말을 건다.',
      roles: [
        { k: 'A', name: '하윤', desc: '먼저 말을 거는 사람', trait: '용기를 내면 직진하는 편.', goal: '이름을 물어보기.' },
        { k: 'B', name: '시우', desc: '놀라는 사람', trait: '수줍지만 사실 오래 기다렸다.', goal: '오늘을 놓치지 않기.' }
      ],
      lines: [
        { r: 'A', t: '저기, 여기 맨날 앉으시죠?', d: '작게 속삭이며' },
        { r: 'B', t: '아, 네. 혹시 자리 맡으셨어요?', d: '당황하며' },
        { r: 'A', t: '아뇨. 그냥 이름이 궁금해서요.', d: '용기 내어' },
        { r: 'B', t: '시우예요. 사실 저도 궁금했어요.', d: '수줍게 웃으며' }
      ]
    }
  ];

  const posts = [
    { id: 'p1', sceneId: 'call3am', host: '지훈', filled: { B: '지훈' }, open: ['A'], due: 2, note: '서준 역 촬영 끝냈어요. 지우 역으로 함께해 주실 분! 담담한 톤이면 좋겠어요.' },
    { id: 'p2', sceneId: 'deadline', host: '소희', filled: { C: '소희' }, open: ['A', 'B'], due: 1, note: '코미디 좋아하시는 분 환영해요. 템포 빠르게 갑니다.' },
    { id: 'p3', sceneId: 'unsaid', host: '예린', filled: { A: '예린' }, open: ['B'], due: 4, note: '지우 역 영상 올려 뒀어요. 서준 역 부탁드려요.' },
    { id: 'p4', sceneId: 'rooftop', host: '태민', filled: { B: '태민' }, open: ['A'], due: 6, note: '액션 동선은 자유! 대사 톤만 맞춰 주세요.' },
    { id: 'p5', sceneId: 'confession', host: '나래', filled: { A: '나래', B: '도현' }, open: [], due: 0, note: '모집 완료되었습니다. 감사합니다!' }
  ];

  return { scenes, posts, GENRES, GENRE_POSTER, POSTERS: P };
})();
