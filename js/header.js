/*
파일 위치:
/js/header.js
*/

(function () {
  // 1. 현재 파일 경로를 분석하여 상대 경로 계산
  var currentHref = window.location.href.replace(/\\/g, '/');
  var isPagesFolder = currentHref.indexOf('/pages/') !== -1;

  // 루트 경로 및 pages 경로 설정
  var rootPrefix = isPagesFolder ? '../' : './';
  var pagesPrefix = isPagesFolder ? './' : './pages/';

  // 현재 파일명 추출
  var currentFileName = currentHref.split('/').pop().split('?')[0].split('#')[0];
  if (!currentFileName) currentFileName = 'index.html';

  // 2. 배경 요소 (별 & 반딧불이) 자동 생성
  function createBackground() {
    var bgContainer = document.createElement('div');
    bgContainer.className = 'bg-container';

    var stars = document.createElement('div');
    stars.className = 'stars';
    bgContainer.appendChild(stars);

    // 반딧불 입자 5개 생성
    for (var i = 0; i < 5; i++) {
      var firefly = document.createElement('div');
      firefly.className = 'firefly';
      bgContainer.appendChild(firefly);
    }

    document.body.appendChild(bgContainer);
  }

  // 3. 헤더 네비게이션 자동 생성
  function createHeader() {
    var header = document.createElement('header');
    header.id = 'site-header';

    // 메뉴 데이터 구조
    var menuData = [
      {
        title: '소개',
        items: [
          { name: '나', file: 'about-me.html' },
          { name: '홈페이지 소개', file: 'about-site.html' },
          { name: '업데이트', file: 'updates.html' }
        ]
      },
      {
        title: '게임',
        items: [
          { name: '기억력게임', file: 'game-memory.html' },
          { name: '보석맞추기', file: 'game-match3.html' },
          { name: '숫자게임', file: 'game-number.html' },
          { name: '미로게임', file: 'game-maze.html' }
        ]
      },
      {
        title: '기타',
        items: [
          { name: '방명록', file: 'guestbook.html' },
          { name: '링크모음', file: 'links.html' }
        ]
      }
    ];

    var navHTML = '';
    navHTML += '<div class="header-container">';
    navHTML += '  <a href="' + rootPrefix + 'index.html" class="header-logo">✧ Mystical Portal</a>';
    navHTML += '  <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="메뉴 열기">';
    navHTML += '    <span></span><span></span><span></span>';
    navHTML += '  </button>';
    navHTML += '  <nav class="header-nav" id="headerNav">';

    // 메뉴 루프 생성
    for (var i = 0; i < menuData.length; i++) {
      var category = menuData[i];
      navHTML += '<div class="nav-item">';
      navHTML += '  <a href="javascript:void(0);" class="nav-link">' + category.title + ' ▾</a>';
      navHTML += '  <div class="dropdown-menu">';
      
      for (var j = 0; j < category.items.length; j++) {
        var item = category.items[j];
        var itemPath = pagesPrefix + item.file;
        var isActive = (currentFileName === item.file) ? 'active' : '';
        navHTML += '<a href="' + itemPath + '" class="dropdown-link ' + isActive + '">' + item.name + '</a>';
      }

      navHTML += '  </div>';
      navHTML += '</div>';
    }

    navHTML += '  </nav>';
    navHTML += '</div>';

    header.innerHTML = navHTML;
    document.body.insertBefore(header, document.body.firstChild);

    // 이벤트 리스너 바인딩
    bindHeaderEvents();
  }

  // 4. 모바일 및 메뉴 클릭 이벤트
  function bindHeaderEvents() {
    var mobileBtn = document.getElementById('mobileMenuBtn');
    var headerNav = document.getElementById('headerNav');

    if (mobileBtn && headerNav) {
      mobileBtn.addEventListener('click', function () {
        headerNav.classList.toggle('is-open');
      });
    }

    // 모바일 환경에서 상위 메뉴 클릭 시 하위 드롭다운 토글
    var navItems = document.querySelectorAll('.nav-item');
    for (var i = 0; i < navItems.length; i++) {
      (function (item) {
        var navLink = item.querySelector('.nav-link');
        if (navLink) {
          navLink.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
              e.preventDefault();
              item.classList.toggle('is-active');
            }
          });
        }
      })(navItems[i]);
    }
  }

  // DOM 로드 완료 후 실행
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      createBackground();
      createHeader();
    });
  } else {
    createBackground();
    createHeader();
  }
})();