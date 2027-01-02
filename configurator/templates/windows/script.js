$(document).ready(function () {
  var configuratorParamsSwiper = null;

  function initParamsSwiper() {
    if (configuratorParamsSwiper) {
      configuratorParamsSwiper.destroy(true, true);
      configuratorParamsSwiper = null;
    }

    configuratorParamsSwiper = new Swiper('#configurator-params-slider .configurator__params-swiper', {
      grabCursor: true,
      slidesPerView: 1,
      spaceBetween: 16,
      autoHeight: false,
      navigation: {
        prevEl: '.configurator-params-prev',
        nextEl: '.configurator-params-next',
      },
      pagination: {
        el: '.configurator-params-pagination',
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 16,
        },
        1100: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        1344: {
          slidesPerView: 5,
          spaceBetween: 20,
          allowTouchMove: false,
          grabCursor: false,
        }
      }
    });
  }


  // ================================
  // ОБЩИЕ ДАННЫЕ (переиспользуются)
  // ================================
  var insideFolderMap = {
    // 1 створка
    '1-deaf':   'deaf',
    '1-type-1': 'with-handles-and-hinges-l',
    '1-type-2': 'with-handles-and-hinges-r',
    '1-type-3': 'with-handles-and-hinges-l',
    '1-type-4': 'with-handles-and-hinges-r',

    // 2 створки
    '2-deaf':   'deaf',
    '2-type-1': 'with-handles-and-hinges-r',
    '2-type-2': 'with-handles-and-hinges-l',
    '2-type-3': 'with-handles-and-hinges-m',
    '2-type-4': 'with-handles-and-hinges-l',
    '2-type-5': 'with-handles-and-hinges-r',
    '2-type-6': 'with-handles-and-hinges-m',
    '2-type-7': 'with-handles-and-hinges-m',
    '2-type-8': 'with-handles-and-hinges-m',

    // 3 створки
    '3-deaf':   'deaf',
    '3-type-1': 'with-handle-center-l',
    '3-type-2': 'with-handle-center-r',
    '3-type-3': 'with-handle-center-l',
    '3-type-4': 'with-handle-center-r',
    '3-type-5': 'with-handles-sides',
    '3-type-6': 'with-handles-sides',
    '3-type-7': 'with-handles-sides',
  };

  var outsideFolderMap = {
    // 1 створка — без подпапки
    '1-deaf':   null,
    '1-type-1': null,
    '1-type-2': null,
    '1-type-3': null,
    '1-type-4': null,

    // 2 створки
    '2-deaf':   'mid',
    '2-type-1': 'right',
    '2-type-2': 'left',
    '2-type-3': 'mid',
    '2-type-4': 'left',
    '2-type-5': 'right',
    '2-type-6': 'mid',
    '2-type-7': 'mid',
    '2-type-8': 'mid',

    // 3 створки
    '3-deaf':   'center',
    '3-type-1': 'center',
    '3-type-2': 'center',
    '3-type-3': 'center',
    '3-type-4': 'center',
    '3-type-5': 'sides',
    '3-type-6': 'sides',
    '3-type-7': 'sides',
  };

  var colorLaminationList = [
    {label: 'Тёмный дуб Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/dark-dub-hyundai.svg', previewKey: 'dark-dub-hyundai'},
    {label: 'Шоколадно-коричневая Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/shokoladno-korichnevaya-hyundai.svg', previewKey: 'shokoladno-korichnevaya-hyundai'},
    {label: 'Антрацитово-серый Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/antracitovo-seryy-hyundai.svg', previewKey: 'antracitovo-seryy-hyundai'},
    {label: 'Базальтово-серый Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/bazaltovo-seryy-hyundai.svg', previewKey: 'bazaltovo-seryy-hyundai'},
    {label: 'Средне-серая Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/sredne-seraya-hyundai.svg', previewKey: 'sredne-seraya-hyundai'},
    {label: 'Махагон Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/mahagon-hyundai.svg', previewKey: 'mahagon-hyundai'},
    {label: 'Золотой дуб Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/zolotoy-dub-hyundai.svg', previewKey: 'zolotoy-dub-hyundai'},
    {label: 'Натуральный дуб Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/naturalnyy-dub-hyundai.svg', previewKey: 'naturalnyy-dub-hyundai'},
    {label: 'Орех тёмный Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/oreh-temnyy-hyundai.svg', previewKey: 'oreh-temnyy-hyundai'},
    {label: 'Черно-коричневая Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/cherno-korichnevaya-hyundai.svg', previewKey: 'cherno-korichnevaya-hyundai'},
    {label: 'Рустикальный дуб Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/rustikalnyy-dub-hyundai.svg', previewKey: 'rustikalnyy-dub-hyundai'},
    {label: 'Морёный дуб Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/morenyy-dub-hyundai.svg', previewKey: 'morenyy-dub-hyundai'},
    {label: 'Дуб Шефилд светлый Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/dub-shefild-svetlyy-hyundai.svg', previewKey: 'dub-shefild-svetlyy-hyundai'},
    {label: 'Горная сосна Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/gornaya-sosna-hyundai.svg', previewKey: 'gornaya-sosna-hyundai'},
    {label: 'Берёза Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/beryoza-hyundai.svg', previewKey: 'beryoza-hyundai'},
    {label: 'Антрацитово-серый шагрень Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/antracitovo-seryy-shagren-hyundai.svg', previewKey: 'antracitovo-seryy-shagren-hyundai'},
    {label: 'Чёрная шагрень Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/chernaya-shagren-hyundai.svg', previewKey: 'chernaya-shagren-hyundai'},
    {label: 'Песочно-серый Hyundai', colorImg: CONFIGURATOR_IMGS + '/color-lamination/pesochno-seryy-hyundai.svg', previewKey: 'pesochno-seryy-hyundai'},
    {label: 'Брашированный Антрацитовый LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/brashirovannyy-antracitovyy-lg.svg', previewKey: 'brashirovannyy-antracitovyy-lg'},
    {label: 'Брызги шампанского LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/bryzgi-shampanskogo-lg.svg', previewKey: 'bryzgi-shampanskogo-lg'},
    {label: 'Брашированный Шоколадный LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/brashirovannyy-shokoladnyy-lg.svg', previewKey: 'brashirovannyy-shokoladnyy-lg'},
    {label: 'Африканская вишня LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/afrikanskaya-vishnya-lg.svg', previewKey: 'afrikanskaya-vishnya-lg'},
    {label: 'Античная сосна LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/antichnaya-sosna-lg.svg', previewKey: 'antichnaya-sosna-lg'},
    {label: 'Тёмный Тик LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/temnyy-tik-lg.svg', previewKey: 'temnyy-tik-lg'},
    {label: 'Винтажная сосна LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/vintazhnaya-sosna-lg.svg', previewKey: 'vintazhnaya-sosna-lg'},
    {label: 'Тёмно-синий LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/temno-siniy-lg.svg', previewKey: 'temno-siniy-lg'},
    {label: 'Старинный дуб LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/starinnyy-dub-lg.svg', previewKey: 'starinnyy-dub-lg'},
    {label: 'Шоколадная сосна LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/shokoladnaya-sosna-lg.svg', previewKey: 'shokoladnaya-sosna-lg'},
    {label: 'Сапели LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/sapeli-lg.svg', previewKey: 'sapeli-lg'},
    {label: 'Дуб антик LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/dub-antik-lg.svg', previewKey: 'dub-antik-lg'},
    {label: 'Бургундия LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/burgundiya-lg.svg', previewKey: 'burgundiya-lg'},
    {label: 'Светло-серый LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/svetlo-seryy-lg.svg', previewKey: 'svetlo-seryy-lg'},
    {label: 'Морёная сосна LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/morenaya-sosna-lg.svg', previewKey: 'morenaya-sosna-lg'},
    {label: 'Грецкий орех LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/greckiy-oreh-lg.svg', previewKey: 'greckiy-oreh-lg'},
    {label: 'Тёмно-зелёный LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/temno-zelenyy-lg.svg', previewKey: 'temno-zelenyy-lg'},
    {label: 'Ледяной серый LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/ledyanoy-seryy-lg.svg', previewKey: 'ledyanoy-seryy-lg'},
    {label: 'Глубокий чёрный LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/glubokiy-chernyy-lg.svg', previewKey: 'glubokiy-chernyy-lg'},
    {label: 'Блэк ульти-мат LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/blek-ulti-mat-lg.svg', previewKey: 'blek-ulti-mat-lg'},
    {label: 'Полосатая сосна LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/polosataya-sosna-lg.svg', previewKey: 'polosataya-sosna-lg'},
    {label: 'Кремовый LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/kremovyy-lg.svg', previewKey: 'kremovyy-lg'},
    {label: 'Сиена Светлая LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/siena-svetlaya-lg.svg', previewKey: 'siena-svetlaya-lg'},
    {label: 'Светлый дуб LG', colorImg: CONFIGURATOR_IMGS + '/color-lamination/svetlyy-dub-lg.svg', previewKey: 'svetlyy-dub-lg'},
  ];

  var glassList = [
    {label: 'С аргоном', colorImg: CONFIGURATOR_IMGS + '/glass-colors/argon-glass.svg', default: true},
    {label: 'И-стекло (низкоэмиссионное)', colorImg: CONFIGURATOR_IMGS + '/glass-colors/i-glass.svg'},
    {label: 'С мультистеклом', colorImg: CONFIGURATOR_IMGS + '/glass-colors/multi-glass.svg'},
    {label: 'С закаленным стеклом', colorImg: CONFIGURATOR_IMGS + '/glass-colors/tempered-glass.svg'},
    {label: 'Триплекс', colorImg: CONFIGURATOR_IMGS + '/glass-colors/triplex-glass.svg'},
    {label: 'Тонированное стекло', colorImg: CONFIGURATOR_IMGS + '/glass-colors/toner-glass.svg'},
    {label: 'Стекло с упрочняющей пленкой', colorImg: CONFIGURATOR_IMGS + '/glass-colors/reinforced-glass.svg'},
    {label: 'Обычное стекло', colorImg: CONFIGURATOR_IMGS + '/glass-colors/i-glass.svg'},
  ];

  var hardwareEconom = [
    {label: 'ФУТУРУСС', value: 'futuruss'},
    {label: 'МАКО «Мульти-Эко»', value: 'mako'},
  ];

  var hardwarePremium = [
    {label: 'ФУТУРУСС', value: 'futuruss'},
    {label: 'МАКО «Мульти-Матик»', value: 'mako'},
  ];

  var checkboxesWithoutWarmProfile = {
    warmFrame: true,
    gluing: true,
    film: true,
    warmProfile: false,
    hiddenHinges: true,
    tiltFirst: true,
  }

  var checkboxesWithWarmProfile = {
    warmFrame: true,
    gluing: true,
    film: true,
    warmProfile: true,
    hiddenHinges: true,
    tiltFirst: true,
  }


  // ================================
  // ДАННЫЕ КОНФИГУРАТОРА
  // ================================

  var windowConfigs = {
    econom: {
      title: 'Окно «Эконом»',
      params: [
        {
          title: 'ПВХ-профиль\n58 мм',
          img: CONFIGURATOR_IMGS + '/parameters/pvh_profile.png',
          text: '<a href="/windows/window-lineup/profiles/?tab=econom" target="_blank" class="primary-link">Vektor 58 / Proplex 58 с армированием от 1,5 мм (по ГОСТ)</a> — обеспечит прочность и защиту от ветровой нагрузки',
          id: 'profile'
        },
        {
          title: 'Стеклопакет\nдо 32 мм',
          img: CONFIGURATOR_IMGS + '/parameters/glass.png',
          text: 'Двухкамерный стеклопакет толщиной до 32 мм — гарантирует высокие показатели теплосбережения',
          id: 'glass'
        },
        {
          title: 'Фурнитура\nmin 6 точек прижима',
          img: CONFIGURATOR_IMGS + '/parameters/furnitura.png',
          // text: '<a href="/materials/pvh_ruchki" target="_blank" class="primary-link">ФУТУРУСС</a> / <a href="/materials/pvh_ruchki" target="_blank" class="primary-link">МАКО «Мульти-Эко»</a> обеспечит плотный прижим по всему периметру и придаст надёжную звукоизоляцию',
          text: 'ФУТУРУСС / МАКО «Мульти-Эко» обеспечит плотный прижим по всему периметру и придаст надёжную звукоизоляцию',
          id: 'hardware'
        },
        {
          title: 'Уплотнитель\nEPDM',
          img: CONFIGURATOR_IMGS + '/parameters/vspenennyy_uplotnitel_epdm.png',
          // text: 'Два контура <a href="/materials" target="_blank" class="primary-link">EPDM-уплотнителей</a> — гарантируют герметичность, исключат продувание и сквозняки',
          text: 'Два контура EPDM-уплотнителей — гарантируют герметичность, исключат продувание и сквозняки',
          id: 'seal'
        },
        {
          title: 'Заглушка паза\nштапика',
          img: CONFIGURATOR_IMGS + '/parameters/zaglushka_paza_shtapika.png',
          text: 'Защитит от проникновения пыли и влаги, придаст конструкции безупречный внешний вид',
          id: 'plug'
        }
      ],
      dropdowns: {
        profile: [
          {
            label: 'Vektor 58',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-vektor/'
          },
          {
            label: 'Proplex 58',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-proplex/'
          },
        ],
        glass: glassList,
        colorOutside: colorLaminationList,
        colorInside: colorLaminationList,
        hardware: hardwareEconom,
      },
      checkboxes: checkboxesWithoutWarmProfile,
    },
    comfort: {
      title: 'Окно «Комфорт»',
      params: [
        {
          title: 'ПВХ-профиль\n70 мм',
          img: CONFIGURATOR_IMGS + '/parameters/pvh_profile.png',
          // comfort → params → id: 'profile'
          text: '<a href="/windows/window-lineup/profiles/?tab=comfort" target="_blank" class="primary-link">Exprof Profecta 70 / Exprof Experta 70 / Kömmerling 70 / PEXAY GRAZIO 70 / PEXAY DELIGHT 70</a> с армированием от 1,5 мм (по ГОСТ) — обеспечит прочность и защиту от ветровой нагрузки',          id: 'profile'
        },
        {
          title: 'Стеклопакет\nдо 40 мм',
          img: CONFIGURATOR_IMGS + '/parameters/glass.png',
          text: 'Двухкамерный стеклопакет толщиной до 40 мм — гарантирует высокие показатели теплосбережения',
          id: 'glass'
        },
        {
          title: 'Фурнитура\nmin 6 точек прижима',
          img: CONFIGURATOR_IMGS + '/parameters/furnitura.png',
        // text: '<a href="/materials/pvh_ruchki" target="_blank" class="primary-link">ФУТУРУСС</a> / <a href="/materials/pvh_ruchki" target="_blank" class="primary-link">МАКО «Мульти-Эко»</a> обеспечит плотный прижим по всему периметру и придаст надёжную звукоизоляцию',
          text: 'ФУТУРУСС / МАКО «Мульти-Эко» обеспечит плотный прижим по всему периметру и придаст надёжную звукоизоляцию',
          id: 'hardware'
        },
        {
          title: 'Уплотнитель\nEPDM',
          img: CONFIGURATOR_IMGS + '/parameters/vspenennyy_uplotnitel_epdm.png',
          // text: 'Два контура <a href="/materials" target="_blank" class="primary-link">EPDM-уплотнителей</a> — гарантируют герметичность, исключат продувание и сквозняки',
          text: 'Два контура EPDM-уплотнителей — гарантируют герметичность, исключат продувание и сквозняки',
          id: 'seal'
        },
        {
          title: 'Заглушка паза\nштапика',
          img: CONFIGURATOR_IMGS + '/parameters/zaglushka_paza_shtapika.png',
          text: 'Защитит от проникновения пыли и влаги, придаст конструкции отличный внешний вид',
          id: 'plug'
        }
      ],
      dropdowns: {
        profile: [
          {
            label: 'Exprof Profecta 70',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-exprof/'
          },
          {
            label: 'Exprof Profecta 70',
            suffix: '(коричневый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/brown.svg',
            url: '/materials/profil-exprof/'
          },
          {
            label: 'Exprof Experta 70',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-exprof/'
          },
          {
            label: 'Kömmerling 70',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-kommerling/'
          },
          {
            label: 'Kömmerling 70',
            suffix: '(антрацит)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/anthracite.svg',
            url: '/materials/profil-kommerling/'
          },
          {
            label: 'PEXAY GRAZIO 70',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-rehau/'
          },
          {
            label: 'PEXAY DELIGHT 70',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-rehau/'
          },
        ],
        glass: glassList,
        colorOutside: colorLaminationList,
        colorInside: colorLaminationList,
        hardware: hardwareEconom,
      },
      checkboxes: checkboxesWithWarmProfile,
    },
    premium: {
      title: 'Окно «Премиум»',
      params: [
        {
          title: 'ПВХ-профиль\nболее 70 мм',
          img: CONFIGURATOR_IMGS + '/parameters/pvh_profile.png',
          // premium → params → id: 'profile'
          text: '<a href="/windows/window-lineup/profiles/?tab=premium" target="_blank" class="primary-link">Kömmerling 76 / PEXAY INTELIO 80</a> с армированием от 1,5 мм (по ГОСТ) — обеспечит прочность и защиту от ветровой нагрузки',          id: 'profile'
        },
        {
          title: 'Стеклопакет\nдо 48 мм',
          img: CONFIGURATOR_IMGS + '/parameters/glass.png',
          text: 'Двухкамерный стеклопакет толщиной до 48 мм — гарантирует высокие показатели теплосбережения',
          id: 'glass'
        },
        {
          title: 'Фурнитура\n10 точек прижима',
          img: CONFIGURATOR_IMGS + '/parameters/furnitura.png',
          // text: '<a href="/materials/pvh_ruchki" target="_blank" class="primary-link">ФУТУРУСС</a> / <a href="/materials/pvh_ruchki" target="_blank" class="primary-link">МАКО «Мульти-Матик»</a> обеспечит плотный прижим по всему периметру и придаст надёжную звукоизоляцию',
          text: 'ФУТУРУСС / МАКО «Мульти-Матик» обеспечит плотный прижим по всему периметру и придаст надёжную звукоизоляцию',
          id: 'hardware'
        },
        {
          title: 'Вспененный\nуплотнитель EPDM',
          img: CONFIGURATOR_IMGS + '/parameters/vspenennyy_uplotnitel_epdm.png',
          // text: 'Два контура вспененного <a href="/materials" target="_blank" class="primary-link">EPDM-уплотнителей</a> — гарантируют герметичность, исключат продувание и сквозняки',
          text: 'Два контура вспененного EPDM-уплотнителей — гарантируют герметичность, исключат продувание и сквозняки',
          id: 'seal'
        },
        {
          title: 'Заглушка паза\nштапика',
          img: CONFIGURATOR_IMGS + '/parameters/zaglushka_paza_shtapika.png',
          text: 'Защитит от проникновения пыли и влаги, придаст конструкции отличный внешний вид',
          id: 'plug'
        }
      ],
      dropdowns: {
        profile: [
          {
            label: 'Kömmerling 76',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-kommerling/'
          },
          {
            label:
                'Kömmerling 76',
            suffix: '(коричневый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/brown.svg',
            url: '/materials/profil-kommerling/'
          },
          {
            label:
                'Kömmerling 76',
            suffix: '(антрацит)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/anthracite.svg',
            url: '/materials/profil-kommerling/'
          },
          {
            label:
                'PEXAY INTELIO 80',
            suffix: '(белый)',
            colorImg: CONFIGURATOR_IMGS + '/profile-colors/white.svg',
            url: '/materials/profil-rehau/'
          },
        ],
        glass: glassList,
        colorOutside: colorLaminationList,
        colorInside: colorLaminationList,
        hardware: hardwarePremium,
      },
      checkboxes: checkboxesWithWarmProfile,
    },
  };


  // ================================
  // СОСТОЯНИЕ
  // ================================

  var currentType = null;
  var currentSashes = 2;
  var currentOpening = '2-type-1';
  var currentView = 'inside'; // inside или outside

  // Тип клиента
  var currentClient = 'legal';
  var legalNoticeTimer = null;
  var legalNoticeShown = false;

  var noticeTexts = {
    legal: 'Обращаем ваше внимание, что завод работает только с <strong>юридическими лицами</strong>. Загрузите, пожалуйста, карточку вашей компании, после этого нажмите кнопку «Отправить заявку»',
    physical: 'Продукцию завода можно приобрести у <strong>официальных дилеров</strong>.<br> Заполните форму и завод направит ваше обращение официальному дилеру в вашем регионе'
  };

  // ================================
  // РЕНДЕР ДАННЫХ КОМПЛЕКТАЦИИ
  // ================================

  function renderConfig(type) {
    var config = windowConfigs[type];
    if (!config) return;

    currentType = type;

    // Заголовок
    $('#configurator-title').text(config.title);

    // 5 карточек параметров
    var $params = $('#configurator-params');
    $params.empty();


    // При глухом окне скрываем карточку фурнитуры
    var isDeaf = currentOpening.indexOf('deaf') !== -1;

    $.each(config.params, function (i, param) {
      if (isDeaf && param.id === 'hardware') return;
      var titleHtml = param.title.replace(/\n/g, '<br>');
      var $card = $(
          '<div class="configurator__param-card swiper-slide">' +
          '<div class="configurator__param-title subtitle-h4">' + titleHtml + '</div>' +
          '<div class="configurator__param-img"><img src="' + param.img + '" alt="' + param.title + '"></div>' +
          '<div class="configurator__param-text text-xs">' + param.text + '</div>' +
          '</div>'
      );
      $params.append($card);
    });

    // Дропдауны
    renderDropdowns(config);

    // Чекбоксы
    renderCheckboxes(config, isDeaf);

    // Превью
    updatePreview(config);

    // Инициализируем слайдер карточек
    initParamsSwiper();
  }


// ================================
// РЕНДЕР ДРОПДАУНОВ
// ================================

  function renderDropdowns(config) {
    var dropdowns = config.dropdowns;

    // Профиль
    renderRadioList('#dropdown-profile', dropdowns.profile, 'cfg_profile_val', true, true);

    // Стеклопакет
    renderCheckboxList('#dropdown-glass', dropdowns.glass, 'cfg_glass_val', true);

    // Цвет снаружи
    renderRadioList('#dropdown-color-outside', dropdowns.colorOutside, 'cfg_color_outside_val', true, true);

    // Цвет изнутри — те же цвета
    renderRadioList('#dropdown-color-inside', dropdowns.colorInside, 'cfg_color_inside_val', true, true);

    // Фурнитура - без дефолтного выбора
    renderRadioList('#dropdown-hardware', dropdowns.hardware, 'cfg_hardware_val', false, true);
  }

  function renderRadioList($container, items, name, showColor, noDefault) {
    var $el = $($container);
    $el.empty();

    $.each(items, function (i, item) {
      var checked = '';
      if (!noDefault && i === 0) checked = 'checked';

      var disabled = item.disabled ? 'disabled' : '';
      var disabledClass = item.disabled ? 'configurator__radio-item--disabled' : '';

      var colorDot = '';
      if (showColor) {
        if (item.colorImg) {
          colorDot = '<img src="' + item.colorImg + '" class="configurator__color-dot" alt="">';
        } else if (item.color) {
          var borderStyle = item.color === '#ffffff' ? 'border: 1px solid #D9D9D9;' : '';
          colorDot = '<span class="configurator__color-dot" style="background:' + item.color + ';' + borderStyle + '"></span>';
        }
      }

      var labelHtml = '';
      if (item.url) {
        labelHtml = '<a href="' + item.url + '" target="_blank" class="primary-link">' + item.label + '</a>';
      } else {
        labelHtml = '<span>' + item.label + '</span>';
      }

      var suffixHtml = item.suffix ? ' <span class="configurator__radio-suffix">' + item.suffix + '</span>' : '';
      var $item = $(
          '<label class="configurator__radio-item ' + disabledClass + '"' +
          (item.previewKey ? ' data-preview-key="' + item.previewKey + '"' : '') +
          '>' +
          '<input type="radio" name="' + name + '" value="' + item.label + '" ' + checked + ' ' + disabled + '>' +
          colorDot +
          labelHtml +
          suffixHtml +
          '</label>'
      );
      $el.append($item);
    });
  }

  function renderCheckboxList($container, items, name, showColor) {
    var $el = $($container);
    $el.empty();

    $.each(items, function (i, item) {
      var colorDot = '';
      if (showColor && item.colorImg) {
        colorDot = '<img src="' + item.colorImg + '" class="configurator__color-dot" alt="">';
      }

      var checked = item.default ? 'checked' : '';
      var $item = $(
          '<label class="configurator__radio-item">' +
          '<input type="checkbox" name="' + name + '" value="' + item.label + '" ' + checked + '>' +
          colorDot +
          '<span>' + item.label + '</span>' +
          '</label>'
      );

      $el.append($item);
    });
  }


// ================================
// РЕНДЕР ЧЕКБОКСОВ
// ================================

  function renderCheckboxes(config, isDeaf) {
    var cb = config.checkboxes;

    // Тёплый подставочный профиль — показываем только если есть в комплектации
    if (cb.warmProfile) {
      $('#checkbox-warm-profile-wrap').show();
    } else {
      $('#checkbox-warm-profile-wrap').hide();
    }

    // При глухом окне скрываем: Вклейку, Скрытые петли, TiltFirst
    if (isDeaf) {
      $('#checkbox-gluing-wrap').hide();
      $('#checkbox-hidden-hinges-wrap').hide();
      $('#checkbox-tilt-first-wrap').hide();
    } else {
      $('#checkbox-gluing-wrap').show();
      $('#checkbox-hidden-hinges-wrap').show();
      $('#checkbox-tilt-first-wrap').show();
    }

    // Сначала всегда ставим disabled
    $('#checkbox-hidden-hinges-wrap').addClass('configurator__checkbox-disabled');
    $('#checkbox-hidden-hinges-wrap input').prop('disabled', true);
    $('#checkbox-tilt-first-wrap').addClass('configurator__checkbox-disabled');
    $('#checkbox-tilt-first-wrap input').prop('disabled', true);

    // Затем проверяем какая фурнитура сейчас выбрана
    var selectedHardware = $('input[name="cfg_hardware_val"]:checked').closest('label').find('span, a').first().text();
    if (selectedHardware.indexOf('ФУТУРУСС') !== -1) {
      $('#checkbox-hidden-hinges-wrap').removeClass('configurator__checkbox-disabled');
      $('#checkbox-hidden-hinges-wrap input').prop('disabled', false);
      $('#checkbox-tilt-first-wrap').removeClass('configurator__checkbox-disabled');
      $('#checkbox-tilt-first-wrap input').prop('disabled', false);
    }

    // Фурнитура дропдаун — скрываем при глухом
    if (isDeaf) {
      $('#dropdown-hardware-wrap').hide();
    } else {
      $('#dropdown-hardware-wrap').show();
    }
  }


// ================================
// ОБНОВЛЕНИЕ ПРЕВЬЮ
// ================================

  function updatePreview(config) {
    var opening = currentOpening;
    var sashes = currentSashes;
    var hiddenHinges = $('#checkbox-hidden-hinges-wrap input').is(':checked');

    // Для 1 и 2 створок — новая логика через маппинги
    var colorName = currentView === 'outside' ? 'cfg_color_outside_val' : 'cfg_color_inside_val';
    var $selectedColor = $('input[name="' + colorName + '"]:checked').closest('label');
    var colorKey = $selectedColor.data('preview-key') || 'white';
    var src;

    if (currentView === 'outside') {
      var outsideFolder = outsideFolderMap[opening];
      var isDeaf = opening.indexOf('deaf') !== -1;

      if (isDeaf) {
        // Глухое — снаружи как изнутри
        src = CONFIGURATOR_IMGS + '/windows/' + sashes + '/color-lamination-inside/deaf/' + colorKey + '.webp';
      } else if (outsideFolder === null) {
        // 1 створка не глухая — без подпапки
        src = CONFIGURATOR_IMGS + '/windows/' + sashes + '/color-lamination-outside/' + colorKey + '.webp';
      } else {
        src = CONFIGURATOR_IMGS + '/windows/' + sashes + '/color-lamination-outside/' + outsideFolder + '/' + colorKey + '.webp';
      }
    } else {
      var typeFolder = insideFolderMap[opening] || 'deaf';
      if (hiddenHinges) {
        typeFolder = typeFolder.replace('with-handles-and-hinges', 'hidden-hinges');
        typeFolder = typeFolder.replace('with-handle-center', 'hidden-with-handle-center');
        typeFolder = typeFolder.replace('with-handles-sides', 'hidden-with-handles-sides');
      }
      src = CONFIGURATOR_IMGS + '/windows/' + sashes + '/color-lamination-inside/' + typeFolder + '/' + colorKey + '.webp';
    }
    $('#configurator-preview-img').attr('src', src);
  }


// ================================
// ОТКРЫТИЕ ПОП-АПА
// ================================

  $(document).on('click', '.window__more_details', function () {
    var type = $(this).data('type');
    if (!windowConfigs[type]) return;

    // Предзагружаем превью
    var preloadImg = new Image();
    preloadImg.src = CONFIGURATOR_IMGS + '/windows/2/color-lamination-inside/with-handles-and-hinges-r/white.webp';

    // Сброс состояния
    currentSashes = 2;
    currentOpening = '2-type-1';
    currentView = 'inside';

    // Сброс типа клиента
    currentClient = 'legal';
    legalNoticeShown = false;
    if (legalNoticeTimer) {
      clearTimeout(legalNoticeTimer);
      legalNoticeTimer = null;
    }


    $('.configurator__client-btn').removeClass('active');
    $('.configurator__client-btn[data-client="legal"]').addClass('active');
    $('#cfg_client_type').val('legal');

    $('#configurator-file-wrap').show();
    $('#cfg-count-wrap').hide();
    $('#cfg-address-wrap').hide();
    $('#cfg_count').val('');
    $('#cfg_address').val('');

    $('#cfg_count').prop('disabled', true).val('');
    $('#cfg_address').prop('disabled', true).val('');

// ИНН — показан и активен для юр.лиц по умолчанию
    $('#configurator-inn-wrap').show();
    $('#cfg_inn').prop('disabled', false).val('');

    $('#configurator-file-input').prop('disabled', false);
    $('.configurator__submit').appendTo('#configurator-form .primary-privacy');

    $('#configurator-form-notice').hide();
    $('#configurator-form-notice-overlay').hide();
    $('#configurator').css('overflow-y', 'auto');
    $('.configurator__preview-toggle-btn').removeClass('active');
    $('.configurator__preview-toggle-btn[data-view="inside"]').addClass('active');

    $('.configurator__sash-btn').removeClass('active');
    $('.configurator__sash-btn[data-sashes="2"]').addClass('active');

    $('.configurator__opening-group').hide();
    $('.configurator__opening-group[data-sashes-group="2"]').show();

    $('.configurator__opening-btn').removeClass('active');
    $('.configurator__opening-group[data-sashes-group="2"] .configurator__opening-btn[data-opening="2-type-1"]').addClass('active');

    $('.configurator__dropdown').removeClass('open');
    $('.configurator__dropdown-body').hide();

    // Рендерим данные
    renderConfig(type);

    // Сбрасываем форму
    $('.configurator__submit').addClass('none-target');
    $('#configurator-form input[name="ml"]').prop('checked', false);
    $('#configurator-form').trigger('reset');

    // Повторно дизейблим после reset
    $('#cfg_count').prop('disabled', true);
    $('#cfg_address').prop('disabled', true);

    // Сбрасываем файл
    $('#configurator-file-input').val('');
    $('#configurator-file-text').text('Загрузить файл');

    // Сбрасываем все чекбоксы
    $('#configurator-checkboxes input[type="checkbox"]').prop('checked', false);
    $('#checkbox-hidden-hinges-wrap input').prop('checked', false);
    $('#checkbox-tilt-first-wrap input').prop('checked', false);

    $('input[name="cfg_glass_val"]').prop('checked', false);
    $('input[name="cfg_glass_val"][value="С аргоном"]').prop('checked', true);

    $('#configurator-form .primary-form-field__error').remove();
    $('#configurator-form .is-error').removeClass('is-error');

    // Сбрасываем ИНН
    $('#cfg_inn').removeClass('is-error');

    // Сбрасываем Регион
    $('#configurator-form input[name="region"]').val('');
    $('#configurator-form .city-dropdown li').css('display', '');
    $('#configurator-form .city-dropdown_list').css('display', '');
    $('#configurator-form .city-dropdown_empty').hide();
    $('#configurator-form .city-dropdown').removeClass('active');

    // Инициализируем маску
    if (typeof Inputmask !== 'undefined') {
      Inputmask('+7(999)999-99-99').mask(
          document.querySelector('#configurator-form input[name="phone"]')
      );
    }
    $('#configurator-overlay').fadeIn(300);
    $('#configurator').fadeIn(300, function () {
      // После появления -обновляем Swiper
      if (configuratorParamsSwiper) {
        configuratorParamsSwiper.update();
      }
    });
    $('body').addClass('configurator-open');
  });


// ================================
// ЗАКРЫТИЕ ПОП-АПА
// ================================

  function closeConfigurator() {
    $('#configurator').fadeOut(300);
    $('#configurator-overlay').fadeOut(300);
    $('body').removeClass('configurator-open');
  }
  $('#configurator-close').on('click', function () {
    closeConfigurator();
  });

  $('#configurator-overlay').on('click', function () {
    closeConfigurator();
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      closeConfigurator();
    }
  });


// ================================
// ПЕРЕКЛЮЧЕНИЕ СТВОРОК
// ================================

  $(document).on('click', '.configurator__sash-btn', function () {
    var sashes = $(this).data('sashes');
    currentSashes = sashes;

    // Активная кнопка
    $('.configurator__sash-btn').removeClass('active');
    $(this).addClass('active');

  // Показываем нужную группу иконок
    $('.configurator__opening-group').hide();
    $('.configurator__opening-group[data-sashes-group="' + sashes + '"]').show();

    // Сбрасываем на первый тип (глухое) новой группы
    $('.configurator__opening-btn').removeClass('active');
    var $firstBtn = $('.configurator__opening-group[data-sashes-group="' + sashes + '"] .configurator__opening-btn').first();
    $firstBtn.addClass('active');
    currentOpening = $firstBtn.data('opening');

    // Перерисовываем
    renderConfig(currentType);
  });

// ================================
// ПЕРЕКЛЮЧЕНИЕ ТИПА ОТКРЫВАНИЯ
// ================================

  $(document).on('click', '.configurator__opening-btn', function () {
    var $group = $(this).closest('.configurator__opening-group');
    $group.find('.configurator__opening-btn').removeClass('active');
    $(this).addClass('active');

    currentOpening = $(this).data('opening');

    // Сбрасываем скрытые петли и TiltFirst при смене типа открывания
    $('#checkbox-hidden-hinges-wrap input').prop('checked', false);
    $('#checkbox-tilt-first-wrap input').prop('checked', false);

    // Перерисовываем (меняется превью + логика глухого)
    renderConfig(currentType);
  });

// ================================
// ДРОПДАУНЫ
// ================================
  $(document).on('click', '.configurator__dropdown-trigger', function () {
    var $dropdown = $(this).closest('.configurator__dropdown');
    var $body = $dropdown.find('.configurator__dropdown-body');
    var isOpen = $dropdown.hasClass('open');

  // Закрываем все
    $('.configurator__dropdown').removeClass('open');
    $('.configurator__dropdown-body').slideUp(200);

    // Открываем текущий если был закрыт
    if (!isOpen) {
      $dropdown.addClass('open');
      $body.slideDown(200);
    }
  });

// ================================
// СНЯТИЕ ВЫБОРА РАДИОКНОПКИ ПРИ ПОВТОРНОМ КЛИКЕ
// ================================

  $(document).on('click', '.configurator__radio-item input[type="radio"]', function () {
    var $input = $(this);
    if ($input.data('was-checked')) {
      $input.prop('checked', false);
      $input.data('was-checked', false);

      // Если сняли фурнитуру — возвращаем disabled скрытым петлям и TiltFirst
      if ($input.attr('name') === 'cfg_hardware_val') {
        $('#checkbox-hidden-hinges-wrap').addClass('configurator__checkbox-disabled');
        $('#checkbox-hidden-hinges-wrap input').prop('disabled', true).prop('checked', false);
        $('#checkbox-tilt-first-wrap').addClass('configurator__checkbox-disabled');
