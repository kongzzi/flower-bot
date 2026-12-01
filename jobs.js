// 남해 야생화·수목 정보 (api/chat.js가 읽는 파일)
// 칸 이름은 채용 공고용이지만 식물 정보로 쓴다.
//   name=식물 이름, title=학명·분류, duties=특징과 쓰임, requirements=자라는 환경·구별법,
//   location=남해에서 볼 수 있는 곳, employment=꽃·열매 시기, source=출처, checked=확인 날짜
module.exports = [
  {
    type: "야생화",
    name: "히어리",
    title: "학명 Corylopsis coreana, 한국특산식물",
    duties: "이른 봄에 개나리보다 앞서 노란 꽃을 피웁니다. 밀랍 같은 꽃잎에 까만 수술이 있고, 노란 꽃이 초롱처럼 매달립니다. 남해군은 히어리를 지역 대표 야생화로 내세워 2015년 보물섬 800리 히어리길 조성사업을 했습니다.",
    requirements: "한국특산식물이면서 보호종으로 알려져 있습니다.",
    location: "남해군 도로변과 곳곳의 군락, 신전리 신전숲 야생화 관광단지",
    employment: "이른 봄 (남해의 정확한 개화 기간은 확인하지 못함)",
    source: "https://www.mcst.go.kr/site/s_policy/comm/studentNews/studentNewsView.jsp?pSeq=4502",
    checked: "2026-12-02"
  },
  {
    type: "야생화",
    name: "갯메꽃",
    title: "학명 Calystegia soldanella, 메꽃과 여러해살이풀",
    duties: "잎이 두껍고 둥글며 콩팥 모양이고 윤기가 납니다. 연분홍색 깔때기(나팔) 모양 꽃이 핍니다.",
    requirements: "바닷가 모래땅에서 자랍니다. 메꽃과 비슷하지만 해안 모래땅에서 자라고 잎이 두꺼운 점이 다릅니다.",
    location: "남해군 두모마을 다랭이 꽃밭",
    employment: "5~6월 또는 여름 (자료마다 다르고, 우리나라 개화 시기는 확인하지 못함)",
    source: "https://www.mcst.go.kr/site/s_policy/comm/studentNews/studentNewsView.jsp?pSeq=4502 , https://www.rhs.org.uk/plants/143538/wd/details",
    checked: "2026-12-02"
  },
  {
    type: "야생화",
    name: "엉겅퀴",
    title: "학명 Cirsium japonicum var. maackii, 국화과 여러해살이풀",
    duties: "키는 50~100cm쯤 자라고 식물 전체에 흰 털이 있습니다. 잎 가장자리에 가시가 있어 찔리기 쉽습니다. 어린 순은 나물로 먹고 성숙한 것은 약으로 쓴다고 알려져 있습니다.",
    requirements: "가시가 없는 산비장이, 꽃송이가 하나만 크게 달리는 뻐꾹채와는 구별됩니다.",
    location: "남해군 신전리 신전숲 야생화 관광단지",
    employment: "꽃은 6~8월, 주로 자주색 (드물게 흰색)",
    source: "https://encykorea.aks.ac.kr/Article/E0036251 , https://www.mcst.go.kr/site/s_policy/comm/studentNews/studentNewsView.jsp?pSeq=4502",
    checked: "2026-12-02"
  },
  {
    type: "수목",
    name: "후박나무",
    title: "학명 Machilus thunbergii, 녹나무과 상록교목",
    duties: "높이 20m, 가슴높이 지름 1m쯤까지 자랍니다. 잎은 두껍고 가장자리가 밋밋하며 가지 끝에 모여 달립니다. 바람을 막는 방풍 목적으로 심기도 합니다.",
    requirements: "따뜻한 곳을 좋아하는 난지성 수목으로 울릉도와 남쪽 섬, 남부 해안에서 자랍니다. 어릴 때 그늘을 잘 견디고 옮겨 심기는 어렵다고 합니다.",
    location: "남해 미조리 상록수림(1962년 천연기념물 지정, 후박나무·육박나무·생달나무·감탕나무·식나무·사스레피나무 등), 물건리 방풍림",
    employment: "꽃은 5~6월에 피는 황록색, 열매는 둥글고 검은 자주색으로 익음 (익는 때는 자료마다 7월~8월 말로 다름)",
    source: "https://encykorea.aks.ac.kr/Article/E0065735 , https://encykorea.aks.ac.kr/Article/E0020003 , https://florakorea.myspecies.info/en/taxonomy/term/5396",
    checked: "2026-12-02"
  },
  {
    type: "수목",
    name: "팽나무",
    title: "학명 Celtis sinensis, 느릅나무과 낙엽교목",
    duties: "높이 20m, 지름 1m쯤까지 자랍니다. 잎은 달걀형이고 윗부분에만 톱니가 있습니다. 예부터 마을 숲과 방풍림으로 심어 왔고, 바닷가 마을의 당산나무는 대부분 팽나무입니다.",
    requirements: "바닷바람을 잘 견딥니다. 비슷한 풍게나무는 잎 전체에 톱니가 있어 구별됩니다.",
    location: "남해 물건리 방조어부림(1962년 12월 7일 천연기념물 제150호 지정)의 상층 수종 중 하나입니다. 이 숲에는 푸조나무, 상수리나무, 참느릅나무, 느티나무, 이팝나무 등도 자랍니다. 숲의 나무 수는 자료마다 다릅니다.",
    employment: "꽃은 5월, 열매는 지름 7~8mm로 10월경 익음",
    source: "https://encykorea.aks.ac.kr/Article/E0059813 , https://florakorea.myspecies.info/taxonomy/term/5735 , https://knnews.co.kr/news/articleView.php?idxno=1070404",
    checked: "2026-12-02"
  }
];
