// Добавляем интерактивности кнопкам
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    // Анимация при нажатии на кнопку
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.classList.contains('current')) {
                e.preventDefault();
                // Добавляем анимацию для текущей страницы
                this.style.animation = 'pulse 0.5s';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
            } else {
                // Анимация перехода на другую страницу
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            }
        });
    });
    
    // Добавляем стили для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Показываем сообщение при переходе на другую страницу
    const links = document.querySelectorAll('a[href]');
    links.forEach(link => {
        if (!link.classList.contains('current')) {
            link.addEventListener('click', function() {
                // Создаем эффект загрузки
                const container = document.querySelector('.container');
                container.style.opacity = '0.8';
                container.style.transition = 'opacity 0.3s';
            });
        }
    });
});