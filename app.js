
document.addEventListener('DOMContentLoaded', () => {

  // 画面切り替え
  const pages = {
    home: document.getElementById('homePage'),
    food: document.getElementById('foodPage'),
    exercise: document.getElementById('exercisePage'),
    analysis: document.getElementById('analysisPage'),
    settings: document.getElementById('settingsPage')
  };

  const navButtons = document.querySelectorAll('.nav-button');

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedPage = button.dataset.page;

      Object.entries(pages).forEach(([name, page]) => {
        page.hidden = name !== selectedPage;
      });

      navButtons.forEach(nav => {
        nav.classList.toggle('active', nav === button);
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 体重記録（現段階では仮の入力機能）
  const weightButton = document.getElementById('weightButton');

  weightButton.addEventListener('click', () => {
    const input = prompt('今日の体重をkgで入力してください。');

    if (input === null || input.trim() === '') return;

    const weight = Number(input);

    if (!Number.isFinite(weight) || weight <= 0 || weight > 500) {
      alert('正しい体重を入力してください。');
      return;
    }

    document.getElementById('weight').textContent = weight + ' kg';
  });

  // 食事写真機能（次の開発ステップで実装）
  function showFoodMessage() {
    alert('食事写真のアップロード・AI分析機能は次の開発ステップで追加します。');
  }

  document.getElementById('foodButton').addEventListener('click', showFoodMessage);
  document.getElementById('foodPageButton').addEventListener('click', showFoodMessage);

});
