const lineupData = {
  bibim: {
    name: "배홍동 비빔면",
    concept: "가장 익숙하지만 토핑에 따라 다양하게 변하는 매콤달콤 기본형",
    baseTags: ["매콤달콤", "대중적", "야식"],
    titleTone: ["매콤달콤", "기본기 탄탄", "대중픽"],
    nameSuffix: "비빔면형",
  },
  jjol: {
    name: "배홍동 쫄쫄면",
    concept: "쫄깃한 면 식감과 분식집 감성을 강조한 식감형",
    baseTags: ["쫄깃함", "분식감성", "식감중시"],
    titleTone: ["쫄깃폭발", "분식집 감성", "식감집중"],
    nameSuffix: "쫄쫄면형",
  },
  kal: {
    name: "배홍동 칼빔면",
    concept: "넓은 면의 씹는 맛과 고급 토핑이 어울리는 프리미엄 식사형",
    baseTags: ["넓은면", "프리미엄", "든든한한끼"],
    titleTone: ["프리미엄", "육향 진한", "묵직한"],
    nameSuffix: "칼빔면형",
  },
  mak: {
    name: "배홍동 막국수",
    concept: "시원하고 산뜻한 조합이 어울리는 계절 별미형",
    baseTags: ["시원함", "산뜻함", "채소조합"],
    titleTone: ["시원산뜻", "계절 별미", "채소 중심"],
    nameSuffix: "막국수형",
  },
};

const tagLabels = {
  spicy: "매운포인트",
  sweet: "매콤달콤",
  sour: "새콤밸런스",
  savory: "감칠맛",
  texture: "식감중시",
  fresh: "시원산뜻",
  protein: "든든한한끼",
  premium: "프리미엄조합",
  light: "가벼운식사",
  bold: "자극적조합",
  nutty: "고소한마무리",
  crunchy: "아삭한토핑",
};

const commonQuestions = [
  {
    id: "common_01",
    phase: "공통 취향 분석",
    text: "비빔면을 고를 때 가장 중요한 기준은?",
    options: [
      {
        label: "매콤한 양념",
        hint: "자극적인 소스 중심",
        scores: { lineup: { bibim: 2, jjol: 1 }, tags: { spicy: 2, bold: 1 } },
      },
      {
        label: "면의 식감",
        hint: "씹는 재미를 우선",
        scores: { lineup: { jjol: 2, kal: 2 }, tags: { texture: 2 } },
      },
      {
        label: "새콤달콤한 맛",
        hint: "산뜻한 밸런스를 선호",
        scores: { lineup: { bibim: 1, mak: 2 }, tags: { sweet: 1, sour: 2, fresh: 1 } },
      },
      {
        label: "든든한 한 끼 느낌",
        hint: "토핑과 포만감을 중시",
        scores: { lineup: { kal: 2, bibim: 1 }, tags: { protein: 2, savory: 1 } },
      },
      {
        label: "가장 무난한 조합이 좋아요",
        hint: "특정 기준보다 전체 밸런스",
        scores: { lineup: { bibim: 1, jjol: 1 }, tags: { light: 1 } },
      },
    ],
  },
  {
    id: "common_02",
    phase: "공통 취향 분석",
    text: "평소 선호하는 면 식감은?",
    options: [
      {
        label: "부드럽고 익숙한 면",
        hint: "기본형에 안정감",
        scores: { lineup: { bibim: 2 }, tags: { sweet: 1, light: 1 } },
      },
      {
        label: "탱글탱글하고 쫄깃한 면",
        hint: "탄력과 재미가 중요",
        scores: { lineup: { jjol: 3 }, tags: { texture: 2, crunchy: 1 } },
      },
      {
        label: "넓고 씹는 맛 있는 면",
        hint: "묵직한 존재감",
        scores: { lineup: { kal: 3 }, tags: { texture: 2, protein: 1, premium: 1 } },
      },
      {
        label: "메밀면처럼 산뜻한 면",
        hint: "차갑고 깔끔한 느낌",
        scores: { lineup: { mak: 3 }, tags: { fresh: 2, light: 1, sour: 1 } },
      },
    ],
  },
  {
    id: "common_03",
    phase: "공통 취향 분석",
    text: "오늘 먹고 싶은 분위기는?",
    options: [
      {
        label: "가볍고 익숙한 야식",
        hint: "편하게 즐기는 스타일",
        scores: { lineup: { bibim: 2 }, tags: { light: 2, sweet: 1 } },
      },
      {
        label: "씹는 재미가 강한 별미",
        hint: "식감 포인트가 핵심",
        scores: { lineup: { jjol: 2, kal: 1 }, tags: { texture: 2, crunchy: 1 } },
      },
      {
        label: "고기나 토핑을 올린 든든한 한 끼",
        hint: "식사 완성형을 원함",
        scores: { lineup: { kal: 2, bibim: 1 }, tags: { protein: 2, savory: 1 } },
      },
      {
        label: "시원하고 산뜻한 계절 음식",
        hint: "깔끔한 후반감 선호",
        scores: { lineup: { mak: 3 }, tags: { fresh: 2, sour: 1, light: 1 } },
      },
      {
        label: "상황에 따라 달라요",
        hint: "그때그때 끌리는 쪽이 다름",
        scores: { lineup: { bibim: 1, jjol: 1, mak: 1 }, tags: { light: 1, savory: 1 } },
      },
    ],
  },
  {
    id: "common_04",
    phase: "공통 취향 분석",
    text: "매운맛 선호도는?",
    options: [
      {
        label: "순한 편이 좋다",
        hint: "자극보다 균형",
        scores: { lineup: { mak: 1, bibim: 1 }, tags: { light: 1, fresh: 1 } },
      },
      {
        label: "적당히 매콤한 게 좋다",
        hint: "기본적인 매콤함",
        scores: { lineup: { bibim: 2, jjol: 1 }, tags: { spicy: 1, sweet: 1 } },
      },
      {
        label: "꽤 자극적인 게 좋다",
        hint: "강한 인상을 선호",
        scores: { lineup: { jjol: 2, kal: 1, bibim: 1 }, tags: { spicy: 2, bold: 2 } },
      },
      {
        label: "매운맛보다 새콤함이 좋다",
        hint: "산뜻한 자극이 좋음",
        scores: { lineup: { mak: 2, bibim: 1 }, tags: { sour: 2, fresh: 1 } },
      },
    ],
  },
  {
    id: "common_05",
    phase: "공통 취향 분석",
    text: "토핑을 올린다면 어떤 방향이 좋은가?",
    options: [
      {
        label: "간단하고 대중적인 조합",
        hint: "기본형 업그레이드",
        scores: { lineup: { bibim: 2 }, tags: { light: 1, sweet: 1 } },
      },
      {
        label: "식감이 살아있는 조합",
        hint: "아삭함과 탄력 중심",
        scores: { lineup: { jjol: 2, mak: 1 }, tags: { texture: 1, crunchy: 2 } },
      },
      {
        label: "고기/단백질이 들어간 조합",
        hint: "포만감을 높이고 싶음",
        scores: { lineup: { kal: 2, bibim: 1 }, tags: { protein: 2, savory: 1 } },
      },
      {
        label: "신선한 채소 중심 조합",
        hint: "가볍고 깔끔하게",
        scores: { lineup: { mak: 2 }, tags: { fresh: 2, light: 1, crunchy: 1 } },
      },
      {
        label: "추천에 맡길게요",
        hint: "특정 방향보다 균형이 중요",
        scores: { lineup: { bibim: 1, jjol: 1, kal: 1 }, tags: { light: 1, savory: 1 } },
      },
    ],
  },
  {
    id: "common_06",
    phase: "공통 취향 분석",
    text: "한 끼로 먹는다면 어느 정도 포만감을 원하나?",
    options: [
      {
        label: "가볍게 먹고 싶다",
        hint: "산뜻한 조합 선호",
        scores: { lineup: { mak: 2, bibim: 1 }, tags: { light: 2, fresh: 1 } },
      },
      {
        label: "보통이면 충분하다",
        hint: "균형형 조합",
        scores: { lineup: { bibim: 1, jjol: 1 }, tags: { sweet: 1, texture: 1 } },
      },
      {
        label: "든든해야 한다",
        hint: "식사 완성도가 중요",
        scores: { lineup: { kal: 2, bibim: 1 }, tags: { protein: 2, savory: 1 } },
      },
      {
        label: "특별식 느낌이면 좋다",
        hint: "평범하지 않은 한 끼",
        scores: { lineup: { kal: 2, mak: 1 }, tags: { premium: 2, bold: 1 } },
      },
      {
        label: "딱히 강한 선호는 없어요",
        hint: "부담 없는 밸런스형이면 충분",
        scores: { lineup: { bibim: 1, jjol: 1 }, tags: { light: 1 } },
      },
    ],
  },
  {
    id: "common_07",
    phase: "공통 취향 분석",
    text: "가장 끌리는 키워드는?",
    options: [
      {
        label: "매콤달콤",
        hint: "익숙하지만 강한 매력",
        scores: { lineup: { bibim: 2 }, tags: { spicy: 1, sweet: 2 } },
      },
      {
        label: "쫄깃탱글",
        hint: "식감이 주인공",
        scores: { lineup: { jjol: 3 }, tags: { texture: 2, crunchy: 1 } },
      },
      {
        label: "육향/고소함",
        hint: "묵직한 풍미를 선호",
        scores: { lineup: { kal: 2 }, tags: { savory: 2, nutty: 1, protein: 1 } },
      },
      {
        label: "시원산뜻",
        hint: "가볍고 계절감 있는 느낌",
        scores: { lineup: { mak: 3 }, tags: { fresh: 2, sour: 1, light: 1 } },
      },
    ],
  },
];

const toppingQuestions = {
  bibim: [
    {
      id: "bibim_01",
      phase: "비빔면 토핑 분석",
      text: "고기 토핑을 더한다면 어떤 느낌이 좋은가?",
      options: [
        {
          label: "고기 없이 기본형이 좋다",
          hint: "간단한 조합 선호",
          scores: { tags: { light: 2 }, toppings: { boiled_egg: 2, cucumber: 2, sesame_oil: 1 } },
        },
        {
          label: "삼겹살처럼 진한 고기",
          hint: "든든한 식사형",
          scores: { tags: { protein: 2, savory: 2, bold: 1 }, toppings: { pork_belly: 3, kim_powder: 1 } },
        },
        {
          label: "차돌박이처럼 고소한 고기",
          hint: "풍미형 토핑",
          scores: { tags: { protein: 2, nutty: 2, premium: 1 }, toppings: { beef_brisket: 3, sesame_oil: 1 } },
        },
        {
          label: "닭가슴살처럼 깔끔한 단백질",
          hint: "가벼운 단백질 보강",
          scores: { tags: { protein: 2, light: 1, fresh: 1 }, toppings: { chicken_breast: 3, cucumber: 1 } },
        },
        {
          label: "아직 잘 모르겠어요",
          hint: "고기보다 기본 조합에 가까운 방향",
          scores: { tags: { light: 1 }, toppings: { boiled_egg: 1, cucumber: 1, kim_powder: 1 } },
        },
      ],
    },
    {
      id: "bibim_02",
      phase: "비빔면 토핑 분석",
      text: "아삭한 채소를 더한다면?",
      options: [
        {
          label: "오이채가 가장 좋다",
          hint: "기본적으로 잘 어울림",
          scores: { tags: { crunchy: 2, fresh: 1 }, toppings: { cucumber: 3, cabbage: 1 } },
        },
        {
          label: "배채처럼 달콤하게",
          hint: "상큼한 단맛 보강",
          scores: { tags: { sweet: 1, fresh: 2 }, toppings: { pear: 3, cucumber: 1 } },
        },
        {
          label: "양배추채처럼 가볍게",
          hint: "부담 없는 식감",
          scores: { tags: { crunchy: 2, light: 1 }, toppings: { cabbage: 3, perilla: 1 } },
        },
        {
          label: "채소는 많이 필요 없다",
          hint: "메인 토핑 중심",
          scores: { tags: { savory: 1 }, toppings: { kim_powder: 1, sesame_oil: 1 } },
        },
      ],
    },
    {
      id: "bibim_03",
      phase: "비빔면 토핑 분석",
      text: "고소한 풍미를 더할 때 가장 끌리는 것은?",
      options: [
        {
          label: "김가루",
          hint: "대중적인 마무리",
          scores: { tags: { nutty: 1 }, toppings: { kim_powder: 3 } },
        },
        {
          label: "참기름",
          hint: "향으로 마무리",
          scores: { tags: { nutty: 2 }, toppings: { sesame_oil: 3 } },
        },
        {
          label: "치즈",
          hint: "부드럽고 진한 맛",
          scores: { tags: { savory: 2, bold: 1 }, toppings: { cheese: 3, corn: 1 } },
        },
        {
          label: "마요네즈 소량",
          hint: "편의점 감성 보강",
          scores: { tags: { savory: 1, sweet: 1 }, toppings: { mayo: 3, kim_powder: 1 } },
        },
      ],
    },
    {
      id: "bibim_04",
      phase: "비빔면 토핑 분석",
      text: "매운맛을 더 올리고 싶은가?",
      options: [
        {
          label: "기본 매운맛이면 충분하다",
          hint: "균형 유지",
          scores: { toppings: { boiled_egg: 1, half_egg: 1 } },
        },
        {
          label: "청양고추로 자극을 더하고 싶다",
          hint: "매운 포인트 강화",
          scores: { tags: { spicy: 2, bold: 2 }, toppings: { cheongyang: 3 } },
        },
        {
          label: "달걀로 밸런스를 맞추고 싶다",
          hint: "매운맛을 부드럽게",
          scores: { tags: { savory: 1 }, toppings: { boiled_egg: 2, half_egg: 2 } },
        },
        {
          label: "튀김가루로 식감 중심이 좋다",
          hint: "매운맛보다 질감 변화",
          scores: { tags: { crunchy: 2 }, toppings: { tempura_bits: 3 } },
        },
      ],
    },
    {
      id: "bibim_05",
      phase: "비빔면 토핑 분석",
      text: "술안주 느낌을 더한다면?",
      options: [
        {
          label: "그런 느낌은 필요 없다",
          hint: "식사형으로 유지",
          scores: { tags: { light: 1 }, toppings: { boiled_egg: 1 } },
        },
        {
          label: "군만두가 끌린다",
          hint: "분식 사이드 느낌",
          scores: { tags: { bold: 1 }, toppings: { fried_dumpling: 3 } },
        },
        {
          label: "골뱅이처럼 확실한 안주형",
          hint: "특별 조합 선호",
          scores: { tags: { premium: 2, bold: 1 }, toppings: { whelk: 3, pear: 1 } },
        },
        {
          label: "차돌이나 삼겹이 있으면 충분하다",
          hint: "고기 자체가 메인",
          scores: { tags: { protein: 1 }, toppings: { pork_belly: 1, beef_brisket: 1 } },
        },
      ],
    },
    {
      id: "bibim_06",
      phase: "비빔면 토핑 분석",
      text: "간단한 조합과 특별한 조합 중 무엇이 더 좋은가?",
      options: [
        {
          label: "누구나 좋아할 간단한 조합",
          hint: "안정적인 구성",
          scores: {
            tags: { light: 1, sweet: 1 },
            toppings: { boiled_egg: 2, cucumber: 2, kim_powder: 2, sesame_oil: 1 },
          },
        },
        {
          label: "약간의 변주가 있는 조합",
          hint: "기본형에 포인트 추가",
          scores: { tags: { savory: 1 }, toppings: { half_egg: 2, perilla: 2, corn: 2 } },
        },
        {
          label: "고기 중심의 완성형 조합",
          hint: "한 끼 식사로 확장",
          scores: { tags: { protein: 2 }, toppings: { pork_belly: 2, beef_brisket: 2, cucumber: 1 } },
        },
        {
          label: "한 번쯤 해볼 특별 조합",
          hint: "강한 포인트가 있는 조합",
          scores: { tags: { premium: 2 }, toppings: { whelk: 2, cheese: 2, tempura_bits: 1 } },
        },
      ],
    },
  ],
  jjol: [
    {
      id: "jjol_01",
      phase: "쫄쫄면 토핑 분석",
      text: "아삭함을 더할 때 가장 잘 어울리는 재료는?",
      options: [
        {
          label: "오이채",
          hint: "시원한 기본형",
          scores: { tags: { crunchy: 2, fresh: 1 }, toppings: { cucumber: 3 } },
        },
        {
          label: "콩나물",
          hint: "분식집 감성 강화",
          scores: { tags: { crunchy: 2, savory: 1 }, toppings: { bean_sprouts: 3 } },
        },
        {
          label: "양배추채",
          hint: "부드러운 아삭함",
          scores: { tags: { crunchy: 2 }, toppings: { cabbage: 3 } },
        },
        {
          label: "당근채",
          hint: "선명한 식감 포인트",
          scores: { tags: { fresh: 1, crunchy: 1 }, toppings: { carrot: 3 } },
        },
      ],
    },
    {
      id: "jjol_02",
      phase: "쫄쫄면 토핑 분석",
      text: "쫄깃함을 더할 수 있다면?",
      options: [
        {
          label: "쫄깃한 어묵",
          hint: "면과 식감 결 맞추기",
          scores: { tags: { texture: 2, savory: 1 }, toppings: { fish_cake: 3 } },
        },
        {
          label: "떡갈비",
          hint: "씹는 맛과 단맛 보강",
          scores: { tags: { protein: 1, savory: 2 }, toppings: { tteok_galbi: 3 } },
        },
        {
          label: "비엔나소시지",
          hint: "분식집 감성 극대화",
          scores: { tags: { bold: 1, sweet: 1 }, toppings: { vienna: 3 } },
        },
        {
          label: "면 자체 식감이면 충분하다",
          hint: "채소로 균형",
          scores: { tags: { light: 1 }, toppings: { boiled_egg: 1, cucumber: 1 } },
        },
        {
          label: "추천에 맡길게요",
          hint: "쫄깃함은 살리고 조합은 무난하게",
          scores: { tags: { texture: 1 }, toppings: { fish_cake: 1, boiled_egg: 1, cucumber: 1 } },
        },
      ],
    },
    {
      id: "jjol_03",
      phase: "쫄쫄면 토핑 분석",
      text: "튀김류를 곁들인다면?",
      options: [
        {
          label: "군만두",
          hint: "익숙한 사이드",
          scores: { tags: { bold: 1 }, toppings: { fried_dumpling: 3 } },
        },
        {
          label: "튀김만두",
          hint: "식감 폭발형",
          scores: { tags: { crunchy: 2, bold: 1 }, toppings: { crispy_dumpling: 3 } },
        },
        {
          label: "납작만두",
          hint: "분식집 스타일 강화",
          scores: { tags: { crunchy: 2 }, toppings: { flat_dumpling: 3 } },
        },
        {
          label: "튀김 없이 깔끔하게",
          hint: "면과 채소 중심",
          scores: { tags: { light: 1, fresh: 1 }, toppings: { kim_powder: 1, sesame: 1 } },
        },
      ],
    },
    {
      id: "jjol_04",
      phase: "쫄쫄면 토핑 분석",
      text: "분식집 스타일을 얼마나 원하나?",
      options: [
        {
          label: "아주 강하게 원한다",
          hint: "친숙한 분식 감성",
          scores: {
            tags: { bold: 2, savory: 1 },
            toppings: { fish_cake: 2, vienna: 2, flat_dumpling: 1 },
          },
        },
        {
          label: "적당히만 있으면 좋다",
          hint: "기본형과 균형",
          scores: { tags: { texture: 1 }, toppings: { boiled_egg: 2, kim_powder: 1 } },
        },
        {
          label: "채소 위주로 깔끔했으면 좋다",
          hint: "가벼운 맛 선호",
          scores: { tags: { fresh: 1, light: 1 }, toppings: { cucumber: 2, cabbage: 2 } },
        },
        {
          label: "고기 토핑으로 업그레이드하고 싶다",
          hint: "간식보다 식사형",
          scores: { tags: { protein: 2 }, toppings: { chicken_tender: 3, tteok_galbi: 1 } },
        },
      ],
    },
    {
      id: "jjol_05",
      phase: "쫄쫄면 토핑 분석",
      text: "매운맛과 새콤함 중 무엇을 더 원하나?",
      options: [
        {
          label: "매운맛을 더 원한다",
          hint: "자극적인 마무리",
          scores: { tags: { spicy: 2, bold: 1 }, toppings: { cheongyang: 3 } },
        },
        {
          label: "새콤함이 더 좋다",
          hint: "깔끔한 자극",
          scores: { tags: { sour: 2, fresh: 1 }, toppings: { radish_pickle: 3, cucumber: 1 } },
        },
        {
          label: "둘 다 균형 있게",
          hint: "만두와 채소 모두 살림",
          scores: { tags: { spicy: 1, sour: 1 }, toppings: { cheongyang: 1, cucumber: 1, radish_pickle: 1 } },
        },
        {
          label: "고소한 마무리가 더 중요하다",
          hint: "강한 자극보다 밸런스",
          scores: { tags: { nutty: 2 }, toppings: { sesame: 3, kim_powder: 2 } },
        },
      ],
    },
    {
      id: "jjol_06",
      phase: "쫄쫄면 토핑 분석",
      text: "든든한 간식형과 식사형 중 무엇에 더 가깝게 만들까?",
      options: [
        {
          label: "간식처럼 가볍게",
          hint: "분식집 사이드 조합",
          scores: { tags: { light: 2 }, toppings: { boiled_egg: 2, cucumber: 1 } },
        },
        {
          label: "간식이지만 씹는 재미는 강하게",
          hint: "식감 극대화",
          scores: { tags: { texture: 2 }, toppings: { crispy_dumpling: 2, fish_cake: 2 } },
        },
        {
          label: "식사로 충분히 든든하게",
          hint: "메인 토핑 필요",
          scores: { tags: { protein: 2 }, toppings: { chicken_tender: 3, tteok_galbi: 2 } },
        },
        {
          label: "특이한 분식집 시그니처처럼",
          hint: "한 번 더 기억나는 조합",
          scores: { tags: { premium: 1, bold: 1 }, toppings: { flat_dumpling: 2, vienna: 2, tempura_bits: 1 } },
        },
      ],
    },
  ],
  kal: [
    {
      id: "kal_01",
      phase: "칼빔면 토핑 분석",
      text: "프리미엄 고기 토핑을 올린다면 무엇이 가장 끌리는가?",
      options: [
        {
          label: "육회",
          hint: "가장 강한 존재감",
          scores: { tags: { premium: 3, protein: 1 }, toppings: { yukhoe: 4, egg_yolk: 1 } },
        },
        {
          label: "차돌박이",
          hint: "고소한 육향 강화",
          scores: { tags: { protein: 2, nutty: 1 }, toppings: { beef_brisket: 3, sesame_oil: 1 } },
        },
        {
          label: "불고기",
          hint: "익숙한 프리미엄형",
          scores: { tags: { savory: 2, protein: 2 }, toppings: { bulgogi: 3 } },
        },
        {
          label: "수육",
          hint: "무게감 있는 담백함",
          scores: { tags: { protein: 2, savory: 1 }, toppings: { suyuk: 3, radish_sprouts: 1 } },
        },
      ],
    },
    {
      id: "kal_02",
      phase: "칼빔면 토핑 분석",
      text: "육회 같은 특별한 조합을 받아들일 수 있는가?",
      options: [
        {
          label: "아주 좋다",
          hint: "시그니처 조합 선호",
          scores: { tags: { premium: 2 }, toppings: { yukhoe: 3, egg_yolk: 2 } },
        },
        {
          label: "상황에 따라 가능하다",
          hint: "특별하지만 과하지 않게",
          scores: { tags: { premium: 1 }, toppings: { beef_brisket: 1, yukhoe: 1, pear: 1 } },
        },
        {
          label: "익숙한 고기 토핑이 좋다",
          hint: "안정적인 방향",
          scores: { tags: { savory: 1 }, toppings: { bulgogi: 2, suyuk: 2 } },
        },
        {
          label: "고기보다 채소 균형이 중요하다",
          hint: "묵직함 조절 선호",
          scores: { tags: { fresh: 1, light: 1 }, toppings: { pear: 2, radish_sprouts: 2, perilla: 1 } },
        },
      ],
    },
    {
      id: "kal_03",
      phase: "칼빔면 토핑 분석",
      text: "넓은 면과 어울리는 묵직한 토핑을 원하나?",
      options: [
        {
          label: "확실히 묵직해야 한다",
          hint: "식사형 완성",
          scores: { tags: { protein: 2, savory: 1 }, toppings: { bulgogi: 2, suyuk: 2, mushroom: 1 } },
        },
        {
          label: "묵직하되 채소가 꼭 필요하다",
          hint: "균형 있는 완성형",
          scores: { tags: { protein: 1, fresh: 1 }, toppings: { pear: 2, perilla: 2, bean_sprouts: 1 } },
        },
        {
          label: "오히려 깔끔한 쪽이 좋다",
          hint: "무게감 최소화",
          scores: { tags: { light: 1, fresh: 1 }, toppings: { radish_sprouts: 2, cucumber: 2 } },
        },
        {
          label: "고기보다 계란과 향 재료가 좋다",
          hint: "풍미 중심 구성",
          scores: { tags: { nutty: 1 }, toppings: { half_egg: 2, egg_yolk: 2, garlic_chips: 1 } },
        },
        {
          label: "상황에 따라 달라요",
          hint: "너무 무겁지 않은 쪽이면 좋음",
          scores: { tags: { savory: 1, light: 1 }, toppings: { beef_brisket: 1, pear: 1, half_egg: 1 } },
        },
      ],
    },
    {
      id: "kal_04",
      phase: "칼빔면 토핑 분석",
      text: "고소한 기름 풍미를 더한다면?",
      options: [
        {
          label: "참기름이 좋다",
          hint: "무난하고 익숙한 향",
          scores: { tags: { nutty: 2 }, toppings: { sesame_oil: 3 } },
        },
        {
          label: "들기름이 더 고급스럽다",
          hint: "프리미엄 마무리",
          scores: { tags: { nutty: 2, premium: 1 }, toppings: { perilla_oil: 3 } },
        },
        {
          label: "마늘칩처럼 향이 살아야 한다",
          hint: "자극적 풍미 포인트",
          scores: { tags: { bold: 1, savory: 1 }, toppings: { garlic_chips: 3 } },
        },
        {
          label: "기름보다는 채소가 더 중요하다",
          hint: "느끼함 방지 우선",
          scores: { tags: { fresh: 1 }, toppings: { radish_sprouts: 2, perilla: 1 } },
        },
      ],
    },
    {
      id: "kal_05",
      phase: "칼빔면 토핑 분석",
      text: "한 끼 식사형 조합을 얼마나 강하게 원하나?",
      options: [
        {
          label: "한 끼 메인으로 충분해야 한다",
          hint: "포만감 우선",
          scores: { tags: { protein: 2 }, toppings: { beef_brisket: 2, bulgogi: 2, suyuk: 2 } },
        },
        {
          label: "든든하지만 과하지 않게",
          hint: "고기와 채소 균형",
          scores: { tags: { protein: 1, fresh: 1 }, toppings: { chicken_breast: 2, pear: 2, perilla: 1 } },
        },
        {
          label: "특별식 느낌이 더 중요하다",
          hint: "평소와 다른 조합",
          scores: { tags: { premium: 2 }, toppings: { yukhoe: 2, egg_yolk: 1, garlic_chips: 1 } },
        },
        {
          label: "식감과 마무리 향이 중요하다",
          hint: "면의 존재감 살리기",
          scores: { tags: { texture: 1, nutty: 1 }, toppings: { mushroom: 2, sesame_oil: 1, sesame_salt: 2 } },
        },
      ],
    },
    {
      id: "kal_06",
      phase: "칼빔면 토핑 분석",
      text: "깔끔한 조합과 진한 조합 중 무엇이 더 좋은가?",
      options: [
        {
          label: "깔끔한 조합",
          hint: "채소와 향 중심",
          scores: { tags: { fresh: 2, light: 1 }, toppings: { pear: 2, radish_sprouts: 2, perilla: 2 } },
        },
        {
          label: "깔끔하지만 육향은 있어야 한다",
          hint: "균형형 프리미엄",
          scores: { tags: { savory: 1, fresh: 1 }, toppings: { beef_brisket: 1, pear: 1, perilla: 1, egg_yolk: 1 } },
        },
        {
          label: "진한 고기 조합",
          hint: "묵직한 존재감",
          scores: { tags: { savory: 2, bold: 1 }, toppings: { bulgogi: 2, suyuk: 1, mushroom: 1 } },
        },
        {
          label: "특별하고 임팩트 있는 조합",
          hint: "발표장에서 눈에 띄게",
          scores: { tags: { premium: 2, bold: 1 }, toppings: { yukhoe: 2, garlic_chips: 2, egg_yolk: 1 } },
        },
      ],
    },
  ],
  mak: [
    {
      id: "mak_01",
      phase: "막국수 토핑 분석",
      text: "시원한 조합을 만든다면 어떤 느낌이 좋은가?",
      options: [
        {
          label: "배채와 오이채가 듬뿍",
          hint: "대표적인 산뜻함",
          scores: { tags: { fresh: 2, crunchy: 1 }, toppings: { pear: 3, cucumber: 3 } },
        },
        {
          label: "동치미 느낌처럼 더 시원하게",
          hint: "계절 별미 분위기",
          scores: { tags: { fresh: 2, sour: 1 }, toppings: { dongchimi: 3, radish_pickle: 1 } },
        },
        {
          label: "열무김치로 개운하게",
          hint: "한식 감성 강화",
          scores: { tags: { fresh: 1, sour: 1 }, toppings: { yeolmu: 3 } },
        },
        {
          label: "시원함보다 고소함이 중요하다",
          hint: "차분한 마무리 선호",
          scores: { tags: { nutty: 2 }, toppings: { perilla_oil: 2, sesame: 2 } },
        },
      ],
    },
    {
      id: "mak_02",
      phase: "막국수 토핑 분석",
      text: "채소 중심 조합을 얼마나 원하나?",
      options: [
        {
          label: "채소가 주인공이어야 한다",
          hint: "가벼운 식감 중심",
          scores: {
            tags: { fresh: 2, light: 2, crunchy: 1 },
            toppings: { baby_leaf: 3, cucumber: 2, pear: 2, radish_sprouts: 1 },
          },
        },
        {
          label: "채소는 많되 단백질도 조금",
          hint: "균형형 식사",
          scores: { tags: { fresh: 1, protein: 1 }, toppings: { chicken_slice: 2, cucumber: 1, pear: 1 } },
        },
        {
          label: "채소는 보조 정도면 충분하다",
          hint: "메인 토핑 존재감 중시",
          scores: { tags: { protein: 1 }, toppings: { suyuk: 1, chicken_slice: 1 } },
        },
        {
          label: "채소보다 깔끔한 장식만 있으면 된다",
          hint: "단정한 플레이팅 선호",
          scores: { tags: { premium: 1 }, toppings: { radish_sprouts: 2, sesame: 1 } },
        },
      ],
    },
    {
      id: "mak_03",
      phase: "막국수 토핑 분석",
      text: "단백질 토핑이 있다면 어떤 쪽이 좋은가?",
      options: [
        {
          label: "수육",
          hint: "전통적인 든든함",
          scores: { tags: { protein: 2, savory: 1 }, toppings: { suyuk: 3 } },
        },
        {
          label: "닭가슴살",
          hint: "깔끔한 담백함",
          scores: { tags: { protein: 2, light: 1 }, toppings: { chicken_breast: 3 } },
        },
        {
          label: "닭가슴살 슬라이스",
          hint: "차갑고 정돈된 느낌",
          scores: { tags: { protein: 1, fresh: 1 }, toppings: { chicken_slice: 3 } },
        },
        {
          label: "단백질보다 채소가 더 중요하다",
          hint: "산뜻함을 우선",
          scores: { tags: { light: 1, fresh: 1 }, toppings: { boiled_egg: 1, cucumber: 1 } },
        },
        {
          label: "딱히 강한 선호는 없어요",
          hint: "시원한 밸런스만 있으면 충분",
          scores: { tags: { light: 1 }, toppings: { cucumber: 1, pear: 1, sesame: 1 } },
        },
      ],
    },
    {
      id: "mak_04",
      phase: "막국수 토핑 분석",
      text: "들기름/참깨처럼 고소한 방향을 더할까?",
      options: [
        {
          label: "들기름이 좋다",
          hint: "풍미를 길게 남김",
          scores: { tags: { nutty: 2, premium: 1 }, toppings: { perilla_oil: 3 } },
        },
        {
          label: "참깨가 좋다",
          hint: "가볍게 향 보완",
          scores: { tags: { nutty: 2 }, toppings: { sesame: 3 } },
        },
        {
          label: "둘 다 조금씩 있으면 좋다",
          hint: "막국수다운 마무리",
          scores: { tags: { nutty: 2 }, toppings: { sesame: 2, perilla_oil: 2 } },
        },
        {
          label: "고소함보다 새콤함이 우선이다",
          hint: "후반감은 가볍게",
          scores: { tags: { sour: 1, fresh: 1 }, toppings: { mustard: 2, radish_pickle: 1 } },
        },
      ],
    },
    {
      id: "mak_05",
      phase: "막국수 토핑 분석",
      text: "새콤함을 얼마나 강화하고 싶은가?",
      options: [
        {
          label: "기본만으로 충분하다",
          hint: "과한 산미는 부담",
          scores: { tags: { light: 1 }, toppings: { boiled_egg: 1 } },
        },
        {
          label: "무절임으로 가볍게 더한다",
          hint: "깔끔한 산미 추가",
          scores: { tags: { sour: 2, fresh: 1 }, toppings: { radish_pickle: 3 } },
        },
        {
          label: "겨자소스를 소량 곁들인다",
          hint: "코끝이 살아나는 느낌",
          scores: { tags: { sour: 1, bold: 1 }, toppings: { mustard: 3 } },
        },
        {
          label: "토마토처럼 산뜻한 변주가 좋다",
          hint: "채소 기반의 상큼함",
          scores: { tags: { fresh: 2, premium: 1 }, toppings: { tomato: 3, baby_leaf: 1 } },
        },
      ],
    },
    {
      id: "mak_06",
      phase: "막국수 토핑 분석",
      text: "가벼운 식사와 든든한 식사 중 무엇에 더 가깝게 만들까?",
      options: [
        {
          label: "가벼운 식사",
          hint: "채소와 시원함 우선",
          scores: { tags: { light: 2, fresh: 1 }, toppings: { cucumber: 2, pear: 2, baby_leaf: 1 } },
        },
        {
          label: "가볍지만 단백질은 조금",
          hint: "균형형 한 끼",
          scores: { tags: { light: 1, protein: 1 }, toppings: { chicken_slice: 2, boiled_egg: 2 } },
        },
        {
          label: "든든한 식사",
          hint: "고기 토핑 포함",
          scores: { tags: { protein: 2, savory: 1 }, toppings: { suyuk: 2, chicken_breast: 2, yeolmu: 1 } },
        },
        {
          label: "특별한 막국수 한 그릇",
          hint: "인상적인 플레이팅",
          scores: { tags: { premium: 2 }, toppings: { naengchae_jokbal: 3, dongchimi: 1, radish_sprouts: 1 } },
        },
      ],
    },
  ],
};

const toppingData = {
  bibim: [
    { id: "boiled_egg", name: "삶은 달걀", category: "finish", role: "finish", tags: ["savory", "light"], description: "기본 비빔면에 가장 안정적으로 어울리는 토핑" },
    { id: "half_egg", name: "반숙란", category: "finish", role: "finish", tags: ["savory", "premium"], description: "소스의 매운맛을 부드럽게 잡아주는 반숙형 토핑" },
    { id: "pork_belly", name: "삼겹살", category: "protein", role: "main", tags: ["protein", "bold", "savory"], description: "매콤달콤한 소스와 잘 맞는 든든한 고기 토핑" },
    { id: "beef_brisket", name: "차돌박이", category: "premium", role: "main", tags: ["protein", "nutty", "premium"], description: "고소한 풍미를 강화하는 프리미엄 고기 토핑" },
    { id: "cucumber", name: "오이채", category: "vegetable", role: "support", tags: ["fresh", "crunchy"], description: "느끼함을 잡아주는 대표적인 채소 토핑" },
    { id: "perilla", name: "깻잎", category: "fresh", role: "support", tags: ["fresh", "savory"], description: "향으로 조합을 또렷하게 만드는 재료" },
    { id: "kim_powder", name: "김가루", category: "finish", role: "finish", tags: ["nutty", "savory"], description: "대중적인 비빔면 마무리 토핑" },
    { id: "sesame_oil", name: "참기름", category: "nutty", role: "finish", tags: ["nutty"], description: "고소한 향을 마지막에 더해주는 마무리 오일" },
    { id: "fried_dumpling", name: "군만두", category: "side", role: "special", tags: ["bold", "savory"], description: "분식집 감성과 식사 만족감을 높이는 사이드형 토핑" },
    { id: "chicken_breast", name: "닭가슴살", category: "protein", role: "main", tags: ["protein", "light"], description: "깔끔한 단백질형 조합을 만들 때 적합한 토핑" },
    { id: "corn", name: "콘옥수수", category: "vegetable", role: "support", tags: ["sweet"], description: "달콤한 포인트를 더하는 보조 토핑" },
    { id: "cheese", name: "치즈", category: "premium", role: "special", tags: ["savory", "bold"], description: "진하고 부드러운 풍미를 추가하는 토핑" },
    { id: "cheongyang", name: "청양고추", category: "spicy", role: "special", tags: ["spicy", "bold"], description: "매운맛을 한 단계 끌어올리는 토핑" },
    { id: "whelk", name: "골뱅이", category: "premium", role: "main", tags: ["premium", "bold"], description: "안주형 조합으로 강한 인상을 주는 토핑" },
    { id: "pear", name: "배채", category: "fresh", role: "support", tags: ["fresh", "sweet"], description: "상큼한 단맛과 시원한 식감을 더해주는 재료" },
    { id: "cabbage", name: "양배추채", category: "crunchy", role: "support", tags: ["crunchy", "light"], description: "가볍고 아삭한 질감을 더하는 채소" },
    { id: "mayo", name: "마요네즈 소량", category: "finish", role: "special", tags: ["savory", "sweet"], description: "편안한 감칠맛을 보강하는 소량 마무리" },
    { id: "tempura_bits", name: "튀김가루", category: "crunchy", role: "special", tags: ["crunchy", "bold"], description: "바삭한 질감 대비를 만들어주는 토핑" },
  ],
  jjol: [
    { id: "boiled_egg", name: "삶은 달걀", category: "finish", role: "finish", tags: ["savory", "light"], description: "쫄쫄면의 매운맛을 안정적으로 잡아주는 토핑" },
    { id: "cucumber", name: "오이채", category: "vegetable", role: "support", tags: ["fresh", "crunchy"], description: "시원한 질감을 더하는 기본 채소 토핑" },
    { id: "bean_sprouts", name: "콩나물", category: "crunchy", role: "support", tags: ["crunchy", "fresh"], description: "아삭함과 분식집 감성을 살리는 재료" },
    { id: "cabbage", name: "양배추채", category: "crunchy", role: "support", tags: ["crunchy", "light"], description: "식감과 볼륨을 동시에 더하는 채소" },
    { id: "carrot", name: "당근채", category: "fresh", role: "support", tags: ["fresh", "crunchy"], description: "색감과 산뜻함을 더하는 토핑" },
    { id: "perilla", name: "깻잎", category: "fresh", role: "support", tags: ["fresh", "savory"], description: "쫄쫄면의 양념 향을 또렷하게 살리는 재료" },
    { id: "kim_powder", name: "김가루", category: "finish", role: "finish", tags: ["nutty", "savory"], description: "무난한 마무리에 적합한 토핑" },
    { id: "fried_dumpling", name: "군만두", category: "side", role: "special", tags: ["bold", "savory"], description: "익숙한 분식집 사이드 토핑" },
    { id: "crispy_dumpling", name: "튀김만두", category: "side", role: "special", tags: ["crunchy", "bold"], description: "식감 중심 조합에 잘 맞는 바삭 토핑" },
    { id: "tteok_galbi", name: "떡갈비", category: "protein", role: "main", tags: ["protein", "savory"], description: "달콤한 육향을 더하는 식사형 토핑" },
    { id: "chicken_tender", name: "치킨텐더", category: "protein", role: "main", tags: ["protein", "bold"], description: "분식 감성과 포만감을 동시에 높이는 토핑" },
    { id: "fish_cake", name: "쫄깃한 어묵", category: "protein", role: "main", tags: ["texture", "savory"], description: "면과 함께 쫄깃한 식감을 맞추는 토핑" },
    { id: "cheongyang", name: "청양고추", category: "spicy", role: "special", tags: ["spicy", "bold"], description: "매운맛을 또렷하게 끌어올리는 재료" },
    { id: "sesame", name: "참깨", category: "nutty", role: "finish", tags: ["nutty"], description: "고소한 마무리를 만드는 기본 토핑" },
    { id: "radish_pickle", name: "단무지채", category: "fresh", role: "support", tags: ["sour", "fresh"], description: "새콤한 포인트와 아삭함을 더하는 토핑" },
    { id: "tempura_bits", name: "튀김가루", category: "crunchy", role: "special", tags: ["crunchy"], description: "식감 대비를 높이는 바삭한 마무리" },
    { id: "flat_dumpling", name: "납작만두", category: "side", role: "special", tags: ["crunchy", "premium"], description: "분식집 시그니처 같은 존재감을 주는 사이드" },
    { id: "vienna", name: "비엔나소시지", category: "protein", role: "main", tags: ["bold", "sweet"], description: "레트로한 분식집 감성을 만드는 토핑" },
  ],
  kal: [
    { id: "yukhoe", name: "육회", category: "premium", role: "main", tags: ["premium", "protein"], description: "칼빔면을 시그니처 한 끼로 만들어주는 대표 토핑" },
    { id: "beef_brisket", name: "차돌박이", category: "protein", role: "main", tags: ["protein", "nutty"], description: "고소한 육향이 넓은 면과 잘 어울리는 토핑" },
    { id: "bulgogi", name: "불고기", category: "protein", role: "main", tags: ["protein", "savory"], description: "익숙한 프리미엄 식사형 조합을 만드는 재료" },
    { id: "suyuk", name: "수육", category: "protein", role: "main", tags: ["protein", "savory"], description: "묵직하지만 담백한 식사형 토핑" },
    { id: "chicken_breast", name: "닭가슴살", category: "protein", role: "main", tags: ["protein", "light"], description: "가볍게 단백질을 보강하는 토핑" },
    { id: "half_egg", name: "반숙란", category: "finish", role: "finish", tags: ["savory", "premium"], description: "진한 소스를 부드럽게 잡아주는 마무리" },
    { id: "perilla", name: "깻잎", category: "fresh", role: "support", tags: ["fresh", "savory"], description: "무거운 고기 토핑에 향의 대비를 주는 재료" },
    { id: "cucumber", name: "오이채", category: "vegetable", role: "support", tags: ["fresh", "crunchy"], description: "식감과 시원함을 더하는 채소 토핑" },
    { id: "pear", name: "배채", category: "fresh", role: "support", tags: ["fresh", "sweet"], description: "육향을 산뜻하게 정리해주는 달콤한 채소 토핑" },
    { id: "radish_sprouts", name: "무순", category: "fresh", role: "support", tags: ["fresh"], description: "프리미엄 플레이팅에 어울리는 가벼운 향채" },
    { id: "kim_powder", name: "김가루", category: "finish", role: "finish", tags: ["savory", "nutty"], description: "익숙한 감칠맛을 더하는 기본 토핑" },
    { id: "sesame_oil", name: "참기름", category: "nutty", role: "finish", tags: ["nutty"], description: "향을 짧고 분명하게 남기는 오일" },
    { id: "perilla_oil", name: "들기름", category: "nutty", role: "finish", tags: ["nutty", "premium"], description: "칼빔면에 깊은 고소함을 더하는 마무리 오일" },
    { id: "garlic_chips", name: "마늘칩", category: "finish", role: "special", tags: ["bold", "savory"], description: "강한 향과 바삭함을 더하는 포인트 토핑" },
    { id: "cheongyang", name: "청양고추", category: "spicy", role: "special", tags: ["spicy", "bold"], description: "진한 조합에 매운 인상을 더하는 재료" },
    { id: "mushroom", name: "구운 버섯", category: "savory", role: "support", tags: ["savory", "texture"], description: "고기 없이도 묵직한 식감을 더하는 토핑" },
    { id: "bean_sprouts", name: "숙주", category: "crunchy", role: "support", tags: ["crunchy", "fresh"], description: "넓은 면에 아삭한 대비를 만드는 재료" },
    { id: "green_onion", name: "파채", category: "fresh", role: "support", tags: ["fresh", "savory"], description: "육향과 함께 먹기 좋은 향채 토핑" },
    { id: "egg_yolk", name: "계란노른자", category: "premium", role: "special", tags: ["premium", "savory"], description: "비주얼과 농도를 동시에 올려주는 토핑" },
    { id: "sesame_salt", name: "깨소금", category: "nutty", role: "finish", tags: ["nutty"], description: "깔끔하고 담백한 고소함을 더하는 마무리" },
  ],
  mak: [
    { id: "suyuk", name: "수육", category: "protein", role: "main", tags: ["protein", "savory"], description: "막국수에 든든함을 더하는 전통적인 고기 토핑" },
    { id: "chicken_breast", name: "닭가슴살", category: "protein", role: "main", tags: ["protein", "light"], description: "가볍고 담백한 단백질 토핑" },
    { id: "cucumber", name: "오이채", category: "vegetable", role: "support", tags: ["fresh", "crunchy"], description: "시원한 막국수 조합의 핵심 채소" },
    { id: "pear", name: "배채", category: "fresh", role: "support", tags: ["fresh", "sweet"], description: "상큼한 단맛과 수분감을 더하는 토핑" },
    { id: "radish_pickle", name: "무절임", category: "fresh", role: "support", tags: ["sour", "fresh"], description: "새콤한 맛을 깔끔하게 살리는 재료" },
    { id: "yeolmu", name: "열무김치", category: "fresh", role: "support", tags: ["fresh", "sour"], description: "계절감 있는 개운함을 더하는 토핑" },
    { id: "kim_powder", name: "김가루", category: "finish", role: "finish", tags: ["savory"], description: "막국수의 감칠맛을 가볍게 보강하는 재료" },
    { id: "boiled_egg", name: "삶은 달걀", category: "finish", role: "finish", tags: ["savory", "light"], description: "산뜻한 조합을 부드럽게 묶어주는 기본 토핑" },
    { id: "perilla_oil", name: "들기름", category: "nutty", role: "finish", tags: ["nutty", "premium"], description: "메밀 느낌을 살려주는 고소한 마무리 오일" },
    { id: "sesame", name: "참깨", category: "nutty", role: "finish", tags: ["nutty"], description: "가볍게 뿌려 향을 보완하는 재료" },
    { id: "perilla", name: "깻잎", category: "fresh", role: "support", tags: ["fresh", "savory"], description: "향으로 산뜻함을 정리해주는 재료" },
    { id: "radish_sprouts", name: "무순", category: "fresh", role: "support", tags: ["fresh"], description: "플레이팅과 후반감을 가볍게 만드는 재료" },
    { id: "pickled_radish_wrap", name: "쌈무", category: "fresh", role: "support", tags: ["sour", "fresh"], description: "차갑고 깔끔한 산미를 더하는 토핑" },
    { id: "tomato", name: "토마토", category: "fresh", role: "special", tags: ["fresh", "premium"], description: "색감과 산뜻함을 모두 주는 변주형 토핑" },
    { id: "baby_leaf", name: "어린잎채소", category: "vegetable", role: "support", tags: ["fresh", "light"], description: "가벼운 샐러드 감성을 더하는 채소" },
    { id: "naengchae_jokbal", name: "냉채족발 스타일 토핑", category: "premium", role: "main", tags: ["premium", "bold"], description: "색다른 인상을 주는 특별 조합 토핑" },
    { id: "mustard", name: "겨자소스 소량", category: "spicy", role: "special", tags: ["sour", "bold"], description: "코끝이 살아나는 산뜻한 자극을 더하는 소스" },
    { id: "dongchimi", name: "살얼음 동치미 육수 느낌 연출", category: "fresh", role: "special", tags: ["fresh", "premium"], description: "계절 별미 이미지를 강화하는 연출형 토핑" },
    { id: "onion", name: "양파채", category: "crunchy", role: "support", tags: ["crunchy", "fresh"], description: "차가운 식감 대비를 만드는 토핑" },
    { id: "chicken_slice", name: "닭가슴살 슬라이스", category: "protein", role: "main", tags: ["protein", "fresh"], description: "정돈된 플레이팅에 어울리는 단백질 토핑" },
  ],
};

const resultCopy = {
  eatingSteps: {
    bibim: [
      "첫입은 면과 소스만 먹어 기본 매콤달콤함을 확인한다.",
      "두 번째는 메인 토핑과 채소를 함께 먹어 조합의 중심을 느낀다.",
      "마지막에는 고소한 마무리 재료까지 섞어 식감 변화를 즐긴다.",
    ],
    jjol: [
      "첫입은 면만 먹어 쫄깃한 탄력을 먼저 느낀다.",
      "두 번째는 채소나 튀김류를 곁들여 아삭함과 바삭함을 더한다.",
      "마지막에는 남은 토핑을 가볍게 섞어 분식집 스타일 완성형으로 먹는다.",
    ],
    kal: [
      "첫입은 면과 소스만 먹어 넓은 면의 씹는 맛을 느낀다.",
      "두 번째는 메인 고기 토핑과 함께 먹어 프리미엄 한 끼 느낌을 살린다.",
      "마지막에는 향채와 고소한 마무리 재료를 섞어 밸런스를 정리한다.",
    ],
    mak: [
      "첫입은 차가운 면과 소스만 먹어 산뜻한 베이스를 느낀다.",
      "두 번째는 채소와 단백질 토핑을 함께 먹어 시원한 균형을 본다.",
      "마지막에는 고소한 마무리 재료를 섞어 깔끔한 후반감을 즐긴다.",
    ],
  },
  recipeBase: {
    bibim: [
      "면을 삶은 뒤 찬물에 충분히 헹궈 차갑고 탱탱한 상태로 준비한다.",
      "물기를 최대한 제거한 뒤 배홍동 소스를 먼저 면에 고르게 비빈다.",
      "추천 토핑을 먹기 좋은 크기로 준비해 면 위에 순서대로 올린다.",
      "고기와 채소, 달걀 토핑을 배치한 뒤 김가루나 참기름으로 마무리한다.",
      "전체를 한 번에 섞기보다 토핑과 면을 번갈아 먹으며 조합 변화를 즐긴다.",
    ],
    jjol: [
      "면을 삶은 뒤 찬물에 강하게 헹궈 쫄깃한 식감을 최대한 살린다.",
      "오이채, 콩나물, 양배추채처럼 아삭한 재료를 미리 차갑게 준비한다.",
      "배홍동 소스를 면에 먼저 비빈 뒤 채소 토핑을 위에 가볍게 얹는다.",
      "만두나 튀김류는 따로 두었다가 먹기 직전에 곁들여 식감이 죽지 않게 한다.",
      "마지막에 고소한 재료를 소량 더해 분식집 스타일의 완성도를 높인다.",
    ],
    kal: [
      "넓은 면을 삶은 뒤 찬물에 헹궈 씹는 탄력을 분명하게 살린다.",
      "배홍동 소스를 먼저 비빈 뒤 그릇 중앙에 면을 볼륨감 있게 담는다.",
      "고기류나 프리미엄 토핑은 중앙에 올려 존재감을 만들고, 채소는 주변에 배치한다.",
      "배채, 깻잎, 무순으로 느끼함을 잡고 계란이나 향 재료로 완성도를 높인다.",
      "들기름이나 참기름은 소량만 사용해 넓은 면의 식감과 토핑 향을 해치지 않게 한다.",
    ],
    mak: [
      "면을 삶은 뒤 차갑게 헹궈 시원하고 산뜻한 상태를 만든다.",
      "오이채, 배채, 무절임, 열무김치 등 차가운 채소 토핑을 먼저 준비한다.",
      "배홍동 소스를 가볍게 비빈 뒤 채소 토핑을 넓게 펼쳐 올린다.",
      "수육이나 닭가슴살은 옆에 곁들이듯 배치해 막국수의 산뜻함을 유지한다.",
      "들기름이나 참깨를 마지막에 소량 더해 고소한 후반감을 보완한다.",
    ],
  },
};
