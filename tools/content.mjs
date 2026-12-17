export const origin = 'https://futuresoulgames.github.io';
export const email = 'futuresoulgames@gmail.com';
export const lounge = 'https://game.naver.com/lounge/Elysia_Queens_Tactics/home';
export const routes = { home: '', studio: 'studio/', games: 'games/', gallery: 'games/elysia-queens-tactics/gallery/', news: 'news/', contact: 'contact/' };

// Each entry has its own permanent detail URL and appears in both language editions.
export const games = [{
  id: 'elysia-queens-tactics',
  title: ['엘시아 퀸즈 택틱스', 'Elysia Queens Tactics'],
  genre: ['미소녀 수집형 전략 턴제 카드 RPG', 'Character-collecting, turn-based strategy card RPG'],
  pitch: ['꿈과 환상이 피어나는 세계, 아름다운 미소녀 퀸즈와 함께하는 전략 턴제 카드 RPG!', 'Enter a world of dreams and fantasy with the Queens at your side in a turn-based strategy card RPG.'],
  keyArt: 'queens-terrace',
  keyAlt: ['하린, 에밀리아, 서우의 공식 홍보 원화', 'Official promotional art of Harin, Emilia and Seo-woo'],
  libraryArt: 'queens-deck',
  libraryAlt: ['여섯 장의 캐릭터 카드와 게임 로고가 담긴 원스토어 홍보 이미지', 'ONE store promotional artwork with six character cards and the game logo'],
  communityUrl: lounge,
  platform: 'Android / iOS',
  cards: '1,421', illustrations: '1,421', ordinary: '1,272', platinum: '149',
  // Set only after verifying at least 60 seconds of real gameplay and anonymous viewing.
  gameplayVideoUrl: 'https://www.youtube.com/watch?v=1iL1Jt4qBSQ',
  art: [
    ['harin','달밤의 순찰궁수 하린','Harin, archer of the night watch'],
    ['rosalba','로잘바','Rosalba'],
    ['diana','성벽의 명궁 다이애나','Diana, marksman of the ramparts'],
    ['emilia','에밀리아','Emilia'],
    ['yeseul','봄바람의 약제사 예슬','Yeseul, apothecary of spring'],
    ['seo-woo','항로 관측관 서우','Seo-woo, navigator of the stars']
  ],
}];
for (const game of games) routes[game.id] = 'games/' + game.id + '/';

// Re-enable after confirming the details, then run node tools/render.mjs.
export const showOneStoreBetaPlan = false;
export const betaFacts = [
  ['희망 일정', 'Proposed dates', '2027년 1월 12일–25일', 'January 12–25, 2027'],
  ['목표 플레이 기간', 'Playtime goal', '누적 7일 이상', 'At least 7 cumulative days'],
  ['보상 대상 신청 규모', 'Requested reward allocation', '최대 100명', 'Up to 100 participants'],
  ['유료 결제', 'Paid purchases', '베타 기간 비활성화 예정', 'To be disabled during the beta'],
];

export const gameplaySections = [
  ['덱 편성과 전투', 'Deck building & battle', '검·방패·활·대포·치유의 다섯 전투 유형을 조합해 여섯 장의 덱을 꾸립니다. 전위와 후위의 배치를 정하고, 퀸즈의 음성과 스킬 연출이 이어지는 턴제 전투에 도전합니다.', 'Build a six-card deck from sword, shield, bow, cannon and healing types. Place your Queens in the front or back row, then watch each turn unfold with character voices and illustrated skill cut-ins.'],
  ['소환과 성장', 'Summoning & progression', '새로운 퀸즈를 소환하고 성장시켜 메인 스테이지와 승급전에 도전합니다. 행운뽑기에서 보상을 얻고 도감에서 수집한 카드와 원화를 다시 감상할 수 있습니다.', 'Summon and develop your Queens, progress through the main stages and take on promotion battles. Try the lucky draw for rewards and revisit the cards you have collected in the codex.'],
  ['던전과 탐사', 'Dungeons & exploration', '던전에서는 성채의 탑 30층, 폭풍의 첨탑 40층, 월식의 왕좌 50층에 도전합니다. 탐사에서는 동료를 파견하고 귀환 후 보상을 받습니다.', 'The dungeon houses Citadel Tower (30 floors), Storm Spire (40 floors) and Eclipse Throne (50 floors). In Exploration, dispatch companions and collect rewards when they return.'],
];
export const readiness = [
  ['게임 QA', 'Gameplay QA', '일반 계정의 소환·성장·승급 보상 흐름을 자동 검사하고, Android 실기기에서 홈과 도감을 오갈 때의 메모리 사용량을 측정했습니다.', 'Automated checks cover summoning, growth and promotion rewards on standard accounts. Memory usage was measured on an Android device while moving between the home screen and the codex.'],
  ['난이도와 성장 밸런스', 'Difficulty & progression', '성장 구간과 세 탑 120개 층의 보상 중복 지급 방지를 검사했습니다. 베타에서는 스테이지별 체감 난이도와 성장 속도에 관한 의견을 수집할 계획입니다.', 'Checks cover progression and duplicate reward prevention across all 120 tower floors. The beta will gather feedback on difficulty by stage and the pace of character growth.'],
  ['서버 안정성', 'Server readiness', '클라우드 저장, 중복 로그인 제한, 점검 안내를 서버 자동 테스트로 확인했습니다. 베타 중에는 접속 및 저장 관련 제보를 받아 개선에 반영할 계획입니다.', 'Server tests cover cloud saves, concurrent login restrictions and maintenance notices. During the proposed beta, the studio plans to investigate player reports about connectivity and saves.'],
];
