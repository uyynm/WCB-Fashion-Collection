/*
ローディングから画面遷移
=============================*/
const loadingAreaGrey = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', () => {
  // ローディング中（グレースクリーン）
  loadingAreaGrey.animate(
    {
      opacity: [1, 0]
    },
    {
      duration: 2000,
      delay: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );
  // visibility はアニメーション不可なので後で直接変更
  setTimeout(() => {
    loadingAreaGrey.style.visibility = 'hidden';
  }, 3200);

  // ローディング中（薄緑スクリーン）
  loadingAreaGreen.animate(
    {
      translate: ['0 100vh', '0 0', '0 -100vh']
    },
    {
      duration: 2000,
      delay: 800,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  // ローディングテキスト
  loadingText.animate(
    [
      {
        opacity: 1,
        offset: 0.8
      },
      {
        opacity: 0,
        offset: 1
      },
    ],
    {
      duration: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );
});

/*
スライドメニュー
===========================*/
const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('#menu-panel');
const menuItems = document.querySelectorAll('#menu-panel li');

const menuOptions = {
  duration: 800,
  easing: 'ease',
  fill: 'forwards',
};

// 開く
menuOpen.addEventListener('click', () => {
  menuPanel.animate(
    { translate: ['100vw 0', '0 0'] },
    menuOptions
  );

  menuItems.forEach((item, index) => {
    item.animate(
      {
        opacity: [0, 1],
        translate: ['2rem 0', '0 0']
      },
      {
        duration: 800,
        delay: 150 * index,
        fill: 'forwards'
      }
    );
  });
});

// 閉じる
menuClose.addEventListener('click', () => {
  menuPanel.animate(
    { translate: ['0 0', '100vw 0'] },
    menuOptions
  );

  menuItems.forEach((item) => {
    item.animate(
      { opacity: [1, 0] },
      { duration: 300, fill: 'forwards' }
    );
  });
});

/*
スクロールで要素を表示
======================================*/
const animateFade = (entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        {
          opacity: [0, 1],
          filter: ['blur(.4rem)', 'blur(0)'],
          translate: ['0 4rem', '0 0'],
        },
        {
          duration: 2000,
          easing: 'ease',
          fill: 'forwards',
        }
      );
      obs.unobserve(entry.target);
    }
  });
};

// 監視設定
const fadeObserver = new IntersectionObserver(animateFade);

// .fadein を監視
const fadeElements = document.querySelectorAll('.fadein');
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});
/*
画面ギャラリー
=======================================*/
const mainImage = document.querySelector('.gallery-image img');
const thumbImages = document.querySelectorAll('.gallery-thumbnails img');

for(let i = 0; i< thumbImages.length; i++) {
  thumbImages[i].addEventListener('moseover', (event) => {
    mainImage.src = event.target.src;
    mainImage.animate({opacity: [0,1]}, 500);
  });
}
thumbImages.forEach((thumbImage)=>{
  thumbImage.addEventListener('mouseover',(event) => {
    mainImage.src = event.target.src;
    mainImage.animate({opacity: [0,1]},500);
  });
});


/*必要性不明*/
const animals = ['猫','牛','トラ','うさぎ'];

animals.forEach((animal) => {
  console.log(animal);
});